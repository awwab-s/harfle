import type { LanguageKey } from "@/lib/types";
import { ENGLISH_WORDS } from "./english";
import { URDU_WORDS } from "./urdu";
import { ARABIC_WORDS } from "./arabic";
import { FARSI_WORDS } from "./farsi";

export const WORDS_BY_LANGUAGE: Record<LanguageKey, string[]> = {
  english: ENGLISH_WORDS,
  urdu: URDU_WORDS,
  arabic: ARABIC_WORDS,
  farsi: FARSI_WORDS,
};

export function pickRandomWord(lang: LanguageKey): string {
  const list = WORDS_BY_LANGUAGE[lang];
  return list[Math.floor(Math.random() * list.length)];
}
