import { app } from "electron";
import { Ytdl } from "@distube/ytdl-core";
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { IYtdlStatus } from "../types";

const PACKAGE_NAME = "@distube/ytdl-core";
const REGISTRY_URL = `https://registry.npmjs.org/${PACKAGE_NAME}/latest`;
const PACKAGE_SEGMENTS = PACKAGE_NAME.split("/");

const getRuntimeDir = (): string =>
  path.join(app.getPath("userData"), "ytdl-runtime");

const getRuntimePackageDir = (): string =>
  path.join(getRuntimeDir(), "node_modules", ...PACKAGE_SEGMENTS);

const getBundledPackageDir = (): string =>
  path.join(app.getAppPath(), "node_modules", ...PACKAGE_SEGMENTS);

const readPackageVersion = (packageDir: string): string | undefined => {
  try {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(packageDir, "package.json"), "utf-8"),
    ) as { version?: string };
    return pkg.version;
  } catch {
    return undefined;
  }
};

export const compareVersions = (a: string, b: string): number => {
  const pa = a.split(".").map((part) => parseInt(part, 10) || 0);
  const pb = b.split(".").map((part) => parseInt(part, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
};

const getBundledVersion = (): string =>
  readPackageVersion(getBundledPackageDir()) ?? "0.0.0";

// Runtime copy only wins when it is newer than the bundled library
const resolveRuntimeEntry = (): string | undefined => {
  const runtimeVersion = readPackageVersion(getRuntimePackageDir());
  if (!runtimeVersion) return undefined;
  if (compareVersions(runtimeVersion, getBundledVersion()) <= 0) {
    return undefined;
  }
  const entry = path.join(getRuntimePackageDir(), "dist", "index.js");
  return fs.existsSync(entry) ? entry : undefined;
};

let cachedYtdlClass: typeof Ytdl | undefined;

export async function loadYtdlClass(): Promise<typeof Ytdl> {
  if (cachedYtdlClass) return cachedYtdlClass;
  const runtimeEntry = resolveRuntimeEntry();
  if (runtimeEntry) {
    try {
      const mod = (await import(pathToFileURL(runtimeEntry).href)) as {
        Ytdl?: typeof Ytdl;
      };
      if (mod.Ytdl) {
        cachedYtdlClass = mod.Ytdl;
        return mod.Ytdl;
      }
    } catch (e) {
      console.error("Failed to load runtime ytdl, using bundled one:", e);
    }
  }
  cachedYtdlClass = Ytdl;
  return Ytdl;
}

const runNpm = (args: string[]): Promise<void> => {
  const extraPaths = ["/usr/local/bin", "/opt/homebrew/bin"];
  const env = {
    ...process.env,
    PATH: [...extraPaths, process.env.PATH ?? ""].join(path.delimiter),
  };
  return new Promise((resolve, reject) => {
    execFile(
      "npm",
      args,
      { env, shell: process.platform === "win32" },
      (error) => (error ? reject(error) : resolve()),
    );
  });
};

async function installYtdl(version: string): Promise<void> {
  const runtimeDir = getRuntimeDir();
  fs.mkdirSync(runtimeDir, { recursive: true });
  const manifest = path.join(runtimeDir, "package.json");
  if (!fs.existsSync(manifest)) {
    fs.writeFileSync(
      manifest,
      JSON.stringify({ name: "ytdl-runtime", private: true }, null, 2),
    );
  }
  await runNpm([
    "install",
    "--prefix",
    runtimeDir,
    "--no-save",
    "--no-audit",
    "--no-fund",
    `${PACKAGE_NAME}@${version}`,
  ]);
}

export const getYtdlStatus = (): IYtdlStatus => ({
  bundledVersion: getBundledVersion(),
  runtimeVersion: readPackageVersion(getRuntimePackageDir()),
  updated: false,
});

export async function updateYtdl(): Promise<IYtdlStatus> {
  const status = getYtdlStatus();
  let latestVersion: string;
  try {
    const res = await fetch(REGISTRY_URL, {
      headers: { accept: "application/json" },
    });
    if (!res.ok) throw new Error(`Registry responded ${res.status}`);
    latestVersion = ((await res.json()) as { version: string }).version;
  } catch (e) {
    console.error("Failed to check ytdl version:", e);
    return { ...status, error: "Could not reach the npm registry" };
  }

  const currentVersion =
    status.runtimeVersion &&
    compareVersions(status.runtimeVersion, status.bundledVersion) > 0
      ? status.runtimeVersion
      : status.bundledVersion;
  if (compareVersions(latestVersion, currentVersion) <= 0) {
    return { ...status, latestVersion };
  }

  try {
    await installYtdl(latestVersion);
    cachedYtdlClass = undefined;
    return {
      ...getYtdlStatus(),
      latestVersion,
      updated: true,
    };
  } catch (e) {
    console.error("Failed to install ytdl update:", e);
    return { ...status, latestVersion, error: "Installing the update failed" };
  }
}
