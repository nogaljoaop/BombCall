// Seleção das estratégias exibidas: lado + bomb + tipo.
import type { Filter, MapData, Side, Site, Tactic } from "../data/types";

/** Tipos de cada lado, na ordem dos filtros. */
export const TYPES: Record<Side, Filter[]> = {
  TR: ["Todas", "Default", "Execute", "Split", "Fake", "Contact"],
  CT: ["Todas", "Setup", "Agressão", "Retake"],
};

export function getTactics(map: MapData, side: Side, site: Site, filter: Filter = "Todas"): Tactic[] {
  return map.tactics.filter((t) => t.side === side && t.site === site && (filter === "Todas" || t.type === filter));
}

/** Estratégia aberta: a escolhida, ou a primeira da lista. */
export const openTactic = (list: Tactic[], selected: string | null): Tactic | undefined => list.find((t) => t.name === selected) ?? list[0];
