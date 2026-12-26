import { savePathAtom } from "@renderer/stores";
import { AppStorage } from "@renderer/utils";
import { useAtom } from "jotai";

export const useSavePathAtom = (): {
  savePath: string;
  setSavePath: (newVal: string) => void;
} => {
  const [savePath, _setSavePath] = useAtom(savePathAtom);
  const setSavePath = (newVal: string): void => {
    AppStorage.setSavePath(newVal);
    _setSavePath(newVal);
  };
  return { savePath, setSavePath };
};
