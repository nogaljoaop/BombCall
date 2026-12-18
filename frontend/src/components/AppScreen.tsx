// Playbook: topo, seletor de mapas, abas, mapa tático, lista e detalhe da estratégia.
// A aba Fim do Round mostra o RoundPanel; as demais, lista, detalhe e a leitura do jogo.
import { MAPS } from "../data";
import { getFilteredTactics } from "../lib/tactics";
import { computeInsight } from "../lib/insight";
import type { Filter, MapName, MarkAction, MarkTarget, RoundRecord, Tab, UiState } from "../data/types";
import InsightCard from "./InsightCard";
import RoundPanel from "./RoundPanel";
import MapSelector from "./MapSelector";
import TabNav from "./TabNav";
import TacticalMap from "./TacticalMap";
import TacticList from "./TacticList";
import TacticDetail from "./TacticDetail";

interface Props {
  map: MapName;
  history: RoundRecord[];
  ui: UiState;
  onHome: () => void;
  onSelectMap: (name: MapName) => void;
  onTab: (tab: Tab) => void;
  onFilter: (filter: Filter) => void;
  onSelectTactic: (index: number) => void;
  onMarkTarget: (t: MarkTarget) => void;
  onMarkAction: (a: MarkAction) => void;
  onMark: (id: string) => void;
  onSave: () => void;
  onUndo: () => void;
  onReset: () => void;
}

export default function AppScreen({ map, history, ui, onHome, onSelectMap, onTab, onFilter, onSelectTactic, onMarkTarget, onMarkAction, onMark, onSave, onUndo, onReset }: Props) {
  const data = MAPS[map];
  const isEnd = ui.tab === "E";
  const filtered = getFilteredTactics(data, ui.tab, ui.filter);
  const activeIdx = Math.min(ui.selectedTactic, Math.max(0, filtered.length - 1));
  const tactic = filtered[activeIdx];
  const insight = computeInsight(data, history);

  return (
    <div className="min-h-screen w-full max-w-[520px] mx-auto px-3 pb-10 pt-2">
      <header className="flex items-center justify-between gap-2 mb-2.5 pt-1">
        <button
          type="button"
          onClick={onHome}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16222f] border border-[#2a3d52] text-sm font-bold text-[#c9d7e6] active:scale-95 transition"
        >
          <span>←</span>
          <span>Início</span>
        </button>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5">
            <span className="font-extrabold text-lg leading-none text-white">BombCall</span>
            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#f0b638] text-[#0d141c] tracking-wider">PRO</span>
          </div>
          <div className="text-[11px] font-bold text-[#8fa3b8] uppercase tracking-wider leading-tight">{map}</div>
        </div>
        <div className="px-2.5 py-1.5 rounded-lg bg-[#16222f] border border-[#2a3d52] text-xs font-bold text-[#f0b638]">
          {history.length} rds
        </div>
      </header>

      <MapSelector current={map} onSelect={onSelectMap} />
      <TabNav tab={ui.tab} onSelect={onTab} />

      <div className="relative mb-2.5">
        <TacticalMap
          map={data}
          tactic={isEnd ? undefined : tactic}
          isEnd={isEnd}
          history={history}
          curEnemy={ui.curEnemy}
          curAlly={ui.curAlly}
          onMark={onMark}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 px-2 py-1.5 rounded-lg bg-[#16222f]/90 border border-[#2a3d52] text-[11px] font-semibold text-[#b8cadb]">
          {isEnd ? (
            <>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#ff4d4f]"></span> Inimigo</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]"></span> Amigo morto</span>
              </div>
              <span className="text-[#f0b638]">{ui.markAction === "add" ? "Modo: Adicionar (+)" : "Modo: Apagar (-)"}</span>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#f0b638]"></span> Entrada</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 border-t border-dashed border-[#f0b638]"></span> Fake</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]"></span> S</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#f97316]"></span> M</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#facc15]"></span> F</span>
              </div>
            </>
          )}
        </div>
      </div>

      {isEnd ? (
        <RoundPanel
          target={ui.markTarget}
          action={ui.markAction}
          armedReset={ui.armedReset}
          insight={insight}
          onTarget={onMarkTarget}
          onAction={onMarkAction}
          onSave={onSave}
          onUndo={onUndo}
          onReset={onReset}
        />
      ) : (
        <main>
          <TacticList tactics={filtered} filter={ui.filter} activeIdx={activeIdx} onFilter={onFilter} onSelect={onSelectTactic} />
          {tactic && <TacticDetail tactic={tactic} />}
          <InsightCard insight={insight} />
        </main>
      )}
    </div>
  );
}
