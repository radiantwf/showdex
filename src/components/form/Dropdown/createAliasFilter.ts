import { nonEmptyObject } from '@showdex/utils/core';
import { type DropdownOption } from './Dropdown';

const normalizeSearch = (value: string) => value
  .normalize('NFD')
  .replace(/[^\p{L}\p{N}]/gu, '')
  .toLowerCase();

const matchesOption = <TOption extends DropdownOption>(
  o: TOption,
  v: string,
): boolean => normalizeSearch(
  `${String(o?.label || '')}${o?.value || ''}`,
).includes(normalizeSearch(v));

/**
 * `react-select` user-input search filter with support for an optional `alias` dictionary.
 *
 * * Dictionaries are typically accessed via the `i18n.t()` function (e.g., `useTranslation()` from `react-i18n`).
 * * When the `input` partially matches an alias from the start, the search string will expand to the corresponding
 *   value stored in the provided `alias` dictionary.
 * * Search strips diacritics while keeping letters from translated names.
 *
 * @since 1.2.1
 */
export const createAliasFilter = (
  alias?: Record<string, string>,
): <
  TOption extends DropdownOption,
>(
  option: TOption,
  value: string,
) => boolean => {
  if (!nonEmptyObject(alias)) {
    return (o, v) => matchesOption(o, v);
  }

  return (
    option,
    value,
  ) => {
    const input = normalizeSearch(value);
    const matches = Object.entries(alias).filter(([k]) => normalizeSearch(k).startsWith(input));

    return (!!matches?.length && matches.some(([, v]) => matchesOption(option, v)))
      || matchesOption(option, input);
  };
};
