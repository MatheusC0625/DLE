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

export type Character = {
  id: string;
  name: string;
  aliases?: string[];
  image?: string;
  [key: string]: unknown;
};

export type ThemeId = "fma" | "genshin";

export type Theme = {
  id: ThemeId;
  title: string;
  subtitle: string;
  accent: string;
  characters: Character[];
  attributes: Attribute[];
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
