import { ISearchForm } from "@renderer/modules/search-form/types";
import {
  ActionIcon,
  Button,
  Combobox,
  CloseIcon,
  rem,
  TextInput,
  useCombobox,
} from "@mantine/core";
import { UseFormReturnType } from "@mantine/form";
import { IconSearch, IconSend, IconTrash } from "@tabler/icons-react";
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
                {item}
              </Combobox.Option>
            ))}
          </Combobox.Options>
        )}
        <Combobox.Footer p="xs">
          <Button
            variant="subtle"
            color="red"
            size="xs"
            fullWidth
            leftSection={<IconTrash size={14} />}
            // Keep focus in the input so the dropdown stays open for the click
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setSearchHistory([]);
              combobox.closeDropdown();
            }}
          >
            Clear history
          </Button>
        </Combobox.Footer>
      </Combobox.Dropdown>
    </Combobox>
  );
};
