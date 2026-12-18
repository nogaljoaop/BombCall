// Estado da aplicação: estado persistido (map, history) + estado de interface, via useReducer.
// Persistência em localStorage é ligada na tarefa T035; por ora só em memória.
import { useReducer } from "react";
import type { PersistedState, UiState } from "../data/types";
import { defaultState } from "../lib/storage";

export interface AppState {
  persisted: PersistedState;
  ui: UiState;
}

export type Action =
  | { type: "goto"; screen: UiState["screen"] };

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

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "goto":
      return { ...state, ui: { ...state.ui, screen: action.screen } };
    default:
      return state;
  }
}

export function useBombCallState() {
  return useReducer(reducer, undefined, initialState);
}
