import { Link } from "react-router-dom";
import { themeList } from "../data/themes";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-4 py-10 text-center">
      <div>
        <h1 className="text-3xl font-semibold text-neutral-50">DLE</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Escolha um universo e adivinhe o personagem do dia.
        </p>
      </div>

      <div className="grid w-full gap-4 sm:grid-cols-2">
        {themeList.map((theme) => (
          <Link
            key={theme.id}
            to={`/jogo/${theme.id}`}
            className="flex flex-col gap-1 rounded-xl border border-neutral-800 bg-[#111214] p-5 text-left transition hover:-translate-y-0.5 hover:border-neutral-700"
            style={{ borderTopWidth: 4, borderTopColor: theme.accent }}
          >
            <span className="text-lg font-semibold text-neutral-50">{theme.title}</span>
            <span className="text-sm text-neutral-400">{theme.subtitle}</span>
            <span className="mt-2 text-xs text-neutral-500">
              {theme.characters.length} personagens
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
