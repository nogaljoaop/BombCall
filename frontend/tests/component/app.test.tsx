// Fluxos de tela: playbook, registro do round, estatísticas e persistência.
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App";
import { MAPS } from "../../src/data";
import { getTactics } from "../../src/lib/tactics";
import { STORAGE_KEY } from "../../src/lib/storage";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

function open() {
  const user = userEvent.setup();
  const view = render(<App />);
  return { user, view, click: (name: string | RegExp) => user.click(screen.getByRole("button", { name })) };
}
const mapNav = () => within(screen.getByRole("navigation", { name: "Mapas" }));
const callout = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}: `) });

describe("playbook", () => {
  it("abre direto no mapa, com a primeira estratégia e as rotas dela", () => {
    open();
    const first = getTactics(MAPS.Mirage, "TR", "A")[0];
    expect(screen.getByText(first.steps[0])).toBeInTheDocument();
    expect(document.querySelectorAll("[data-route]")).toHaveLength(first.routes.length);
    expect(document.querySelectorAll("[data-util]")).toHaveLength(first.utils.length);
  });

  it("lado, bomb e tipo filtram a lista", async () => {
    const { click } = open();
    await click("CT");
    await click("Bomb B");
    await click("Retake");
    const expected = getTactics(MAPS.Mirage, "CT", "B", "Retake");
    for (const t of MAPS.Mirage.tactics) {
      const shown = screen.queryByText(t.name);
      if (expected.includes(t)) expect(shown).toBeInTheDocument();
      else expect(shown).not.toBeInTheDocument();
    }
  });

  it("trocar de mapa volta para a primeira estratégia dele", async () => {
    const { user, click } = open();
    await click(/^Split A pelo Conector/);
    await user.click(mapNav().getByRole("button", { name: "Cache" }));
    expect(screen.getByRole("heading", { name: "Cache" })).toBeInTheDocument();
    expect(screen.getByText(getTactics(MAPS.Cache, "TR", "A")[0].steps[0])).toBeInTheDocument();
  });

  it("informa que é projeto de fã, em todos os modos", async () => {
    const { click } = open();
    for (const mode of ["Registrar round", "Estatísticas", "Estratégias"]) {
      await click(mode);
      expect(screen.getByText(/sem vínculo com a Valve/)).toBeInTheDocument();
    }
  });

  it("não tem marca d'água nem créditos do rascunho", () => {
    open();
    expect(document.body.textContent).not.toMatch(/gemini|criado por|pro edition/i);
  });
});

describe("registro e estatísticas", () => {
  it("usa a estratégia aberta, marca mortes, salva e mostra nas estatísticas depois de recarregar", async () => {
    const { user, view, click } = open();
    await click(/^Split A pelo Conector/);
    await click("Registrar round com esta estratégia");
    expect(screen.getByRole("combobox")).toHaveValue("Split A pelo Conector (Meio-A)");
    await user.click(callout("Jungle"));
    await click(/^Aliados mortos/);
    callout("Rampa A").focus();
    await user.keyboard("{Enter}");
    expect(callout("Jungle")).toHaveAccessibleName("Jungle: 1 inimigo(s), 0 aliado(s)");
    await click("Salvar vitória");
    view.unmount();

    render(<App />);
    await user.click(screen.getByRole("button", { name: "Estatísticas" }));
    const panel = within(screen.getByRole("complementary"));
    expect(panel.getByText("Split A pelo Conector (Meio-A)")).toBeInTheDocument();
    expect(panel.getByText("Jungle")).toBeInTheDocument();
    expect(panel.getByText("Rampa A")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).history.Mirage).toHaveLength(1);
  });

  it("não deixa marcar o sexto morto e avisa", async () => {
    const { user, click } = open();
    await click("Registrar round");
    for (let i = 0; i < 5; i++) await user.click(callout("Meio"));
    await user.click(callout("Jungle"));
    expect(callout("Jungle")).toHaveAccessibleName("Jungle: 0 inimigo(s), 0 aliado(s)");
    expect(screen.getByText("Os 5 jogadores desse time já foram marcados.")).toBeInTheDocument();
    await click("Tirar uma morte de Meio");
    await user.click(callout("Jungle"));
    expect(callout("Jungle")).toHaveAccessibleName("Jungle: 1 inimigo(s), 0 aliado(s)");
  });

  it("encerrar a partida guarda os rounds em 'Todas as partidas'", async () => {
    const { click } = open();
    await click("Registrar round");
    await click("Salvar derrota");
    await click("Estatísticas");
    await click("Encerrar partida");
    await click("Encerrar");
    expect(screen.getByRole("button", { name: "Todas as partidas" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByText("0 de 1")).toHaveLength(1); // só por lado: ninguém escolheu estratégia
    expect(screen.getByText(/em 1 partida$/)).toBeInTheDocument();
    await click("Partida atual");
    expect(screen.getByText("Nenhum round nesta partida ainda.")).toBeInTheDocument();
  });
});

describe("estratégia do round", () => {
  it("a que abre sozinha não conta; a tocada conta; depois de salvar volta a nenhuma", async () => {
    const { click } = open();
    await click("Registrar round");
    expect(screen.getByRole("combobox")).toHaveValue("");
    await click("Estratégias");
    await click(/^Split A pelo Conector/);
    await click("Registrar round");
    expect(screen.getByRole("combobox")).toHaveValue("Split A pelo Conector (Meio-A)");
    await click("Salvar vitória");
    expect(screen.getByRole("combobox")).toHaveValue("");
  });
});

describe("cuidado com os dados", () => {
  it("duplo clique em apagar não apaga; confirmar apaga", async () => {
    const { user, click } = open();
    await click("Registrar round");
    await click("Salvar vitória");
    await click("Estatísticas");
    const rounds = () => JSON.parse(localStorage.getItem(STORAGE_KEY)!).history.Mirage.length;
    await click("Apagar dados de Mirage");
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveFocus(); // quem está no lugar do botão clicado
    await user.keyboard("{Enter}");
    expect(rounds()).toBe(1);
    await click("Apagar dados de Mirage");
    await click("Apagar tudo");
    expect(rounds()).toBe(0);
  });

  it("round gravado em outra aba não é apagado por esta", async () => {
    const { user } = open();
    const other = JSON.stringify({ map: "Nuke", history: { Mirage: [{ e: {}, d: {}, won: true }] }, matches: {} });
    localStorage.setItem(STORAGE_KEY, other);
    act(() => void fireEvent(window, new StorageEvent("storage", { key: STORAGE_KEY, newValue: other })));
    expect(screen.getByRole("heading", { name: "Mirage" })).toBeInTheDocument();
    await user.click(mapNav().getByRole("button", { name: "Cache" }));
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toMatchObject({ map: "Cache", history: { Mirage: [{ won: true }] } });
  });

  it("tirar a última morte leva o foco para o time; trocar de mapa avisa que descartou", async () => {
    const { user, click } = open();
    await click("Registrar round");
    await user.click(callout("Meio"));
    await click("Tirar uma morte de Meio");
    expect(screen.getByRole("button", { name: /^Inimigos mortos/ })).toHaveFocus();
    await user.click(callout("Meio"));
    await user.click(mapNav().getByRole("button", { name: "Nuke" }));
    expect(screen.getByText("Marcações não salvas de Mirage descartadas.")).toBeInTheDocument();
  });
});

describe("persistência", () => {
  it("abrir sem mudar nada não sobrescreve um valor ilegível", () => {
    localStorage.setItem(STORAGE_KEY, "{corrompido");
    open();
    expect(localStorage.getItem(STORAGE_KEY)).toBe("{corrompido");
  });

  it("avisa quando o navegador não deixa salvar, e o app continua", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cota cheia");
    });
    const { click } = open();
    await click("Registrar round");
    await click("Salvar vitória");
    expect(screen.getByText(/O navegador não deixou salvar/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Round 2" })).toBeInTheDocument();
  });

  it("o tema escolhido vale na próxima abertura", async () => {
    const { view, click } = open();
    const before = document.documentElement.dataset.theme;
    await click(/^Tema/);
    const chosen = document.documentElement.dataset.theme;
    expect(chosen).not.toBe(before);
    view.unmount();
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe(chosen);
  });
});
