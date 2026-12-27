// Estatísticas de um conjunto de rounds: placar, aproveitamento por lado e estratégia, locais de morte.
import type { Counts, RoundRecord, Side } from "../data/types";
import { sideOf } from "./insight";

export interface Tally {
  name: string;
  played: number;
  won: number;
  /** Rounds com resultado registrado (os antigos não têm). */
  decided: number;
}

export interface Stats {
  total: Tally;
  sides: Record<Side, Tally>;
  /** Da mais usada para a menos usada. */
  tactics: Tally[];
  enemy: Counts;
  ally: Counts;
}

const tally = (name: string): Tally => ({ name, played: 0, won: 0, decided: 0 });

function add(t: Tally, r: RoundRecord) {
  t.played++;
  if (r.won !== undefined) t.decided++;
  if (r.won) t.won++;
}

export function computeStats(rounds: RoundRecord[]): Stats {
  const stats: Stats = { total: tally("Total"), sides: { TR: tally("TR"), CT: tally("CT") }, tactics: [], enemy: {}, ally: {} };
  const byTactic = new Map<string, Tally>();
  for (const r of rounds) {
    add(stats.total, r);
    add(stats.sides[sideOf(r)], r);
    if (r.tactic) {
      if (!byTactic.has(r.tactic)) byTactic.set(r.tactic, tally(r.tactic));
      add(byTactic.get(r.tactic)!, r);
    }
    for (const [id, n] of Object.entries(r.e)) stats.enemy[id] = (stats.enemy[id] ?? 0) + n;
    for (const [id, n] of Object.entries(r.d)) stats.ally[id] = (stats.ally[id] ?? 0) + n;
  }
  stats.tactics = [...byTactic.values()].sort((a, b) => b.played - a.played || b.won - a.won);
  return stats;
}

/** Aproveitamento em %, ou null sem rounds decididos. */
export const winRate = (t: Tally): number | null => (t.decided ? Math.round((t.won / t.decided) * 100) : null);
