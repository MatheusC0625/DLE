import { useState } from "react";
import type { Character } from "../types";

export function WinBanner({
  character,
  guessCount,
  streak,
  accent,
}: {
  character: Character;
  guessCount: number;
  streak: number;
  accent: string;
}) {
  const [copied, setCopied] = useState(false);

  function share() {
    const text = `DLE — acertei "${character.name}" em ${guessCount} tentativa${guessCount === 1 ? "" : "s"}! 🔥 Sequência: ${streak}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div
      className="flex flex-col items-center gap-2 rounded-xl border p-5 text-center"
      style={{ borderColor: accent, backgroundColor: `${accent}1a` }}
    >
      <p className="text-lg font-semibold text-neutral-50">
        Acertou! Era {character.name}.
      </p>
      <p className="text-sm text-neutral-300">
        {guessCount} tentativa{guessCount === 1 ? "" : "s"} · sequência de {streak} dia{streak === 1 ? "" : "s"}
      </p>
      <button
        type="button"
        onClick={share}
        className="mt-1 rounded-lg px-4 py-2 text-sm font-medium text-white transition"
        style={{ backgroundColor: accent }}
      >
        {copied ? "Copiado!" : "Compartilhar resultado"}
      </button>
    </div>
  );
}
