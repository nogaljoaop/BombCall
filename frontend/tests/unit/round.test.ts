// Marcações do round e reducer: teto por time, salvar, desfazer, encerrar partida e apagar.
import { describe, expect, it } from "vitest";
import { MAX_PER_TEAM, markCallout } from "../../src/lib/round";
import { initialState, reducer, type Action, type AppState } from "../../src/state/useBombCallState";

const run = (s: AppState, ...actions: Action[]) => actions.reduce(reducer, s);
const inRound = () => run(initialState(), { type: "setMode", mode: "round" });
const save: Action = { type: "saveRound", won: true, tactic: "X" };

describe("markCallout", () => {
  it("para em 5 somando todos os callouts, e tirar uma libera vaga", () => {
    let c = {};
    for (let i = 0; i < MAX_PER_TEAM + 3; i++) c = markCallout(c, "meio", 1);
    expect(c).toEqual({ meio: 5 });
    const full = { meio: 3, ct: 2 };
    expect(markCallout(full, "tr", 1)).toEqual(full);
    expect(markCallout(markCallout(full, "ct", -1), "tr", 1)).toEqual({ meio: 3, ct: 1, tr: 1 });
  });

  it("não passa de zero, remove a chave zerada e não altera o original", () => {
    const c = { meio: 1 };
    expect(markCallout(c, "meio", -1)).toEqual({});
    expect(markCallout({}, "meio", -1)).toEqual({});
    expect(c).toEqual({ meio: 1 });
  });
});

describe("reducer", () => {
  it("o teto é separado por time e só vale no modo round", () => {
    let s = inRound();
    for (let i = 0; i < 7; i++) s = run(s, { type: "mark", id: "meio" });
    s = run(s, { type: "setMarkTarget", target: "ally" }, { type: "mark", id: "ct" });
    expect([s.ui.curEnemy, s.ui.curAlly]).toEqual([{ meio: 5 }, { ct: 1 }]);
    expect(run(initialState(), { type: "mark", id: "meio" }).ui.curEnemy).toEqual({});
  });

  it("salvar guarda lado, estratégia, resultado e mortes, e limpa as marcações", () => {
    const s = run(inRound(), { type: "setSide", side: "CT" }, { type: "mark", id: "meio" }, { type: "saveRound", won: false, tactic: "Triângulo do A" });
    expect(s.persisted.history.Mirage).toEqual([{ e: { meio: 1 }, d: {}, side: "CT", won: false, tactic: "Triângulo do A" }]);
    expect(s.ui).toMatchObject({ mode: "round", curEnemy: {}, curAlly: {}, usedTactic: "" });
  });

  it("escolher outra estratégia no playbook substitui a que estava marcada para o round", () => {
    const s = run(inRound(), { type: "setUsedTactic", name: "X" }, { type: "selectTactic", name: "Y" });
    expect(s.ui).toMatchObject({ usedTactic: null, selected: "Y" });
  });

  it("sem estratégia, o round não grava o campo", () => {
    expect(run(inRound(), { type: "saveRound", won: true, tactic: "" }).persisted.history.Mirage![0]).not.toHaveProperty("tactic");
  });

  it("desfazer remove só o último", () => {
    const s = run(inRound(), save, { ...save, tactic: "Y" }, { type: "undoRound" });
    expect(s.persisted.history.Mirage!.map((r) => r.tactic)).toEqual(["X"]);
  });

  it("encerrar arquiva a partida, começa outra e mantém as marcações em andamento", () => {
    const end: Action = { type: "endMatch", date: "2026-12-27T00:00:00.000Z" };
    const s = run(inRound(), save, { type: "mark", id: "meio" }, end);
    expect(s.ui.curEnemy).toEqual({ meio: 1 });
    expect(s.persisted.history.Mirage).toEqual([]);
    expect(s.persisted.matches.Mirage).toEqual([{ date: end.date, rounds: [expect.objectContaining({ tactic: "X" })] }]);
    expect(run(initialState(), end).persisted.matches).toEqual({}); // partida vazia não é arquivada
  });

  it("apagar só afeta o mapa atual", () => {
    const s = run(inRound(), save, { type: "selectMap", map: "Nuke" }, save, { type: "wipeMap" });
    expect(s.persisted.history.Nuke).toEqual([]);
    expect(s.persisted.history.Mirage).toHaveLength(1);
  });

  it("trocar de mapa limpa marcações e escolhas; escolher o mesmo mapa não", () => {
    const s = run(inRound(), { type: "mark", id: "meio" }, { type: "selectTactic", name: "X" });
    expect(run(s, { type: "selectMap", map: "Mirage" })).toBe(s);
    expect(run(s, { type: "selectMap", map: "Inferno" }).ui).toMatchObject({ curEnemy: {}, selected: null, filter: "Todas" });
  });
});
