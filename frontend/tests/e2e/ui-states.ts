// T048: roteiro dos estados de interface comparados com o legado. Usado pelo teste visual e pelo
// script de captura, para os dois percorrerem exatamente os mesmos passos (só textos visíveis).
import type { Page } from "@playwright/test";

/** Viewport das capturas de interface; altura folgada porque a tela inicial é `fixed`. */
export const UI_VIEWPORT = { width: 420, height: 1100 };

/**
 * Tira o relógio das capturas: o slideshow fica no primeiro mapa (sem setInterval) e o toast de 2 s
 * não some (mesmo atraso no legado e no app novo). Chamar antes de abrir a página.
 */
export const freezeTimers = (page: Page) =>
  page.addInitScript(() => {
    window.setInterval = (() => 0) as unknown as typeof window.setInterval;
    const original = window.setTimeout.bind(window);
    window.setTimeout = ((fn: TimerHandler, ms?: number, ...args: unknown[]) =>
      ms === 2000 ? 0 : original(fn, ms, ...args)) as typeof window.setTimeout;
  });

const click = (page: Page, name: string | RegExp) => page.getByRole("button", { name, exact: typeof name === "string" }).click();

/** Estados em ordem: cada um parte do anterior. O nome vira o arquivo baseline/ui-<nome>.png. */
export const UI_STATES: [name: string, step: (page: Page) => Promise<void>][] = [
  ["inicio", async () => {}],
  ["bomb-a", (page) => click(page, /^Mirage/)],
  ["bomb-b", (page) => click(page, "Bomb B")],
  ["fim-do-round", (page) => click(page, "Fim do Round")],
  [
    "round-salvo", // inclui o toast, o contador e a leitura com dados
    async (page) => {
      await page.locator('[data-callout="bombb"] circle').first().click({ force: true }); // o ponto central fica por cima
      await click(page, "Salvar Round");
    },
  ],
  [
    "zerar-armado",
    async (page) => {
      await click(page, "Fim do Round");
      await click(page, "Nova Partida (Zerar Histórico)");
    },
  ],
];
