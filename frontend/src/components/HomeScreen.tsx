// Tela inicial básica: título, grade de mapas e botão de entrada.
// O slideshow de fundo e o restante do visual entram na US3 (T036).
import { MAPS, MAP_NAMES } from "../data";
import type { MapName } from "../data/types";

interface Props {
  lastMap: MapName;
  onOpen: (map: MapName) => void;
}

export default function HomeScreen({ lastMap, onOpen }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div className="home-overlay relative z-10 flex flex-col justify-between min-h-screen w-full max-w-[520px] mx-auto px-5 py-7">
        <header className="text-center pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0b638]/15 border border-[#f0b638]/40 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#f0b638] animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-[#f0b638]">PRO EDITION</span>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-white leading-none drop-shadow-lg">
            BombCall <span className="text-[#f0b638]">CS2</span>
          </h1>
          <p className="text-sm text-[#a6bad0] mt-2 font-medium tracking-wide">
            Playbook Tático Premier • Callouts CS2Util • Leitura de Round
          </p>
        </header>

        <section className="my-auto py-5">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#8fa3b8]">Escolha o Mapa Premier</h2>
            <button
              type="button"
              onClick={() => onOpen(lastMap)}
              className="text-xs font-bold text-[#f0b638] hover:underline flex items-center gap-1"
            >
              Continuar último →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {MAP_NAMES.map((name) => {
              const isLast = name === lastMap;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => onOpen(name)}
                  className={`text-left p-3 rounded-xl border transition active:scale-95 ${
                    isLast
                      ? "bg-[#f0b638]/15 border-[#f0b638]/60 text-white"
                      : "bg-black/35 border-white/15 text-[#dce6f0] hover:border-white/35"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-base leading-tight">{name}</span>
                    {isLast && <span className="w-2 h-2 rounded-full bg-[#f0b638]"></span>}
                  </div>
                  <p className="text-[11px] text-[#9bb0c5] leading-snug mt-1 line-clamp-1">{MAPS[name].desc}</p>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpen(lastMap)}
            className="mt-4 w-full py-3.5 rounded-xl bg-[#f0b638] hover:bg-[#f5c453] active:scale-[0.98] text-[#0d141c] font-extrabold text-lg tracking-wide shadow-lg shadow-[#f0b638]/20 transition"
          >
            ENTRAR EM {lastMap.toUpperCase()}
          </button>
        </section>
      </div>
    </div>
  );
}
