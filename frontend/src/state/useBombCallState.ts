// Estado da aplicação: estado persistido (map, history) + estado de interface, via useReducer.
// Persistência em localStorage é ligada na tarefa T035; por ora só em memória.
import { useReducer } from "react";
import { MAPS } from "../data";
import type { Filter, MapName, MarkAction, MarkTarget, PersistedState, Tab, UiState } from "../data/types";
import { markCallout } from "../lib/round";
import { defaultState } from "../lib/storage";

export interface AppState {
  persisted: PersistedState;
  ui: UiState;
}

export type Action =
  | { type: "goHome" }
  /** Entra no playbook; com `map`, também troca de mapa (como o legado). */
  | { type: "openApp"; map?: MapName }
  | { type: "selectMap"; map: MapName }
  | { type: "setTab"; tab: Tab }
  | { type: "setFilter"; filter: Filter }
  | { type: "selectTactic"; index: number }
  | { type: "setMarkTarget"; target: MarkTarget }
  | { type: "setMarkAction"; action: MarkAction }
  /** Marca um callout (só vale na aba Fim do Round). */
  | { type: "mark"; id: string }
  | { type: "saveRound" }
  | { type: "undoRound" }
  /** Primeiro toque arma o reset; o segundo apaga o histórico do mapa. */
  | { type: "resetHistory" };

/** Estado inicial de interface (mesmos valores do legado). */
export const initialUi = (): UiState => ({
  screen: "home",
  tab: "A",
  filter: "Todas",
  selectedTactic: 0,
  markTarget: "enemy",
  markAction: "add",
  curEnemy: {},
  curAlly: {},
  armedReset: false,
  slideIdx: 0,
});

export const initialState = (): AppState => ({ persisted: defaultState(), ui: initialUi() });

/** Troca de mapa: reinicia filtro, estratégia e marcações (data-model.md, "Trocar mapa"). */
function withMap(state: AppState, map: MapName): AppState {
  return {
    persisted: { ...state.persisted, map },
    ui: { ...state.ui, selectedTactic: 0, filter: "Todas", curEnemy: {}, curAlly: {}, armedReset: false },
  };
}

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "goHome":
      return { ...state, ui: { ...state.ui, screen: "home" } };
    case "openApp": {
      const next = action.map && Object.hasOwn(MAPS, action.map) ? withMap(state, action.map) : state;
      return { ...next, ui: { ...next.ui, screen: "app" } };
    }
    case "selectMap":
      return withMap(state, action.map);
    case "setTab":
      return { ...state, ui: { ...state.ui, tab: action.tab, selectedTactic: 0, armedReset: false } };
    case "setFilter":
      return { ...state, ui: { ...state.ui, filter: action.filter, selectedTactic: 0 } };
    case "selectTactic":
      return { ...state, ui: { ...state.ui, selectedTactic: action.index } };
    case "setMarkTarget":
      return { ...state, ui: { ...state.ui, markTarget: action.target } };
    case "setMarkAction":
      return { ...state, ui: { ...state.ui, markAction: action.action } };
    case "mark": {
      if (state.ui.tab !== "E") return state;
      const key = state.ui.markTarget === "enemy" ? "curEnemy" : "curAlly";
      return { ...state, ui: { ...state.ui, [key]: markCallout(state.ui[key], action.id, state.ui.markAction) } };
    }
    case "saveRound": {
      const { map } = state.persisted;
      const rounds = [...(state.persisted.history[map] ?? []), { e: { ...state.ui.curEnemy }, d: { ...state.ui.curAlly } }];
      return {
        persisted: { ...state.persisted, history: { ...state.persisted.history, [map]: rounds } },
        ui: { ...state.ui, curEnemy: {}, curAlly: {}, tab: "A", selectedTactic: 0, armedReset: false },
      };
    }
    case "undoRound": {
      const { map } = state.persisted;
      const rounds = (state.persisted.history[map] ?? []).slice(0, -1);
      return {
        persisted: { ...state.persisted, history: { ...state.persisted.history, [map]: rounds } },
        ui: { ...state.ui, armedReset: false },
      };
    }
    case "resetHistory": {
      if (!state.ui.armedReset) return { ...state, ui: { ...state.ui, armedReset: true } };
      const { map } = state.persisted;
      return {
        persisted: { ...state.persisted, history: { ...state.persisted.history, [map]: [] } },
        ui: { ...state.ui, curEnemy: {}, curAlly: {}, armedReset: false },
      };
    }
    default:
      return state;
  }
}

export function useBombCallState() {
  return useReducer(reducer, undefined, initialState);
}
