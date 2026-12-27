// Estado da aplicação (useReducer): parte persistida (mapa, rounds, partidas) + interface.
import { useEffect, useReducer, useRef } from "react";
import type { Filter, MapName, MarkTarget, Mode, PersistedState, Side, Site, UiState } from "../data/types";
import { markCallout } from "../lib/round";
import { STORAGE_KEY, defaultState, loadState, saveState } from "../lib/storage";

export interface AppState {
  persisted: PersistedState;
  ui: UiState;
}

export type Action =
  | { type: "selectMap"; map: MapName }
  | { type: "setMode"; mode: Mode }
  | { type: "setSide"; side: Side }
  | { type: "setSite"; site: Site }
  | { type: "setFilter"; filter: Filter }
  | { type: "selectTactic"; name: string }
  | { type: "setMarkTarget"; target: MarkTarget }
  | { type: "mark"; id: string }
  | { type: "unmark"; target: MarkTarget; id: string }
  | { type: "setUsedTactic"; name: string }
  /** `tactic` já resolvida pela tela ("" = nenhuma). */
  | { type: "saveRound"; won: boolean; tactic: string }
  | { type: "undoRound" }
  | { type: "endMatch"; date: string }
  | { type: "wipeMap" }
  /** Dados gravados por outra aba. */
  | { type: "sync"; persisted: PersistedState };

export const initialUi = (): UiState => ({
  mode: "play",
  side: "TR",
  site: "A",
  filter: "Todas",
  selected: null,
  markTarget: "enemy",
  curEnemy: {},
  curAlly: {},
  usedTactic: null,
});

export const initialState = (): AppState => ({ persisted: defaultState(), ui: initialUi() });

const COUNTS = { enemy: "curEnemy", ally: "curAlly" } as const;

export function reducer(state: AppState, action: Action): AppState {
  const { persisted, ui } = state;
  const { map } = persisted;
  const rounds = persisted.history[map] ?? [];
  const withRounds = (next: PersistedState["history"][MapName]): PersistedState => ({ ...persisted, history: { ...persisted.history, [map]: next } });
  const cleared = { curEnemy: {}, curAlly: {}, usedTactic: null };

  switch (action.type) {
    case "selectMap":
      if (action.map === map) return state;
      return { persisted: { ...persisted, map: action.map }, ui: { ...ui, ...cleared, selected: null, filter: "Todas" } };
    case "setMode":
      return { ...state, ui: { ...ui, mode: action.mode } };
    case "setSide":
      return { ...state, ui: { ...ui, side: action.side, selected: null, filter: "Todas", usedTactic: null } };
    case "setSite":
      return { ...state, ui: { ...ui, site: action.site, selected: null } };
    case "setFilter":
      return { ...state, ui: { ...ui, filter: action.filter, selected: null } };
    case "selectTactic":
      return { ...state, ui: { ...ui, selected: action.name, usedTactic: null } };
    case "setMarkTarget":
      return { ...state, ui: { ...ui, markTarget: action.target } };
    case "mark": {
      if (ui.mode !== "round") return state;
      const key = COUNTS[ui.markTarget];
      return { ...state, ui: { ...ui, [key]: markCallout(ui[key], action.id, 1) } };
    }
    case "unmark": {
      const key = COUNTS[action.target];
      return { ...state, ui: { ...ui, [key]: markCallout(ui[key], action.id, -1) } };
    }
    case "setUsedTactic":
      return { ...state, ui: { ...ui, usedTactic: action.name } };
    case "saveRound": {
      const round = { e: ui.curEnemy, d: ui.curAlly, side: ui.side, won: action.won, ...(action.tactic ? { tactic: action.tactic } : {}) };
      // "" = nenhuma: a estratégia do próximo round precisa ser escolhida de novo, para não contaminar as estatísticas.
      return { persisted: withRounds([...rounds, round]), ui: { ...ui, ...cleared, usedTactic: "" } };
    }
    case "undoRound":
      return rounds.length ? { persisted: withRounds(rounds.slice(0, -1)), ui } : state;
    case "endMatch": {
      if (!rounds.length) return state;
      const matches = { ...persisted.matches, [map]: [...(persisted.matches[map] ?? []), { date: action.date, rounds }] };
      return { persisted: { ...withRounds([]), matches }, ui };
    }
    case "wipeMap":
      return { persisted: { ...withRounds([]), matches: { ...persisted.matches, [map]: [] } }, ui: { ...ui, ...cleared } };
    case "sync":
      return { persisted: action.persisted, ui };
  }
}

const loadInitialState = (): AppState => ({ persisted: loadState(), ui: initialUi() });

/** `onSaveError` avisa quando o navegador recusa a gravação. */
export function useBombCallState(onSaveError: () => void) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);
  const { persisted } = state;
  const saved = useRef(persisted);
  const latest = useRef(persisted);
  latest.current = persisted;
  const report = useRef(onSaveError);
  report.current = onSaveError;
  // Não grava na montagem: um valor salvo que foi rejeitado na leitura continua lá até o jogador mudar algo.
  useEffect(() => {
    if (persisted === saved.current) return;
    saved.current = persisted;
    if (!saveState(persisted)) report.current();
  }, [persisted]);
  // Outra aba gravou: adota os rounds dela, mantendo o mapa aberto aqui, para uma aba não apagar os da outra.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const next = { ...loadState(), map: latest.current.map };
      saved.current = next; // já está gravado
      dispatch({ type: "sync", persisted: next });
    };
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, []);
  return [state, dispatch] as const;
}
