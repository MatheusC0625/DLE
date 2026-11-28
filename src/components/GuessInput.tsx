import { useMemo, useState } from "react";
import type { Character } from "../types";

export function GuessInput({
  characters,
  accent,
  onGuess,
}: {
  characters: Character[];
  accent: string;
  onGuess: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return characters
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.aliases?.some((a) => a.toLowerCase().includes(q)),
      )
      .slice(0, 8);
  }, [query, characters]);

  function pick(id: string) {
    onGuess(id);
    setQuery("");
    setIsOpen(false);
  }

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && matches[0]) pick(matches[0].id);
        }}
        placeholder="Digite o nome do personagem..."
        className="w-full rounded-lg border border-neutral-700 bg-[#111214] px-4 py-2.5 text-sm text-neutral-100 outline-none placeholder:text-neutral-500 focus:ring-1"
        style={{ borderColor: isOpen && matches.length ? accent : undefined }}
      />

      {isOpen && matches.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-neutral-700 bg-[#111214] shadow-xl">
          {matches.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => pick(c.id)}
                className="block w-full px-4 py-2 text-left text-sm text-neutral-200 hover:bg-neutral-800"
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
