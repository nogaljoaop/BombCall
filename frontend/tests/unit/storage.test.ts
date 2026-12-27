// Persistência: dados antigos continuam legíveis, lixo é descartado e falhas não quebram o app.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BACKUP_KEY, STORAGE_KEY, defaultState, loadState, saveState } from "../../src/lib/storage";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());
const store = (v: unknown) => localStorage.setItem(STORAGE_KEY, typeof v === "string" ? v : JSON.stringify(v));

describe("loadState", () => {
  it.each([["ausente", null], ["corrompido", "{x"], ["que não é objeto", "3"]])("%s volta ao padrão", (_n, v) => {
    if (v) store(v);
    expect(loadState()).toEqual(defaultState());
    expect(localStorage.getItem(BACKUP_KEY)).toBe(v); // o ilegível fica guardado
  });

  it("mapa inválido não apaga o histórico", () => {
    const history = { Mirage: [{ e: { meio: 1 }, d: {} }] };
    store({ map: "Train", history });
    expect(loadState()).toEqual({ map: "Mirage", history, matches: {} });
  });

  it("lê o histórico gravado pela versão antiga sem perda", () => {
    const history = { "Dust II": [{ e: { meio: 2 }, d: { ct: 1 } }, { e: {}, d: { bombb: 3 } }], Mirage: [] };
    store({ map: "Dust II", history });
    expect(loadState()).toEqual({ map: "Dust II", history, matches: {} });
  });

  it("descarta rounds e campos inválidos e mantém o resto", () => {
    const ok = { e: { bombb: 2 }, d: {}, side: "CT", won: true, tactic: "X" };
    const bad = [null, 7, [], { e: null }, { e: { a: -1 } }, { d: { a: "1" } }, { e: { a: 1.5 } }];
    store({ map: "Mirage", history: { Mirage: [...bad, ok, { e: {}, d: {}, side: "XX", won: 1, tactic: 3 }], Nuke: "x", Vertigo: [] }, matches: { Mirage: [null, { date: 1 }, { date: "2026", rounds: [ok, null] }] } });
    expect(loadState()).toEqual({ map: "Mirage", history: { Mirage: [ok, { e: {}, d: {} }] }, matches: { Mirage: [{ date: "2026", rounds: [ok] }] } });
  });

  it("storage bloqueado volta ao padrão", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    expect(loadState()).toEqual(defaultState());
  });
});

describe("saveState", () => {
  it("grava e relê; avisa quando o navegador recusa", () => {
    const s = { map: "Cache" as const, history: { Cache: [{ e: { a: 1 }, d: {} }] }, matches: {} };
    expect(saveState(s)).toBe(true);
    expect(loadState()).toEqual(s);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cheio");
    });
    expect(saveState(s)).toBe(false);
  });
});
