import { createTheme, MantineThemeOverride } from "@mantine/core";

export const theme: MantineThemeOverride = createTheme({
  primaryColor: "blue",
  defaultRadius: "lg",
  components: {
    Card: {
      defaultProps: { withBorder: true },
      classNames: { root: "glass" },
    },
    Paper: {
      defaultProps: { withBorder: true },
      classNames: { root: "glass-soft" },
    },
    Modal: {
      defaultProps: {
        overlayProps: { backgroundOpacity: 0.45, blur: 6 },
      },
      classNames: { content: "glass-modal", header: "modal-header-flat" },
    },
  },
});
