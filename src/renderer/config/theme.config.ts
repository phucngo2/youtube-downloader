import { createTheme, MantineThemeOverride } from "@mantine/core";

export const theme: MantineThemeOverride = createTheme({
  /** Keep the 8.x default radius (Mantine 9 changed it to `md`) */
  defaultRadius: "sm",
  /** Put your mantine theme override here */
});
