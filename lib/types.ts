export type LanguageKey = "urdu" | "arabic" | "farsi" | "english";

export type CellStatus = "correct" | "present" | "absent" | "empty";

export interface CellEval {
  letter: string;
  status: CellStatus;
}

export type GameStatus = "playing" | "won" | "lost";
