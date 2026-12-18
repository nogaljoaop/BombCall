// Filtros por tipo e lista de estratégias da aba atual.
import type { Filter, Tactic } from "../data/types";

const FILTERS: Filter[] = ["Todas", "Default", "Execute", "Split", "Fake", "Contact"];

interface Props {
  tactics: Tactic[];
  filter: Filter;
  activeIdx: number;
  onFilter: (filter: Filter) => void;
  onSelect: (index: number) => void;
}

export default function TacticList({ tactics, filter, activeIdx, onFilter, onSelect }: Props) {
  return (
    <>
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 mb-2.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => onFilter(f)}
            className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap border transition ${
              filter === f
                ? "bg-[#f0b638] text-[#0d141c] border-[#f0b638]"
                : "bg-[#16222f] text-[#9eb2c6] border-[#2a3d52]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 mb-3">
        {tactics.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={i === activeIdx}
            onClick={() => onSelect(i)}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition flex items-center justify-between gap-2 ${
              i === activeIdx
                ? "bg-[#1d2d3d] border-[#f0b638] text-white"
                : "bg-[#16222f] border-[#2a3d52] text-[#c7d6e6]"
            }`}
          >
            <div>
              <div className="font-bold text-[15px] leading-tight">{t.name}</div>
              <div className="text-[11px] text-[#8fa3b8] font-semibold mt-0.5">{t.meta}</div>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-black/30 text-[#f0b638] border border-[#f0b638]/30">
              {t.type}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
