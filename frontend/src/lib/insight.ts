// Leitura rápida: resume os últimos 3 rounds jogados no lado atual.
import type { MapData, RoundRecord, Side } from "../data/types";

/** Rounds de versões antigas não têm lado; o app antigo só tinha estratégias de TR. */
export const sideOf = (r: RoundRecord): Side => r.side ?? "TR";

/** Devolve as frases da leitura, ou null se ainda não há marcações para ler. */
export function computeInsight(map: MapData, history: RoundRecord[], side: Side): string | null {
  const last = history.filter((r) => sideOf(r) === side).slice(-3);
  const byId = new Map(map.callouts.map((c) => [c.id, c]));
  const seen = { a: 0, b: 0 };
  const deaths = new Map<string, number>();
  for (const r of last) {
    for (const [id, n] of Object.entries(r.e)) {
      const zone = byId.get(id)?.zone;
      if (zone === "a" || zone === "b") seen[zone] += n;
    }
    for (const [id, n] of Object.entries(r.d)) deaths.set(id, (deaths.get(id) ?? 0) + n);
  }
  const parts: string[] = [];
  if (seen.a !== seen.b) {
    const [less, more, lo, hi] = seen.a < seen.b ? ["A", "B", seen.a, seen.b] : ["B", "A", seen.b, seen.a];
    parts.push(
      side === "TR"
        ? `Menos defensores no Bomb ${less}: ${lo} encontrados lá, contra ${hi} no ${more}.`
        : `O ataque insiste no Bomb ${more}: ${hi} inimigos lá, contra ${lo} no ${less}.`,
    );
  }
  const [worst] = [...deaths].sort((a, b) => b[1] - a[1]);
  if (worst && worst[1] > 1) parts.push(`${worst[1]} aliados morreram em ${byId.get(worst[0])?.name ?? worst[0]}: entrem ali com flash e troca.`);
  if (!parts.length) return null;
  return `${parts.join(" ")} (${last.length === 1 ? "último round" : `últimos ${last.length} rounds`} de ${side})`;
}
