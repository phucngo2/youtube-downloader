import { ISearchForm } from "@renderer/modules/search-form/types";
import {
  ActionIcon,
  Button,
  Combobox,
  CloseIcon,
  Group,
  rem,
  Text,
  TextInput,
  useCombobox,
} from "@mantine/core";
import { UseFormReturnType } from "@mantine/form";
import { IconSearch, IconSend, IconTrash, IconX } from "@tabler/icons-react";
import { useAtomValue, useSetAtom } from "jotai";
import { useCallback, useState } from "react";
import { appPreferencesAtom, searchHistoryAtom } from "@renderer/stores";

interface Props {
  form: UseFormReturnType<ISearchForm, ISearchForm>;
  onHistorySelect: (keyword: string) => void;
}

export const InputSearch: React.FC<Props> = ({ form, onHistorySelect }) => {
  const [isDirty, setIsDirty] = useState(false);
  const [typed, setTyped] = useState("");
  const combobox = useCombobox();
  const { searchEnabled, searchHistoryEnabled, searchHistoryLimit } =
    useAtomValue(appPreferencesAtom);
  const searchHistory = useAtomValue(searchHistoryAtom);
  const setSearchHistory = useSetAtom(searchHistoryAtom);
  const historyData =
    searchEnabled && searchHistoryEnabled
      ? searchHistory.slice(0, searchHistoryLimit)
      : [];
  const options = historyData.filter((item) =>
    item.toLowerCase().includes(typed.trim().toLowerCase()),
  );
  const inputProps = form.getInputProps("keyword");

  form.watch("keyword", (value) => {
    setIsDirty(value.dirty);
  });

  const resetField = useCallback(() => {
    setTyped("");
    form.setFieldValue("keyword", "");
  }, []);

  return (
    <Combobox
      store={combobox}
      disabled={historyData.length === 0}
      onOptionSubmit={(keyword) => {
        setTyped(keyword);
        onHistorySelect(keyword);
        combobox.closeDropdown();
      }}
    >
      <Combobox.Target>
        <TextInput
          className="flex-1 min-w-0"
          placeholder={
            searchEnabled
              ? "Search YouTube or paste video id or url..."
              : "Paste video id or url here..."
          }
          leftSection={
            isDirty ? (
              <CloseIcon
                size={rem(20)}
                aria-label="Clear input"
                className="cursor-pointer"
                onClick={resetField}
              />
            ) : (
              <IconSearch
                style={{ width: rem(16), height: rem(16) }}
                stroke={2.5}
              />
            )
          }
          rightSection={
            <ActionIcon type="submit" className="cursor-pointer">
              <IconSend
                style={{ width: rem(16), height: rem(16) }}
                stroke={2.5}
              />
            </ActionIcon>
          }
          key={form.key("keyword")}
          {...inputProps}
          onChange={(e) => {
            inputProps.onChange(e);
            setTyped(e.currentTarget.value);
            combobox.openDropdown();
          }}
          onFocus={() => combobox.openDropdown()}
          onClick={() => combobox.openDropdown()}
        />
      </Combobox.Target>

      <Combobox.Dropdown>
        {options.length > 0 && (
          <Combobox.Options mah={240} style={{ overflowY: "auto" }}>
            {options.map((item) => (
              <Combobox.Option value={item} key={item}>
                <Group justify="space-between" wrap="nowrap" gap="xs">
                  <Text size="sm" truncate>
                    {item}
                  </Text>
                  <ActionIcon
                    variant="subtle"
                    color="gray"
                    size="sm"
                    aria-label={`Remove ${item} from history`}
                    // Keep focus in the input so the dropdown stays open
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      // Stop the click from selecting the option
                      e.stopPropagation();
                      setSearchHistory(
                        searchHistory.filter((entry) => entry !== item),
                      );
                    }}
                  >
                    <IconX size={14} />
                  </ActionIcon>
                </Group>
              </Combobox.Option>
            ))}
          </Combobox.Options>
        )}
        <Combobox.Footer px="sm" py="xs">
          <Group justify="space-between" wrap="nowrap">
            <Text size="xs" c="dimmed">
              {searchHistory.length} recent{" "}
              {searchHistory.length === 1 ? "search" : "searches"}
            </Text>
            <Button
              variant="subtle"
              color="red"
              size="compact-xs"
              fz={11}
              // Keep focus in the input so the dropdown stays open for the click
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setSearchHistory([]);
                combobox.closeDropdown();
              }}
            >
              <IconTrash size={12} className="mr-1" />
              Clear all
            </Button>
          </Group>
        </Combobox.Footer>
      </Combobox.Dropdown>
    </Combobox>
  );
};
