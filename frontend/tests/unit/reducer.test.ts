// Reducer: trocar de mapa reinicia filtro, seleção, marcações e reset armado.
import { describe, expect, it } from "vitest";
import { initialState, reducer } from "../../src/state/useBombCallState";

describe("reducer", () => {
  it("selectMap zera filtro, seleção, marcações e armedReset", () => {
    const base = initialState();
    const dirty = {
      ...base,
      ui: { ...base.ui, filter: "Execute" as const, selectedTactic: 2, curEnemy: { meio: 2 }, curAlly: { ct: 1 }, armedReset: true },
    };
    const next = reducer(dirty, { type: "selectMap", map: "Inferno" });
    expect(next.persisted.map).toBe("Inferno");
    expect(next.ui).toMatchObject({ filter: "Todas", selectedTactic: 0, curEnemy: {}, curAlly: {}, armedReset: false });
  });

  it("setTab e setFilter voltam a seleção para 0", () => {
    const s = reducer(initialState(), { type: "selectTactic", index: 3 });
    expect(reducer(s, { type: "setTab", tab: "B" }).ui.selectedTactic).toBe(0);
    expect(reducer(s, { type: "setFilter", filter: "Split" }).ui.selectedTactic).toBe(0);
  });
});
