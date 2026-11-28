import { useMemo } from "react";
import type { Theme } from "../types";
import { compareCharacters } from "../engine/compare";
import { getDailyCharacter, todayKey } from "../engine/dailyPick";
import { useLocalStorage } from "./useLocalStorage";

type DayState = {
  guessIds: string[];
  won: boolean;
};

type StreakState = {
  count: number;
  lastWonDate: string | null;
};

const emptyDay: DayState = { guessIds: [], won: false };
const emptyStreak: StreakState = { count: 0, lastWonDate: null };

export function useDailyGame(theme: Theme) {
  const today = todayKey();
  // Re-reads the clock only when the calendar day (`today`) actually
  // changes, not on every render.
  const secret = useMemo(
    () => getDailyCharacter(theme.characters, theme.id, new Date()),
    [theme, today],
  );

  const [day, setDay] = useLocalStorage<DayState>(`dle:${theme.id}:${today}`, emptyDay);
  const [streak, setStreak] = useLocalStorage<StreakState>(`dle:${theme.id}:streak`, emptyStreak);

  const guesses = useMemo(
    () =>
      day.guessIds
        .map((id) => theme.characters.find((c) => c.id === id))
        .filter((c) => !!c)
        .map((c) => compareCharacters(c, secret, theme.attributes)),
    [day.guessIds, secret, theme],
  );

  function submitGuess(characterId: string) {
    if (day.won) return;
    if (day.guessIds.includes(characterId)) return;

    const character = theme.characters.find((c) => c.id === characterId);
    if (!character) return;

    const won = character.id === secret.id;
    setDay({ guessIds: [...day.guessIds, characterId], won });

    if (won && streak.lastWonDate !== today) {
      const isConsecutive = isYesterday(streak.lastWonDate, today);
      setStreak({
        count: isConsecutive ? streak.count + 1 : 1,
        lastWonDate: today,
      });
    }
  }

  const guessedIds = new Set(day.guessIds);
  const remainingCharacters = theme.characters.filter((c) => !guessedIds.has(c.id));
  const wrongGuessCount = guesses.length - (day.won ? 1 : 0);

  return {
    secret,
    guesses,
    won: day.won,
    wrongGuessCount,
    streak: streak.count,
    submitGuess,
    remainingCharacters,
    allCharacters: theme.characters,
  };
}

function isYesterday(lastDate: string | null, today: string): boolean {
  if (!lastDate) return false;
  const last = new Date(`${lastDate}T00:00:00.000Z`);
  const current = new Date(`${today}T00:00:00.000Z`);
  const diffDays = Math.round((current.getTime() - last.getTime()) / 86_400_000);
  return diffDays === 1;
}
