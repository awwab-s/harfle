import type { CellEval, CellStatus } from "./types";
import { WORD_LENGTH } from "./config";

export function evaluateGuess(guess: string, solution: string): CellEval[] {
  const solutionChars = solution.split("");
  const guessChars = guess.split("");

  const result: CellEval[] = new Array(WORD_LENGTH);
  const remaining = [...solutionChars];

  // Pass 1: correct positions
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessChars[i] === solutionChars[i]) {
      result[i] = { letter: guessChars[i], status: "correct" };
      remaining[i] = ""; // consume
    }
  }

  // Pass 2: present / absent
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i]) continue;
    const ch = guessChars[i];
    const idx = remaining.indexOf(ch);
    if (idx !== -1) {
      result[i] = { letter: ch, status: "present" };
      remaining[idx] = "";
    } else {
      result[i] = { letter: ch, status: "absent" };
    }
  }

  return result;
}

// Keyboard coloring priority
const statusRank: Record<CellStatus, number> = {
  empty: 0,
  absent: 1,
  present: 2,
  correct: 3,
};

export function mergeKeyStatus(
  current: CellStatus | undefined,
  next: CellStatus
): CellStatus {
  if (!current) return next;
  return statusRank[next] > statusRank[current] ? next : current;
}
