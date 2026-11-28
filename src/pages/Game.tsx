import { Link, useParams } from "react-router-dom";
import { themes } from "../data/themes";
import { useDailyGame } from "../hooks/useDailyGame";
import { GuessInput } from "../components/GuessInput";
import { GuessGrid } from "../components/GuessGrid";
import { WinBanner } from "../components/WinBanner";
import { HintsPanel } from "../components/HintsPanel";
import type { Theme, ThemeId } from "../types";

export default function Game() {
  const { themeId } = useParams<{ themeId: ThemeId }>();
  const theme = themeId ? themes[themeId] : undefined;

  if (!theme) {
    return (
      <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-neutral-300">Tema não encontrado.</p>
        <Link to="/" className="text-sm text-emerald-400 hover:underline">
          Voltar
        </Link>
      </div>
    );
  }

  return <GameBoard key={theme.id} theme={theme} />;
}

function GameBoard({ theme }: { theme: Theme }) {
  const { secret, guesses, won, wrongGuessCount, streak, submitGuess, remainingCharacters } =
    useDailyGame(theme);

  return (
    <div
      className="flex flex-1 flex-col bg-cover bg-center bg-fixed"
      style={theme.background ? { backgroundImage: `url(${theme.background})` } : undefined}
    >
      <div className="flex flex-1 flex-col bg-black/70">
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
          <div>
            <Link to="/" className="text-sm text-neutral-300 hover:text-neutral-100">
              ← Trocar jogo
            </Link>
            <h1 className="mt-2 text-2xl font-semibold text-neutral-50">{theme.title}</h1>
            <p className="text-sm text-neutral-300">{theme.subtitle}</p>
          </div>

          <HintsPanel hints={theme.hints} secret={secret} wrongGuessCount={wrongGuessCount} />

          {won ? (
            <WinBanner
              character={secret}
              guessCount={guesses.length}
              streak={streak}
              accent={theme.accent}
            />
          ) : (
            <GuessInput
              characters={remainingCharacters}
              accent={theme.accent}
              onGuess={submitGuess}
            />
          )}

          <GuessGrid guesses={guesses} attributes={theme.attributes} />
        </div>
      </div>
    </div>
  );
}
