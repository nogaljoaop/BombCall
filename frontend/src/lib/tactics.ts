// Seleção de estratégias exibidas: aba (A/B) + filtro por tipo, como no legado.
import type { Filter, MapData, Tab, Tactic } from "../data/types";

/** Estratégias da aba atual (A ou B; a aba E usa as de A, como o legado) filtradas por tipo. */
export function getFilteredTactics(map: MapData, tab: Tab, filter: Filter): Tactic[] {
  const list = map.tactics[tab === "B" ? "B" : "A"];
  return filter === "Todas" ? list : list.filter((t) => t.type === filter);
}
