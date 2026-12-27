// Operações puras sobre as marcações do round em andamento.
import type { Counts } from "../data/types";

/** Jogadores por time: teto de marcações de cada time no round, somando todos os callouts. */
export const MAX_PER_TEAM = 5;

/** Total de marcações de um time no round. */
export const totalMarks = (counts: Counts): number => Object.values(counts).reduce((a, n) => a + n, 0);

/** Soma (delta 1) ou tira (delta -1) uma marcação, sem passar de MAX_PER_TEAM. Não altera o objeto recebido. */
export function markCallout(counts: Counts, id: string, delta: 1 | -1): Counts {
  if (delta === 1 && totalMarks(counts) >= MAX_PER_TEAM) return counts;
  const { [id]: current = 0, ...rest } = counts;
  const next = Math.max(0, current + delta);
  return next === 0 ? rest : { ...rest, [id]: next };
}
