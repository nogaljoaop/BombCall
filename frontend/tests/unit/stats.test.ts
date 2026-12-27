// Estatísticas e leitura rápida.
import { describe, expect, it } from "vitest";
import { MAPS } from "../../src/data";
import type { RoundRecord } from "../../src/data/types";
import { computeInsight } from "../../src/lib/insight";
import { computeStats, winRate } from "../../src/lib/stats";

const r = (o: Partial<RoundRecord>): RoundRecord => ({ e: {}, d: {}, ...o });

describe("computeStats", () => {
  const s = computeStats([
    r({ side: "TR", won: true, tactic: "X", e: { bomba: 2 } }),
    r({ side: "TR", won: false, tactic: "X", d: { rampa: 3 } }),
    r({ side: "CT", won: true, tactic: "Y", e: { bomba: 1 } }),
    r({ d: { rampa: 1 } }), // round de versão antiga: sem lado nem resultado
  ]);

  it("separa por lado e conta o round antigo como TR sem resultado", () => {
    expect(s.total).toMatchObject({ played: 4, decided: 3, won: 2 });
    expect(s.sides.TR).toMatchObject({ played: 3, decided: 2, won: 1 });
    expect(winRate(s.sides.TR)).toBe(50);
    expect(winRate(computeStats([]).total)).toBeNull();
  });

  it("ordena estratégias pelo uso e soma as mortes por local", () => {
    expect(s.tactics.map((t) => [t.name, t.won, t.played])).toEqual([["X", 1, 2], ["Y", 1, 1]]);
    expect([s.enemy, s.ally]).toEqual([{ bomba: 3 }, { rampa: 4 }]);
  });
});

describe("computeInsight", () => {
  const map = MAPS.Mirage;
  it("fica em silêncio sem o que dizer", () => {
    expect(computeInsight(map, [], "TR")).toBeNull();
    expect(computeInsight(map, [r({ e: { bomba: 1, bombb: 1 } })], "TR")).toBeNull();
  });

  it("aponta o bomb com menos defensores e onde os aliados morrem", () => {
    const text = computeInsight(map, [r({ e: { bomba: 1, bombb: 3 }, d: { rampa: 2 } })], "TR")!;
    expect(text).toContain("Menos defensores no Bomb A: 1");
    expect(text).toContain("2 aliados morreram em Rampa A");
  });

  it("usa só os 3 últimos rounds do lado atual", () => {
    const old = r({ side: "CT", e: { bomba: 5 } });
    const now = r({ side: "CT", e: { bombb: 1 } });
    const text = computeInsight(map, [old, now, now, now, r({ side: "TR", e: { bomba: 5 } })], "CT")!;
    expect(text).toContain("O ataque insiste no Bomb B: 3 inimigos lá, contra 0 no A.");
  });
});
