// Compatibilidade com o app legado: valor gravado por ele é lido sem perda e respeita o contrato JSON.
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { loadState, saveState, STORAGE_KEY } from "../../src/lib/storage";

const schema = JSON.parse(readFileSync("../specs/001-migrate-vite-react/contracts/local-storage.schema.json", "utf8"));

/** Validador mínimo para o schema do contrato (objeto, enum de mapas, contagens inteiras >= 0). */
function violations(v: any): string[] {
  const errs: string[] = [];
  if (typeof v !== "object" || v === null) return ["raiz não é objeto"];
  if (!schema.properties.map.enum.includes(v.map)) errs.push("map inválido");
  if (typeof v.history !== "object" || v.history === null) return [...errs, "history ausente"];
  for (const rounds of Object.values<any>(v.history)) {
    if (!Array.isArray(rounds)) errs.push("rounds não é array");
    else
      for (const r of rounds) {
        for (const k of Object.keys(r)) if (k !== "e" && k !== "d") errs.push(`campo extra ${k}`);
        for (const c of [r.e, r.d].filter(Boolean))
          for (const n of Object.values<any>(c)) if (!Number.isInteger(n) || n < 0) errs.push("contagem inválida");
      }
  }
  return errs;
}

// Formato exato que o legado grava: JSON.stringify({ map, history }).
const legacy = { map: "Dust II", history: { "Dust II": [{ e: { meio: 2 }, d: { ct: 1 } }, { e: {}, d: { b: 3 } }], Mirage: [] } };

beforeEach(() => localStorage.clear());

describe("compatibilidade com o legado", () => {
  it("lê um valor gravado pelo legado sem perda", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(legacy));
    expect(loadState()).toEqual(legacy);
  });

  it("o valor do legado e o que o app novo grava respeitam o contrato", () => {
    expect(violations(legacy)).toEqual([]);
    saveState(legacy as never);
    expect(violations(JSON.parse(localStorage.getItem(STORAGE_KEY)!))).toEqual([]);
  });

  it("o validador reprova dados fora do contrato", () => {
    expect(violations({ map: "Vertigo", history: {} })).not.toEqual([]);
    expect(violations({ map: "Mirage", history: { Mirage: [{ e: { a: -1 } }] } })).not.toEqual([]);
  });
});
