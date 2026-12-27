// Testes de storage.ts: valores inválidos, storage quebrado e formato do legado.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { STORAGE_KEY, defaultState, loadState, saveState } from "../../src/lib/storage";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("loadState", () => {
  it("chave ausente volta ao padrão", () => {
    expect(loadState()).toEqual({ map: "Mirage", history: {} });
  });

  it("JSON corrompido volta ao padrão", () => {
    localStorage.setItem(STORAGE_KEY, "{não é json");
    expect(loadState()).toEqual(defaultState());
  });

  it("mapa inexistente volta ao padrão", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ map: "Vertigo", history: { Vertigo: [] } }));
    expect(loadState()).toEqual(defaultState());
  });

  it("localStorage que lança erro volta ao padrão", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    expect(loadState()).toEqual(defaultState());
  });

  it("lê um valor no formato do legado sem perda", () => {
    const legacy = { map: "Inferno", history: { Inferno: [{ e: { meio: 2 }, d: { ct: 1 } }] } };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(legacy));
    expect(loadState()).toEqual(legacy);
  });

  it("history inválido vira objeto vazio mantendo o mapa", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ map: "Nuke", history: [1] }));
    expect(loadState()).toEqual({ map: "Nuke", history: {} });
  });
});

describe("saveState", () => {
  it("grava e relê o mesmo estado", () => {
    const s = { map: "Cache" as const, history: { Cache: [{ e: { a: 1 }, d: {} }] } };
    saveState(s);
    expect(loadState()).toEqual(s);
  });

  it("falha ao gravar é ignorada em silêncio", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cheio");
    });
    expect(() => saveState(defaultState())).not.toThrow();
  });
});

describe("storage: dados corrompidos e gravação (revisão da fase 5)", () => {
  it("descarta histórico de mapa que não seja lista e mantém o resto", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ map: "Mirage", history: { Mirage: "x", Nuke: [{ e: {}, d: {} }] } }));
    expect(loadState()).toEqual({ map: "Mirage", history: { Nuke: [{ e: {}, d: {} }] } });
  });
});

describe("storage: rounds inválidos (T047)", () => {
  it("descarta rounds fora do formato do contrato e mantém os válidos", () => {
    const valid = { e: { bombb: 2 }, d: {} };
    const invalid = [null, 7, "x", [], { e: null }, { e: [] }, { d: "abc" }, { e: { bombb: -1 } }, { d: { bombb: "1" } }, { e: { bombb: 1.5 } }];
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ map: "Mirage", history: { Mirage: [...invalid, valid] } }));
    expect(loadState().history.Mirage).toEqual([valid]);
  });
});
