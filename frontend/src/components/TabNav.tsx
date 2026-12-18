// Abas do playbook: Bomb A, Bomb B e Fim do Round (a aba E tem destaque vermelho, como no legado).
import type { Tab } from "../data/types";

const TABS: [Tab, string][] = [
  ["A", "Bomb A"],
  ["B", "Bomb B"],
  ["E", "Fim do Round"],
];

interface Props {
  tab: Tab;
  onSelect: (tab: Tab) => void;
}

export default function TabNav({ tab, onSelect }: Props) {
  return (
    <nav className="grid grid-cols-3 gap-1.5 mb-2.5">
      {TABS.map(([key, label]) => (
        <button
          key={key}
          type="button"
          aria-pressed={tab === key}
          onClick={() => onSelect(key)}
          className={`py-2.5 rounded-lg text-sm font-extrabold border transition ${
            tab === key
              ? key === "E"
                ? "bg-[#ff4d4f]/20 text-[#ff6b6d] border-[#ff4d4f]"
                : "bg-[#f0b638]/15 text-[#f0b638] border-[#f0b638]"
              : "bg-[#16222f] text-[#9eb2c6] border-[#2a3d52]"
          }`}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
