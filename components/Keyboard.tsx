import type { CellStatus } from "@/lib/types";

interface KeyboardProps {
  rows: string[];
  onKey: (key: string) => void;
  onEnter: () => void;
  onDelete: () => void;
  keyStatuses: Record<string, CellStatus>;
  isRtl?: boolean;
}

function keyColor(status: CellStatus | undefined) {
  switch (status) {
    case "correct":
      return "bg-[#6aaa64] hover:bg-[#7cc773] text-white";   // green
    case "present":
      return "bg-[#c9b458] hover:bg-[#d7c164] text-white";   // yellow
    case "absent":
      return "bg-[#3a3a3c] hover:bg-[#4b4b4d] text-white";   // dark gray
    default:
      return "bg-[#818384] hover:bg-[#9b9d9f] text-white";   // default gray
  }
}

export default function Keyboard({
  rows,
  onKey,
  onEnter,
  onDelete,
  keyStatuses,
  isRtl = false,
}: KeyboardProps) {
  return (
    <div className="flex flex-col gap-1 mt-4 select-none">
      {rows.map((row, rowIdx) => {
        const keys = row.includes(" ") ? row.split(" ") : row.split("");

        const isLastRow = rowIdx === rows.length - 1;

        return (
          <div key={rowIdx} className="flex justify-center gap-1">
            {/* For RTL, Enter on the left, Delete on the right.
                For LTR, Delete on the left, Enter on the right. */}
            {isLastRow && (
              <>
                {isRtl ? (
                  <button
                    type="button"
                    onClick={onEnter}
                    className="px-2 sm:px-3 sm:h-10 rounded-md text-xs sm:text-sm font-semibold bg-[#818384] hover:bg-[#9b9d9f] text-white cursor-pointer transition-colors duration-200"
                    aria-label="Enter"
                  >
                    ⏎
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onDelete}
                    className="px-2 sm:px-3 sm:h-10 rounded-md text-xs sm:text-sm font-semibold bg-[#818384] hover:bg-[#9b9d9f] text-white cursor-pointer transition-colors duration-200"
                    aria-label="Delete"
                  >
                    ⌦
                  </button>
                )}
              </>
            )}

            {keys.map((k) => {
              const label = k;
              const status =
                keyStatuses[label.toUpperCase()] || keyStatuses[label];
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onKey(label)}
                  className={`flex-1 h-8 sm:h-10 rounded-md text-sm sm:text-base font-semibold cursor-pointer transition-colors duration-200 ${keyColor(
                    status
                  )}`}
                >
                  {label}
                </button>
              );
            })}

            {isLastRow && (
              <>
                {isRtl ? (
                  <button
                    type="button"
                    onClick={onDelete}
                    className="px-2 sm:px-3 sm:h-10 rounded-md text-xs sm:text-sm font-semibold bg-[#818384] hover:bg-[#9b9d9f] text-white cursor-pointer transition-colors duration-200"
                    aria-label="Delete"
                  >
                    ⌦
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onEnter}
                    className="px-2 sm:px-3 sm:h-10 rounded-md text-xs sm:text-sm font-semibold bg-[#818384] hover:bg-[#9b9d9f] text-white cursor-pointer transition-colors duration-200"
                    aria-label="Enter"
                  >
                    ⏎
                  </button>
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
