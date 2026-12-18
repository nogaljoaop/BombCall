// US3: o mapa e o histórico sobrevivem a recarregar; localStorage indisponível não quebra o app.
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App";
import { STORAGE_KEY } from "../../src/lib/storage";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("persistência (US3)", () => {
  it("salvar round e remontar o app mantém mapa e histórico", async () => {
    const user = userEvent.setup();
    const first = render(<App />);
    await user.click(screen.getByRole("button", { name: /^Inferno/ }));
    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    await user.click(document.querySelector("[data-callout]")!);
    await user.click(screen.getByRole("button", { name: "Salvar Round" }));
    first.unmount(); // simula recarregar a página

    render(<App />);
    // A tela inicial destaca o último mapa e oferece continuar nele.
    await user.click(screen.getByRole("button", { name: "ENTRAR EM INFERNO" }));
    expect(screen.getByText("1 rds")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).map).toBe("Inferno");
  });

  it("zerar o histórico também é gravado", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /^Mirage/ }));
    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    await user.click(screen.getByRole("button", { name: "Salvar Round" }));
    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    await user.click(screen.getByRole("button", { name: "Nova Partida (Zerar Histórico)" }));
    await user.click(screen.getByRole("button", { name: "Toque novamente para zerar partida" }));
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).history.Mirage).toEqual([]);
  });

  it("localStorage indisponível não quebra o app", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cota cheia");
    });
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /^Mirage/ }));
    await user.click(screen.getByRole("button", { name: "Fim do Round" }));
    await user.click(screen.getByRole("button", { name: "Salvar Round" }));
    expect(screen.getByText("1 rds")).toBeInTheDocument();
  });
});

describe("tela inicial (T036)", () => {
  it("mostra o mapa em destaque, 'Continuar último' e os créditos", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ map: "Nuke", history: {} }));
    render(<App />);
    expect(screen.getByText("Mapa em destaque:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continuar último →" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ENTRAR EM NUKE" })).toBeInTheDocument();
    expect(screen.getByText(/Referência de callouts/)).toBeInTheDocument();
  });

  it("o slideshow avança o mapa em destaque a cada 4,2 s", () => {
    vi.useFakeTimers();
    try {
      render(<App />);
      const label = () => document.getElementById("slide-map-name")!.textContent;
      expect(label()).toBe("Mirage");
      act(() => void vi.advanceTimersByTime(4200));
      expect(label()).toBe("Inferno");
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("gravação (revisão da fase 5)", () => {
  it("abrir o app sem mudar nada não sobrescreve um valor salvo rejeitado na leitura", () => {
    localStorage.setItem(STORAGE_KEY, "{corrompido");
    render(<App />);
    expect(localStorage.getItem(STORAGE_KEY)).toBe("{corrompido");
  });

  it("o mapa em destaque continua de onde parou ao voltar do playbook", async () => {
    const user = userEvent.setup();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      render(<App />);
      act(() => void vi.advanceTimersByTime(4200));
      await user.click(screen.getByRole("button", { name: /^Mirage/ }));
      await user.click(screen.getByRole("button", { name: /Início/ }));
      expect(document.getElementById("slide-map-name")!.textContent).toBe("Inferno");
    } finally {
      vi.useRealTimers();
    }
  });
});
