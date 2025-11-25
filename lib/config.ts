import type { LanguageKey } from "./types";

export const WORD_LENGTH = 4;
export const MAX_GUESSES = 6;

export const LANGUAGE_LABEL: Record<LanguageKey, string> = {
  urdu: "Urdu",
  arabic: "Arabic",
  farsi: "Farsi",
  english: "English",
};

export const LANGUAGE_DIR: Record<LanguageKey, "rtl" | "ltr"> = {
  urdu: "rtl",
  arabic: "rtl",
  farsi: "rtl",
  english: "ltr",
};
