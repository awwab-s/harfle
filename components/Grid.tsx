import type { CellEval, CellStatus, GameStatus } from "@/lib/types";
import { MAX_GUESSES, WORD_LENGTH } from "@/lib/config";

interface GridProps {
  evaluations: CellEval[][];
  currentGuess: string;
  status: GameStatus;
}

function tileClass(status: CellStatus) {
  switch (status) {
    case "correct":
      return "bg-[#6aaa64] border-[#6aaa64]";
    case "present":
      return "bg-[#c9b458] border-[#c9b458]";
    case "absent":
      return "bg-[#3a3a3c] border-[#3a3a3c]";
    case "empty":
    default:
      return "bg-[#121213] border-[#3a3a3c]";
  }
}

export default function Grid({ evaluations, currentGuess, status }: GridProps) {
  const rows = Array.from({ length: MAX_GUESSES }, (_, rowIdx) => {
    if (rowIdx < evaluations.length) {
      return evaluations[rowIdx];
    }

    if (rowIdx === evaluations.length && status === "playing") {
      const chars = currentGuess.split("");
      return Array.from({ length: WORD_LENGTH }, (_, i) => ({
        letter: chars[i] ?? "",
        status: "empty" as const,
      }));
    }

    return Array.from({ length: WORD_LENGTH }, () => ({
      letter: "",
      status: "empty" as const,
    }));
  });

  return (
    <div className="grid gap-1">
      {rows.map((row, r) => (
        <div key={r} className="flex justify-center gap-1">
          {row.map((cell, c) => (
            <div
              key={c}
              className={`flex items-center justify-center 
                h-12 w-12 border-2 text-2xl font-bold uppercase 
                ${tileClass(cell.status)}
              `}
            >
              {cell.letter}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
