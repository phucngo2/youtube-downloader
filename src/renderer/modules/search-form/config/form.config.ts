import type { FormMode } from "@mantine/form";

export const SEARCH_FORM_INITIAL_VALUES = {
  keyword: "",
};

export const SEARCH_FORM_CONFIG = {
  mode: "uncontrolled" as FormMode,
  initialValues: SEARCH_FORM_INITIAL_VALUES,
  validate: {
    keyword: (value: string) =>
      !value.trim() ? "Please enter a search term, video id or url" : null,
  },
};
