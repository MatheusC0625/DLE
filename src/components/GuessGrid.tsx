import type { Attribute, Guess } from "../types";

const statusClass: Record<string, string> = {
  correct: "bg-emerald-600/80 border-emerald-500 text-white",
  partial: "bg-amber-500/80 border-amber-400 text-white",
  wrong: "bg-neutral-800 border-neutral-700 text-neutral-300",
};

const directionArrow: Record<string, string> = {
  higher: "↑",
  lower: "↓",
  equal: "",
};

export function GuessGrid({
  guesses,
  attributes,
}: {
  guesses: Guess[];
  attributes: Attribute[];
}) {
  if (guesses.length === 0) {
    return (
      <p className="text-center text-sm text-neutral-500">
        Seus palpites vão aparecer aqui.
      </p>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[640px]">
        <div
          className="grid gap-1.5 text-xs font-medium text-neutral-400"
          style={{ gridTemplateColumns: `140px repeat(${attributes.length}, 1fr)` }}
        >
          <div />
          {attributes.map((attr) => (
            <div key={String(attr.key)} className="px-1 text-center">
              {attr.label}
            </div>
          ))}
        </div>

        <div className="mt-1 flex flex-col-reverse gap-1.5">
          {guesses.map((guess, index) => (
            <div
              key={`${guess.character.id}-${index}`}
              className="grid gap-1.5"
              style={{ gridTemplateColumns: `140px repeat(${attributes.length}, 1fr)` }}
            >
              <div className="flex items-center truncate rounded-lg border border-neutral-700 bg-[#111214] px-2 py-2.5 text-sm font-medium text-neutral-100">
                {guess.character.name}
              </div>
              {guess.cells.map((cell, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-center rounded-lg border px-1 py-2.5 text-center text-xs font-medium leading-tight ${statusClass[cell.status]}`}
                >
                  {cell.value}
                  {cell.direction && cell.direction !== "equal" && (
                    <span className="ml-1">{directionArrow[cell.direction]}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
