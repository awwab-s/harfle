"use client";

import { useMemo, useState } from "react";
import Grid from "./Grid";
import Keyboard from "./Keyboard";
import SettingsPanel from "./SettingsPanel";
import type {
  CellEval,
  CellStatus,
  GameStatus,
  LanguageKey,
} from "@/lib/types";
import {
  LANGUAGE_DIR,
  LANGUAGE_LABEL,
  MAX_GUESSES,
  WORD_LENGTH,
} from "@/lib/config";
import { evaluateGuess, mergeKeyStatus } from "@/lib/engine";
import { WORDS_BY_LANGUAGE, pickRandomWord } from "@/lib/words";
import { arabicFont, englishFont, farsiFont, urduFont } from "@/lib/fonts";
import { KEYBOARD_LAYOUT } from "@/lib/keyboard";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

const DEFAULT_LANGUAGE: LanguageKey = "urdu";

const FONT_BY_LANGUAGE: Record<LanguageKey, string> = {
  urdu: farsiFont.className,
  arabic: arabicFont.className,
  farsi: farsiFont.className,
  english: arabicFont.className,
};

export default function Game() {
  const [language, setLanguage] = useState<LanguageKey>(DEFAULT_LANGUAGE);
  const [solution, setSolution] = useState<string>(() =>
    pickRandomWord(DEFAULT_LANGUAGE)
  );
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [status, setStatus] = useState<GameStatus>("playing");
  const [keyStatuses, setKeyStatuses] = useState<Record<string, CellStatus>>(
    {}
  );
  const [showSettings, setShowSettings] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const dir = LANGUAGE_DIR[language];
  const languageFontClass = FONT_BY_LANGUAGE[language];

  const evaluations: CellEval[][] = useMemo(
    () => guesses.map((g) => evaluateGuess(g, solution)),
    [guesses, solution]
  );

  function startNewGame(nextLang: LanguageKey = language) {
    setLanguage(nextLang);
    setSolution(pickRandomWord(nextLang));
    setGuesses([]);
    setCurrentGuess("");
    setStatus("playing");
    setKeyStatuses({});
    setStatusMessage(null);
    setShowResult(false);
  }

  function handleChangeLanguage(lang: LanguageKey) {
    startNewGame(lang);
    setShowSettings(false);
  }

  function handleKeyPress(key: string) {
    if (status !== "playing") return;
    if (currentGuess.length >= WORD_LENGTH) return;

    const next = language === "english" ? key.toUpperCase() : key;
    setCurrentGuess((prev) => prev + next);
    setStatusMessage(null);
  }

  function handleDelete() {
    if (status !== "playing") return;
    setCurrentGuess((prev) => prev.slice(0, -1));
    setStatusMessage(null);
  }

  function handleEnter() {
    if (status !== "playing") return;

    if (currentGuess.length !== WORD_LENGTH) {
      setStatusMessage("Not enough letters");
      return;
    }

    const list = WORDS_BY_LANGUAGE[language];
    if (!list.includes(currentGuess)) {
      setStatusMessage("Not in word list");
      return;
    }

    const newGuesses = [...guesses, currentGuess];
    setGuesses(newGuesses);

    const evalResult = evaluateGuess(currentGuess, solution);

    setKeyStatuses((prev) => {
      const nextStatuses: Record<string, CellStatus> = { ...prev };
      for (const cell of evalResult) {
        const letterKey =
          language === "english" ? cell.letter.toUpperCase() : cell.letter;
        nextStatuses[letterKey] = mergeKeyStatus(
          nextStatuses[letterKey],
          cell.status
        );
      }
      return nextStatuses;
    });

    if (currentGuess === solution) {
      setStatus("won");
      setShowResult(true);
      setStatusMessage(null);
      setCurrentGuess("");
      return;
    }

    if (newGuesses.length >= MAX_GUESSES) {
      setStatus("lost");
      setShowResult(true);
      setStatusMessage(null);
      setCurrentGuess("");
      return;
    }

    setCurrentGuess("");
    setStatusMessage(null);
  }

  const keyboardRows = KEYBOARD_LAYOUT[language];

  return (
    <div
      className="
        flex flex-col items-center justify-between 
        w-full max-w-md h-full max-h-screen
      "
      dir="ltr"
    >
      {/* Header */}
      <header
        className={`
        flex items-center justify-between w-full px-4 mb-4
        ${arabicFont.className}
      `}
        dir="rtl"
      >
        <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">حرفل</h1>
        <button
          className="rounded-full p-2.5 text-slate-100 hover:bg-[#3a3a3c] cursor-pointer transition-colors duration-200"
          onClick={() => setShowSettings(true)}
        >
          <Settings className="h-6 w-6" />
        </button>
      </header>

      {/* Grid */}
      <div
        className={`flex-1 flex items-center justify-center w-full px-2 ${languageFontClass}`}
        dir={dir}
      >
        <Grid
          evaluations={evaluations}
          currentGuess={currentGuess}
          status={status}
        />
      </div>

      {/* Small status message */}
      {statusMessage && (
        <div className={`${englishFont.className} text-xs mb-1 text-slate-300`}>
          {statusMessage}
        </div>
      )}

      {/* Keyboard Grid */}
      <div className={`w-full px-2 ${languageFontClass}`} dir={dir}>
        <Keyboard
          rows={keyboardRows}
          onKey={handleKeyPress}
          onEnter={handleEnter}
          onDelete={handleDelete}
          keyStatuses={keyStatuses}
          isRtl={dir === "rtl"}
        />
      </div>

      {/* Settings Panel Popup */}
      <SettingsPanel
        open={showSettings}
        language={language}
        onClose={() => setShowSettings(false)}
        onChangeLanguage={handleChangeLanguage}
      />

      {/* Result popup */}
      {showResult && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60">
          <div className="bg-[#121213] border border-[#3a3a3c] rounded-lg p-4 w-72 text-center">
            <h2 className={`${arabicFont.className} text-xl font-bold mb-2`}>
              {status === "won" ? "You got it!" : "Better luck next time"}
            </h2>
            <p className="text-base mb-3">
              <span className={arabicFont.className}>The word was: </span>
              <span className={`${languageFontClass}`}>{solution}</span>
            </p>
            <div className="space-y-2">
              <Button
                className="w-full bg-[#6aaa64] hover:bg-[#7cc773] text-slate-50 cursor-pointer transition-colors duration-200"
                onClick={() => startNewGame(language)}
              >
                Play again
              </Button>
              <Button
                className="w-full bg-[#3a3a3c] hover:bg-[#4b4b4d] text-slate-50 cursor-pointer transition-colors duration-200"
                onClick={() => setShowResult(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
