// Tela única: mapas à esquerda, mapa tático no centro e o painel do modo atual à direita.
import { useEffect, useMemo, useRef, useState } from "react";
import { MAPS } from "./data";
import type { Mode } from "./data/types";
import { computeInsight } from "./lib/insight";
import { MAX_PER_TEAM, totalMarks } from "./lib/round";
import { computeStats } from "./lib/stats";
import { getTactics, openTactic } from "./lib/tactics";
import { useTheme } from "./lib/theme";
import { useBombCallState } from "./state/useBombCallState";
import MapRail from "./components/MapRail";
import PlaybookPanel from "./components/PlaybookPanel";
import RoundPanel from "./components/RoundPanel";
import StatsPanel, { type Scope } from "./components/StatsPanel";
import TacticalMap from "./components/TacticalMap";
import Toast from "./components/Toast";

const MODES: [Mode, string][] = [
  ["play", "Estratégias"],
  ["round", "Registrar round"],
  ["stats", "Estatísticas"],
];

export default function App() {
  const [toast, setToast] = useState({ message: "", visible: false });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const notify = (message: string) => {
    setToast({ message, visible: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2400);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const [{ persisted, ui }, dispatch] = useBombCallState(() => notify("O navegador não deixou salvar. Os dados valem até fechar a aba."));
  const [theme, toggleTheme] = useTheme();
  const [scope, setScope] = useState<Scope>("current");
  const [zoomed, setZoomed] = useState(false);

  const map = MAPS[persisted.map];
  const history = persisted.history[persisted.map] ?? [];
  const matches = persisted.matches[persisted.map] ?? [];
  const tactics = getTactics(map, ui.side, ui.site, ui.filter);
  const open = openTactic(tactics, ui.selected);
  // Só vale a estratégia que o jogador escolheu: a primeira da lista abre sozinha e não conta.
  const used = ui.usedTactic ?? ui.selected ?? "";
  const stats = useMemo(() => computeStats(scope === "all" ? [...matches.flatMap((m) => m.rounds), ...history] : history), [scope, matches, history]);
  const insight = useMemo(() => computeInsight(map, history, ui.side), [map, history, ui.side]);

  const mark = (id: string) => {
    // O reducer ignora a marcação acima do teto; aqui só explicamos o motivo ao jogador.
    const counts = ui.markTarget === "enemy" ? ui.curEnemy : ui.curAlly;
    if (totalMarks(counts) >= MAX_PER_TEAM) notify(`Os ${MAX_PER_TEAM} jogadores desse time já foram marcados.`);
    dispatch({ type: "mark", id });
  };

  return (
    <div className="app">
      <header className="top">
        <h1>BombCall</h1>
        <nav className="modes" aria-label="Modo">
          {MODES.map(([mode, text]) => (
            <button key={mode} type="button" aria-pressed={mode === ui.mode} onClick={() => dispatch({ type: "setMode", mode })}>
              {text}
            </button>
          ))}
        </nav>
        <button type="button" className="link theme" onClick={toggleTheme}>
          {theme === "dark" ? "Tema claro" : "Tema escuro"}
        </button>
      </header>

      <MapRail current={persisted.map} onSelect={(m) => {
        if (m !== persisted.map && totalMarks(ui.curEnemy) + totalMarks(ui.curAlly)) notify(`Marcações não salvas de ${map.name} descartadas.`);
        dispatch({ type: "selectMap", map: m });
      }} />

      <main className="stage">
        <div className="stage-title">
          <h2>{map.name}</h2>
          <p>{map.desc}</p>
        </div>
        <button type="button" className="button zoom" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
          {zoomed ? "Ver inteiro" : "Ampliar"}
        </button>
        <div className={zoomed ? "viewport zoomed" : "viewport"} tabIndex={zoomed ? 0 : undefined} style={{ "--ratio": map.geometry.viewBox[2] / map.geometry.viewBox[3] } as React.CSSProperties}>
          <TacticalMap
            map={map}
            mode={ui.mode}
            side={ui.side}
            tactic={open}
            enemy={ui.mode === "stats" ? stats.enemy : ui.curEnemy}
            ally={ui.mode === "stats" ? stats.ally : ui.curAlly}
            markTarget={ui.markTarget}
            onMark={mark}
          />
        </div>
      </main>

      <aside className="panel" aria-label={MODES.find(([m]) => m === ui.mode)![1]}>
        {ui.mode === "play" && (
          <PlaybookPanel
            map={map}
            ui={ui}
            tactics={tactics}
            open={open}
            insight={insight}
            onSide={(side) => dispatch({ type: "setSide", side })}
            onSite={(site) => dispatch({ type: "setSite", site })}
            onFilter={(filter) => dispatch({ type: "setFilter", filter })}
            onSelect={(name) => dispatch({ type: "selectTactic", name })}
            onUse={() => {
              dispatch({ type: "setUsedTactic", name: open!.name });
              dispatch({ type: "setMode", mode: "round" });
            }}
          />
        )}
        {ui.mode === "round" && (
          <RoundPanel
            map={map}
            ui={ui}
            used={used}
            history={history}
            onSide={(side) => dispatch({ type: "setSide", side })}
            onUsed={(name) => dispatch({ type: "setUsedTactic", name })}
            onTarget={(target) => dispatch({ type: "setMarkTarget", target })}
            onUnmark={(target, id) => dispatch({ type: "unmark", target, id })}
            onSave={(won) => {
              dispatch({ type: "saveRound", won, tactic: used });
              notify(`Round ${history.length + 1} salvo como ${won ? "vitória" : "derrota"}.`);
            }}
            onUndo={() => {
              dispatch({ type: "undoRound" });
              notify(`Round ${history.length} removido.`);
            }}
          />
        )}
        {ui.mode === "stats" && (
          <StatsPanel
            map={map}
            stats={stats}
            scope={scope}
            matches={matches}
            roundsNow={history.length}
            onScope={setScope}
            onEnd={() => {
              dispatch({ type: "endMatch", date: new Date().toISOString() });
              setScope("all"); // mostra o resultado já somado às outras partidas
              notify("Partida encerrada e guardada.");
            }}
            onWipe={() => {
              dispatch({ type: "wipeMap" });
              notify(`Dados de ${map.name} apagados.`);
            }}
            onRecord={() => dispatch({ type: "setMode", mode: "round" })}
          />
        )}
        <p className="note">Seus dados ficam só neste navegador. Projeto de fã, sem vínculo com a Valve.</p>
      </aside>
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
