// Integridade dos dados (data-model.md): ids existentes, coordenadas válidas, valores permitidos.
import { describe, expect, it } from "vitest";
import { MAPS, MAP_NAMES } from "../../src/data";

const TYPES = ["Default", "Execute", "Split", "Fake", "Contact"];
const ZONES = ["t", "a", "b", "m"];
const UTILS = ["S", "M", "F"];

describe.each(MAP_NAMES)("integridade de %s", (name) => {
  const map = MAPS[name];
  const ids = new Set(map.callouts.map((c) => c[0]));
  const tactics = [...map.tactics.A, ...map.tactics.B];

  it("ids de callout são únicos", () => {
    expect(ids.size).toBe(map.callouts.length);
  });

  it("x e y ficam entre 0 e 100 e a zona é válida", () => {
    for (const [id, , x, y, zone] of map.callouts) {
      expect(x, `${id}.x`).toBeGreaterThanOrEqual(0);
      expect(x, `${id}.x`).toBeLessThanOrEqual(100);
      expect(y, `${id}.y`).toBeGreaterThanOrEqual(0);
      expect(y, `${id}.y`).toBeLessThanOrEqual(100);
      expect(ZONES, `${id}.zona`).toContain(zone);
    }
  });

  it("rotas e utilitários só citam callouts do mesmo mapa", () => {
    for (const t of tactics) {
      for (const r of t.routes) for (const id of r.p) expect(ids.has(id), `${t.name}: rota ${id}`).toBe(true);
      for (const u of t.utils) {
        expect(ids.has(u.c), `${t.name}: util ${u.c}`).toBe(true);
        expect(UTILS).toContain(u.t);
      }
    }
  });

  it("tipo de estratégia é válido", () => {
    for (const t of tactics) expect(TYPES, t.name).toContain(t.type);
  });
});
