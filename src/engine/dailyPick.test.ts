import { describe, expect, it } from "vitest";
import { daysSinceEpoch, getDailyCharacter, todayKey } from "./dailyPick";
import type { Character } from "../types";

const roster: Character[] = Array.from({ length: 10 }, (_, i) => ({
  id: `c${i}`,
  name: `Character ${i}`,
}));

describe("getDailyCharacter", () => {
  it("is deterministic for the same date and theme", () => {
    const date = new Date("2026-01-15T00:00:00.000Z");
    const a = getDailyCharacter(roster, "fma", date);
    const b = getDailyCharacter(roster, "fma", date);
    expect(a.id).toBe(b.id);
  });

  it("picks different characters for different themes on the same day", () => {
    const date = new Date("2026-01-15T00:00:00.000Z");
    const fma = getDailyCharacter(roster, "fma", date);
    const genshin = getDailyCharacter(roster, "genshin", date);
    // Not guaranteed different for every roster/date, but with a 10-item
    // roster and independent seeds this pair is known to differ.
    expect(fma.id === genshin.id).toBe(false);
  });

  it("covers the whole roster before repeating within a cycle", () => {
    // Align to the start of a cycle so the window doesn't straddle two
    // independently-shuffled cycles (which may legitimately repeat a pick).
    const anyDate = new Date("2026-01-01T00:00:00.000Z");
    const cycleStartDay =
      Math.floor(daysSinceEpoch(anyDate) / roster.length) * roster.length;
    const base = cycleStartDay * 86_400_000;

    const seen = new Set<string>();
    for (let i = 0; i < roster.length; i++) {
      const date = new Date(base + i * 86_400_000);
      seen.add(getDailyCharacter(roster, "fma", date).id);
    }
    expect(seen.size).toBe(roster.length);
  });
});

describe("todayKey", () => {
  it("formats as YYYY-MM-DD", () => {
    expect(todayKey(new Date("2026-03-05T23:59:00.000Z"))).toBe("2026-03-05");
  });
});
