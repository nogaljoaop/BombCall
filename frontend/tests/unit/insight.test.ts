// computeInsight: leitura dos últimos 3 rounds, com os mesmos textos do legado.
import { describe, expect, it } from "vitest";
import { MAPS } from "../../src/data";
import { computeInsight } from "../../src/lib/insight";
import type { RoundRecord } from "../../src/data/types";

const mirage = MAPS.Mirage;
/** Primeiro callout de cada zona, para montar rounds sem depender de ids fixos. */
const idOf = (zone: string) => mirage.callouts.find((c) => c[4] === zone)![0];
const A = idOf("a");
const B = idOf("b");
const nameOf = (id: string) => mirage.callouts.find((c) => c[0] === id)![1];

describe("computeInsight", () => {
  it("sem histórico mostra 'Sem dados ainda'", () => {
    const r = computeInsight(mirage, []);
    expect(r.title).toBe("Sem dados ainda");
    expect(r.text).toContain("Fim do Round");
  });

  it("site A mais fraco quando há menos inimigos vistos em A", () => {
    const h: RoundRecord[] = [{ e: { [A]: 1, [B]: 3 }, d: {} }];
    expect(computeInsight(mirage, h)).toEqual({
      title: "Leitura dos últimos 1 round(s)",
      text: "Mais fraco no Bomb A (vistos A: 1 vs B: 3).",
    });
  });

  it("site B mais fraco quando há menos inimigos vistos em B", () => {
    const h: RoundRecord[] = [{ e: { [A]: 4, [B]: 2 }, d: {} }];
    expect(computeInsight(mirage, h).text).toBe("Mais fraco no Bomb B (vistos A: 4 vs B: 2).");
  });

  it("empate indica defesa equilibrada", () => {
    const h: RoundRecord[] = [{ e: { [A]: 2, [B]: 2 }, d: {} }];
    expect(computeInsight(mirage, h).text).toBe("Defesa CT equilibrada entre A e B.");
  });

  it("aponta o ponto crítico de mortes de aliados", () => {
    const h: RoundRecord[] = [{ e: {}, d: { [A]: 2 } }, { e: {}, d: { [A]: 1, [B]: 1 } }];
    expect(computeInsight(mirage, h).text).toBe(
      `Defesa CT equilibrada entre A e B. Ponto crítico: 3 morte(s) de aliado em ${nameOf(A)} — evite entrada seca.`,
    );
  });

  it("usa só os últimos 3 rounds", () => {
    const old: RoundRecord = { e: { [A]: 9 }, d: {} };
    const recent: RoundRecord = { e: { [B]: 1 }, d: {} };
    const r = computeInsight(mirage, [old, recent, recent, recent]);
    expect(r.title).toBe("Leitura dos últimos 3 round(s)");
    expect(r.text).toBe("Mais fraco no Bomb A (vistos A: 0 vs B: 3).");
  });
});
