// Seletor horizontal de mapas do playbook (um botão por mapa, o ativo em destaque).
import { MAP_NAMES } from "../data";
import type { MapName } from "../data/types";

interface Props {
  current: MapName;
  onSelect: (name: MapName) => void;
}

export default function MapSelector({ current, onSelect }: Props) {
  return (
    <nav className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 mb-2">
      {MAP_NAMES.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={name === current}
          onClick={() => onSelect(name)}
          className={`px-3.5 py-2 rounded-lg text-sm font-bold whitespace-nowrap border transition ${
            name === current
              ? "bg-[#f0b638] text-[#0d141c] border-[#f0b638]"
              : "bg-[#16222f] text-[#b9cadb] border-[#2a3d52]"
          }`}
        >
          {name}
        </button>
      ))}
    </nav>
  );
}
