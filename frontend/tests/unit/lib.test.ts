// Funções de desenho: posição dos nomes e linhas das rotas.
import { describe, expect, it } from "vitest";
import { placeLabels } from "../../src/lib/labels";
import { joinSegments, roundedPath } from "../../src/lib/path";

describe("placeLabels", () => {
  const item = (id: string, x: number, y: number) => ({ id, name: "Conector", x, y, gap: 6 });
  it("usa a posição de baixo e muda de lado quando colide", () => {
    const [a, b] = placeLabels([item("a", 100, 100), item("b", 110, 101)], 12);
    expect(a.ty).toBeGreaterThan(100);
    expect(b.ty).toBeLessThan(101);
  });
  it("desvia dos ícones", () => {
    const [a] = placeLabels([item("a", 100, 100)], 12, [[60, 104, 140, 130]]);
    expect(a.ty).toBeLessThan(105);
  });
  it("não deixa o nome sair pela borda, mesmo que encoste em outro", () => {
    // Abaixo e acima ocupados: sobraria a direita, que passa da borda em x = 130.
    const [a] = placeLabels([item("a", 100, 100)], 12, [[60, 104, 140, 130], [60, 70, 140, 96]], 0, 130);
    expect(a.anchor).not.toBe("start");
  });
});

describe("rotas", () => {
  it("junta trechos contínuos e quebra na troca de andar", () => {
    const lines = joinSegments([[[[0, 0], [1, 1]]], [[[1, 1], [2, 2]], [[2, 400], [3, 401]]]]);
    expect(lines).toEqual([[[0, 0], [1, 1], [2, 2]], [[2, 400], [3, 401]]]);
  });
  it("arredonda os cantos e mantém as pontas", () => {
    expect(roundedPath([[0, 0], [100, 0], [100, 100]], 10)).toBe("M0,0L90.0,0.0Q100,0 100.0,10.0L100,100");
    expect(roundedPath([[0, 0]], 10)).toBe("");
  });
});
