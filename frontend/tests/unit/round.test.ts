// round.ts: marcar (com teto por callout), salvar, desfazer e zerar.
import { describe, expect, it } from "vitest";
import { MAX_PER_CALLOUT, markCallout } from "../../src/lib/round";
import { initialState, reducer } from "../../src/state/useBombCallState";

describe("markCallout", () => {
  it("soma 1 por toque e respeita o teto por callout (paridade com o legado)", () => {
    let c = {};
    for (let i = 0; i < MAX_PER_CALLOUT + 3; i++) c = markCallout(c, "meio", "add");
    expect(c).toEqual({ meio: MAX_PER_CALLOUT });
    expect(MAX_PER_CALLOUT).toBe(5);
  });

  it("subtrai sem passar de 0 e remove a chave ao zerar", () => {
    expect(markCallout({ meio: 2 }, "meio", "del")).toEqual({ meio: 1 });
    expect(markCallout({ meio: 1 }, "meio", "del")).toEqual({});
    expect(markCallout({}, "meio", "del")).toEqual({});
  });

  it("não altera o objeto original", () => {
    const c = { meio: 1 };
    markCallout(c, "meio", "add");
    expect(c).toEqual({ meio: 1 });
  });
});

describe("reducer da aba Fim do Round", () => {
  const withTab = () => reducer(initialState(), { type: "setTab", tab: "E" });

  it("marcar usa o alvo (inimigo/aliado) e a ação atuais", () => {
    let s = reducer(withTab(), { type: "mark", id: "meio" });
    s = reducer(s, { type: "setMarkTarget", target: "ally" });
    s = reducer(s, { type: "mark", id: "ct" });
    expect(s.ui.curEnemy).toEqual({ meio: 1 });
    expect(s.ui.curAlly).toEqual({ ct: 1 });
    s = reducer(s, { type: "setMarkAction", action: "del" });
    s = reducer(s, { type: "mark", id: "ct" });
    expect(s.ui.curAlly).toEqual({});
  });

  it("marcar fora da aba Fim do Round não altera nada", () => {
    const s = initialState();
    expect(reducer(s, { type: "mark", id: "meio" })).toBe(s);
  });

  it("salvar empilha, limpa marcações e volta para a aba A", () => {
    let s = reducer(withTab(), { type: "mark", id: "meio" });
    s = reducer(s, { type: "saveRound" });
    expect(s.persisted.history.Mirage).toEqual([{ e: { meio: 1 }, d: {} }]);
    expect(s.ui).toMatchObject({ curEnemy: {}, curAlly: {}, tab: "A", selectedTactic: 0 });
  });

  it("desfazer remove o último round", () => {
    let s = reducer(withTab(), { type: "mark", id: "meio" });
    s = reducer(s, { type: "saveRound" });
    s = reducer(s, { type: "undoRound" });
    expect(s.persisted.history.Mirage).toEqual([]);
    expect(reducer(s, { type: "undoRound" }).persisted.history.Mirage).toEqual([]);
  });

  it("zerar exige dois toques e outra ação desarma", () => {
    let s = reducer(withTab(), { type: "mark", id: "meio" });
    s = reducer(s, { type: "saveRound" });
    s = reducer(s, { type: "resetHistory" });
    expect(s.ui.armedReset).toBe(true);
    expect(s.persisted.history.Mirage).toHaveLength(1);
    expect(reducer(s, { type: "undoRound" }).ui.armedReset).toBe(false);
    s = reducer(s, { type: "resetHistory" });
    expect(s.persisted.history.Mirage).toEqual([]);
    expect(s.ui.armedReset).toBe(false);
  });
});
