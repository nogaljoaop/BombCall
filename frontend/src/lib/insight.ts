// Leitura do jogo (IGL): resume os últimos 3 rounds salvos. Regras e textos idênticos ao legado.
import type { MapData, RoundRecord } from "../data/types";

export interface Insight {
  title: string;
  text: string;
}

/** Calcula a leitura a partir do histórico do mapa (usa só os 3 últimos rounds). */
export function computeInsight(map: MapData, history: RoundRecord[]): Insight {
  if (!history.length) {
    return {
      title: "Sem dados ainda",
      text: "Marque inimigos e mortes de aliados em 'Fim do Round' para o IGL sugerir a próxima call.",
    };
  }

  const last3 = history.slice(-3);
  const byId = new Map(map.callouts.map((c) => [c[0], c]));
  let enemyA = 0;
  let enemyB = 0;
  const allyDeaths: Record<string, number> = {};

  for (const r of last3) {
    for (const [id, n] of Object.entries(r.e ?? {})) {
      const zone = byId.get(id)?.[4];
      if (zone === "a") enemyA += n;
      if (zone === "b") enemyB += n;
    }
    for (const [id, n] of Object.entries(r.d ?? {})) {
      allyDeaths[id] = (allyDeaths[id] ?? 0) + n;
    }
  }

  // Callout com mais mortes de aliados (o primeiro vence em caso de empate, como no legado).
  let topName: string | null = null;
  let topCount = 0;
  for (const [id, n] of Object.entries(allyDeaths)) {
    if (n > topCount) {
      topCount = n;
      topName = byId.get(id)?.[1] ?? id;
    }
  }

  const siteTip =
    enemyA === enemyB
      ? "Defesa CT equilibrada entre A e B."
      : enemyA < enemyB
        ? `Mais fraco no Bomb A (vistos A: ${enemyA} vs B: ${enemyB}).`
        : `Mais fraco no Bomb B (vistos A: ${enemyA} vs B: ${enemyB}).`;
  const deathTip = topName ? ` Ponto crítico: ${topCount} morte(s) de aliado em ${topName} — evite entrada seca.` : "";

  return { title: `Leitura dos últimos ${last3.length} round(s)`, text: siteTip + deathTip };
}
