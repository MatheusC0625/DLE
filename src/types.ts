export type AttributeType = "exact" | "multi" | "numeric";

/** Authoring-time attribute def, type-checked against a concrete character shape. */
export type AttributeDef<T> = {
  key: keyof T & string;
  label: string;
  type: AttributeType;
};

/** Widened, theme-agnostic attribute def — what the engine/UI consume. */
export type Attribute = {
  key: string;
  label: string;
  type: AttributeType;
};

/** Authoring-time hint def: a spoiler revealed after enough wrong guesses. */
export type HintDef<T> = {
  key: keyof T & string;
  label: string;
  unlockAfter: number;
};

/** Widened, theme-agnostic hint def. */
export type Hint = {
  key: string;
  label: string;
  unlockAfter: number;
};

export type Character = {
  id: string;
  name: string;
  aliases?: string[];
  portrait?: string;
  [key: string]: unknown;
};

export type ThemeId = "fma" | "genshin";

export type Theme = {
  id: ThemeId;
  title: string;
  subtitle: string;
  accent: string;
  background?: string;
  characters: Character[];
  attributes: Attribute[];
  hints: Hint[];
};

export type CellStatus = "correct" | "partial" | "wrong";

export type GuessCell = {
  label: string;
  value: string;
  status: CellStatus;
  direction?: "higher" | "lower" | "equal";
};

export type Guess = {
  character: Character;
  cells: GuessCell[];
  isWin: boolean;
};
