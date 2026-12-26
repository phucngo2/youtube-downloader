import { atom } from "jotai";

export type SettingsTab = "download" | "search" | "updates" | "theme" | "dev";

// Kept outside SettingsModal: Mantine unmounts it while a stacked dialog is open
export const settingsTabAtom = atom<SettingsTab>("download");
