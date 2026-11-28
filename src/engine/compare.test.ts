import { describe, expect, it } from "vitest";
import { compareCharacters } from "./compare";
import type { AttributeDef, Character } from "../types";

type TestChar = Character & {
  species: string;
  factions: string[];
  age: number;
};

const attributes: AttributeDef<TestChar>[] = [
  { key: "species", label: "Espécie", type: "exact" },
  { key: "factions", label: "Facções", type: "multi" },
  { key: "age", label: "Idade", type: "numeric" },
];

const secret: TestChar = {
  id: "secret",
  name: "Secret",
  species: "Human",
  factions: ["Military", "Resistance"],
  age: 30,
};

describe("compareCharacters", () => {
  it("marks every attribute correct and isWin true when guessing the secret itself", () => {
    const result = compareCharacters(secret, secret, attributes);
    expect(result.isWin).toBe(true);
    expect(result.cells.every((c) => c.status === "correct")).toBe(true);
  });

  it("marks exact attribute wrong on mismatch", () => {
    const guess: TestChar = { ...secret, id: "g", species: "Robot" };
    const result = compareCharacters(guess, secret, attributes);
    expect(result.cells[0].status).toBe("wrong");
  });

  it("marks multi attribute correct only when sets match exactly", () => {
    const guess: TestChar = { ...secret, id: "g", factions: ["Resistance", "Military"] };
    const result = compareCharacters(guess, secret, attributes);
    expect(result.cells[1].status).toBe("correct");
  });

  it("marks multi attribute partial on overlap without exact match", () => {
    const guess: TestChar = { ...secret, id: "g", factions: ["Military"] };
    const result = compareCharacters(guess, secret, attributes);
    expect(result.cells[1].status).toBe("partial");
  });

  it("marks multi attribute wrong when there is no overlap", () => {
    const guess: TestChar = { ...secret, id: "g", factions: ["Pirates"] };
    const result = compareCharacters(guess, secret, attributes);
    expect(result.cells[1].status).toBe("wrong");
  });

  it("gives a higher/lower direction hint for numeric attributes", () => {
    const lower: TestChar = { ...secret, id: "g1", age: 20 };
    const higher: TestChar = { ...secret, id: "g2", age: 40 };
    expect(compareCharacters(lower, secret, attributes).cells[2].direction).toBe("higher");
    expect(compareCharacters(higher, secret, attributes).cells[2].direction).toBe("lower");
    expect(compareCharacters(secret, secret, attributes).cells[2].direction).toBe("equal");
  });
});
