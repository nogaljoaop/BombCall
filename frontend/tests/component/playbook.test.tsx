// US1: fluxo do playbook por mapa (escolher mapa, abas, filtros, estratégia, passo a passo).
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../../src/App";
import { MAPS } from "../../src/data";
import { getFilteredTactics } from "../../src/lib/tactics";

beforeEach(() => localStorage.clear());

/** Casa o botão da estratégia pelo nome, escapando caracteres especiais de regex. */
const tacticName = (name: string) => new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

/** Abre o app e entra no playbook escolhendo um mapa na grade da tela inicial. */
async function openMap(name: string) {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: new RegExp(`^${name}`) }));
  return user;
}

describe("playbook (US1)", () => {
  it("escolher um mapa na grade abre o playbook na aba Bomb A", async () => {
    await openMap("Inferno");
    expect(screen.getByRole("button", { name: "Bomb A" })).toHaveAttribute("aria-pressed", "true");
    // Primeira estratégia de Inferno A aparece selecionada, com o passo a passo.
    const first = MAPS.Inferno.tactics.A[0];
    expect(screen.getByRole("button", { name: tacticName(first.name) })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(first.steps[0])).toBeInTheDocument();
  });

  it("Bomb B + filtro mostra só as estratégias do tipo e seleciona a primeira", async () => {
    const user = await openMap("Mirage");
    await user.click(screen.getByRole("button", { name: "Bomb B" }));
    const type = MAPS.Mirage.tactics.B[1].type;
    await user.click(screen.getByRole("button", { name: type, pressed: false }));

    const expected = getFilteredTactics(MAPS.Mirage, "B", type);
    const all = MAPS.Mirage.tactics.B;
    for (const t of all) {
      const shown = screen.queryByText(t.name);
      if (expected.includes(t)) expect(shown).toBeInTheDocument();
      else expect(shown).not.toBeInTheDocument();
    }
    expect(screen.getByText(expected[0].steps[0])).toBeInTheDocument();
  });

  it("escolher outra estratégia atualiza o passo a passo", async () => {
    const user = await openMap("Mirage");
    const second = MAPS.Mirage.tactics.A[1];
    await user.click(screen.getByRole("button", { name: tacticName(second.name) }));
    expect(screen.getByText(second.steps[0])).toBeInTheDocument();
    expect(screen.getByText(`${second.utils.length} utilitária(s) chave`)).toBeInTheDocument();
  });

  it("trocar de mapa reinicia filtro e seleção", async () => {
    const user = await openMap("Mirage");
    await user.click(screen.getByRole("button", { name: "Execute" }));
    // Seleciona a 2ª estratégia (se houver) para que o reset da seleção seja observável.
    const buttons = screen.getAllByRole("button").filter((b) => b.className.includes("w-full text-left"));
    if (buttons.length > 1) await user.click(buttons[1]);
    await user.click(screen.getByRole("button", { name: "Inferno" }));
    expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute("aria-pressed", "true");
    const first = MAPS.Inferno.tactics.A[0];
    expect(screen.getByRole("button", { name: tacticName(first.name) })).toHaveAttribute("aria-pressed", "true");
  });

  it("o botão Início volta à tela inicial", async () => {
    const user = await openMap("Nuke");
    await user.click(screen.getByRole("button", { name: /Início/ }));
    expect(screen.getByRole("button", { name: /ENTRAR EM NUKE/ })).toBeInTheDocument();
  });

  it("desenha as rotas da estratégia selecionada no mapa", async () => {
    await openMap("Mirage");
    const svg = document.querySelector("svg.map-svg")!;
    const routes = MAPS.Mirage.tactics.A[0].routes.length;
    expect(svg.querySelectorAll("polyline")).toHaveLength(routes);
  });
});
