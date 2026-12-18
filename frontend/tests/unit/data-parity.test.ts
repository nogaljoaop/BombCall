// Paridade de dados (SC-001): os módulos migrados devem ser idênticos ao MAPS do HTML legado.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { MAPS, MAP_NAMES } from "../../src/data";

/** Avalia o literal MAPS direto do HTML legado (mesmo método do script de extração). */
function loadLegacyMaps(): Record<string, any> {
  const html = readFileSync(resolve(__dirname, "../../../BombCall CS2 - Pro Edition.html"), "utf8");
  const start = html.indexOf("const MAPS = ");
  const end = html.indexOf("const MAP_NAMES");
  const literal = html.slice(html.indexOf("{", start), html.lastIndexOf("};", end) + 1);
  return vm.runInNewContext("(" + literal + ")");
}

describe("paridade de dados com o app legado", () => {
  const legacy = loadLegacyMaps();

  it("tem os mesmos mapas, na mesma ordem", () => {
    expect(MAP_NAMES).toEqual(Object.keys(legacy));
    expect(MAP_NAMES).toHaveLength(7);
  });

  it("soma 84 estratégias", () => {
    const total = MAP_NAMES.reduce((n, m) => n + MAPS[m].tactics.A.length + MAPS[m].tactics.B.length, 0);
    expect(total).toBe(84);
  });

  it.each(Object.keys(legacy))("%s é idêntico (callouts, passos, geometria)", (name) => {
    // toEqual compara tudo: accent, bgGrad, desc, geometry, callouts e tactics.
    expect(MAPS[name as keyof typeof MAPS]).toEqual(legacy[name]);
  });
});
