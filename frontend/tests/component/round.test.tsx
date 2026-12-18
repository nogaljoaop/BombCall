// US2: fluxo do Fim do Round (marcar, salvar, desfazer, zerar) e acessibilidade dos callouts.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../../src/App";
import { MAPS } from "../../src/data";

beforeEach(() => localStorage.clear());

const mirage = MAPS.Mirage;
const [id, name] = mirage.callouts.find((c) => c[4] === "a")!;
const marker = () => screen.getByRole("button", { name: new RegExp(`^${name}`) });

async function openEndOfRound() {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: /^Mirage/ }));
  await user.click(screen.getByRole("button", { name: "Fim do Round" }));
  return user;
}

describe("Fim do Round (US2)", () => {
  it("tocar em callout fora da aba Fim do Round não marca nada", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /^Mirage/ }));
    const el = document.querySelector(`[data-callout="${id}"]`)!;
    expect(el).not.toHaveAttribute("role");
    await user.click(el);
    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    expect(marker()).toHaveAccessibleName(`${name}: 0 inimigo(s), 0 aliado(s) morto(s)`);
  });

  it("marcar, salvar, desfazer e zerar atualizam contadores e leitura", async () => {
    const user = await openEndOfRound();
    expect(screen.getByText("Sem dados ainda")).toBeInTheDocument();

    await user.click(marker());
    await user.click(marker());
    expect(marker()).toHaveAccessibleName(`${name}: 2 inimigo(s), 0 aliado(s) morto(s)`);

    await user.click(screen.getByRole("button", { name: "Salvar Round" }));
    expect(screen.getByText("Round salvo na leitura!")).toBeInTheDocument();
    expect(screen.getByText("1 rds")).toBeInTheDocument();
    expect(screen.getByText("Leitura dos últimos 1 round(s)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    await user.click(screen.getByRole("button", { name: "Apagar Último" }));
    expect(screen.getByText("0 rds")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Salvar Round" }));
    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    await user.click(screen.getByRole("button", { name: "Nova Partida (Zerar Histórico)" }));
    await user.click(screen.getByRole("button", { name: "Toque novamente para zerar partida" }));
    expect(screen.getByText("0 rds")).toBeInTheDocument();
    expect(screen.getByText("Histórico do mapa zerado.")).toBeInTheDocument();
  });

  it("o teto por callout é 5 mesmo com mais toques", async () => {
    const user = await openEndOfRound();
    for (let i = 0; i < 7; i++) await user.click(marker());
    expect(marker()).toHaveAccessibleName(`${name}: 5 inimigo(s), 0 aliado(s) morto(s)`);
  });

  it("marca um callout só com o teclado e usa alvo aliado", async () => {
    const user = await openEndOfRound();
    await user.click(screen.getByRole("button", { name: /Amigo Morto/ }));
    marker().focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(marker()).toHaveAccessibleName(`${name}: 0 inimigo(s), 2 aliado(s) morto(s)`);
    expect(within(marker()).queryByText("2")).not.toBeNull();
  });
});
