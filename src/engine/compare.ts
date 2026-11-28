import type { Attribute, Character, Guess, GuessCell } from "../types";

function formatValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(" / ");
  return String(value);
}

function compareExact(guessValue: unknown, secretValue: unknown): "correct" | "wrong" {
  return guessValue === secretValue ? "correct" : "wrong";
}

function compareMulti(guessValue: unknown, secretValue: unknown): "correct" | "partial" | "wrong" {
  const guessArr = Array.isArray(guessValue) ? guessValue : [guessValue];
  const secretArr = Array.isArray(secretValue) ? secretValue : [secretValue];

  const guessSet = new Set(guessArr);
  const secretSet = new Set(secretArr);
  const sameSize = guessSet.size === secretSet.size;
  const allMatch = [...guessSet].every((v) => secretSet.has(v));

  if (sameSize && allMatch) return "correct";
  const overlap = [...guessSet].some((v) => secretSet.has(v));
  return overlap ? "partial" : "wrong";
}

function compareNumeric(
  guessValue: unknown,
  secretValue: unknown,
): { status: "correct" | "wrong"; direction?: "higher" | "lower" | "equal" } {
  const g = Number(guessValue);
  const s = Number(secretValue);
  if (g === s) return { status: "correct", direction: "equal" };
  return { status: "wrong", direction: g < s ? "higher" : "lower" };
}

export function compareCharacters<T extends Character>(
  guess: T,
  secret: T,
  attributes: Attribute[],
): Guess {
  const cells: GuessCell[] = attributes.map((attr) => {
    const guessValue = guess[attr.key];
    const secretValue = secret[attr.key];

    if (attr.type === "numeric") {
      const { status, direction } = compareNumeric(guessValue, secretValue);
      return { label: attr.label, value: formatValue(guessValue), status, direction };
    }

    if (attr.type === "multi") {
      return {
        label: attr.label,
        value: formatValue(guessValue),
        status: compareMulti(guessValue, secretValue),
      };
    }

    return {
      label: attr.label,
      value: formatValue(guessValue),
      status: compareExact(guessValue, secretValue),
    };
  });

  return {
    character: guess,
    cells,
    isWin: guess.id === secret.id,
  };
}
