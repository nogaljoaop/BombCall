// Estado da aplicação: estado persistido (map, history) + estado de interface, via useReducer.
// Persistência em localStorage é ligada na tarefa T035; por ora só em memória.
import { useReducer } from "react";
import { MAPS } from "../data";
import type { Filter, MapName, PersistedState, Tab, UiState } from "../data/types";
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
  | { type: "selectTactic"; index: number };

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
    default:
      return state;
  }
}

export function useBombCallState() {
  return useReducer(reducer, undefined, initialState);
}
