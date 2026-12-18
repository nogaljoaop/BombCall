// Operações puras sobre as marcações do round em andamento.
import type { Counts, MarkAction } from "../data/types";

/** Máximo de marcações por callout num round (paridade com o legado: Math.min(5, ...)). */
export const MAX_PER_CALLOUT = 5;

/**
 * Soma ou subtrai 1 na contagem de um callout, sem passar de MAX_PER_CALLOUT nem ficar abaixo de 0.
 * Contagem 0 remove a chave. Devolve um objeto novo.
 */
export function markCallout(counts: Counts, id: string, action: MarkAction): Counts {
  const current = counts[id] ?? 0;
  const next = action === "add" ? Math.min(MAX_PER_CALLOUT, current + 1) : Math.max(0, current - 1);
  const { [id]: _removed, ...rest } = counts;
  return next === 0 ? rest : { ...rest, [id]: next };
}
