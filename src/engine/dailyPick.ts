import type { Character } from "../types";

const MS_PER_DAY = 86_400_000;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (Math.imul(31, hash) + input.charCodeAt(i)) | 0;
  }
  return hash >>> 0;
}

function shuffle<T>(items: T[], seed: number): T[] {
  const rng = mulberry32(seed);
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function daysSinceEpoch(date: Date): number {
  return Math.floor(date.getTime() / MS_PER_DAY);
}

/**
 * Deterministic daily pick: cycles through the whole roster (shuffled once
 * per cycle, seeded by theme + cycle number) before any character repeats.
 */
export function getDailyCharacter<T extends Character>(
  characters: T[],
  themeId: string,
  date: Date = new Date(),
): T {
  const day = daysSinceEpoch(date);
  const cycle = Math.floor(day / characters.length);
  const seed = hashString(`${themeId}:${cycle}`);
  const shuffled = shuffle(characters, seed);
  return shuffled[day % characters.length];
}

export function todayKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}
