import type { Character, Hint } from "../types";

export function HintsPanel({
  hints,
  secret,
  wrongGuessCount,
}: {
  hints: Hint[];
  secret: Character;
  wrongGuessCount: number;
}) {
  if (hints.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {hints.map((hint) => {
        const unlocked = wrongGuessCount >= hint.unlockAfter;
        const missing = hint.unlockAfter - wrongGuessCount;

        return (
          <div
            key={hint.key}
            className="flex min-w-[140px] flex-1 flex-col items-center gap-1 rounded-xl border border-neutral-800 bg-[#111214]/90 p-3 text-center backdrop-blur-sm"
          >
            <span className="text-xs font-medium text-neutral-400">{hint.label}</span>
            {unlocked ? (
              <span className="text-sm font-semibold text-neutral-100">
                {String(secret[hint.key])}
              </span>
            ) : (
              <span className="text-xs text-neutral-600">
                Libera em {missing} palpite{missing === 1 ? "" : "s"}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
