// T039: troca de mapa e de aba abaixo de 100 ms (SC-005), medida dentro da página.
import { test, expect, type Page } from "@playwright/test";

/**
 * Clica no botão marcado com data-perf e mede até o 2º frame pintado (o que o usuário percebe).
 * Também confere que o clique realmente trocou a seleção (aria-pressed), para a medição valer.
 */
async function medirTroca(page: Page, nome: string | RegExp, exact = false): Promise<number> {
  const botao = page.getByRole("button", { name: nome, exact });
  await expect(botao).toHaveAttribute("aria-pressed", "false"); // precisa ser uma troca de verdade
  await botao.evaluate((el) => el.setAttribute("data-perf", "alvo"));
  const ms = await page.evaluate(async () => {
    const el = document.querySelector<HTMLElement>('[data-perf="alvo"]')!;
    const t0 = performance.now();
    el.click();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return performance.now() - t0;
  });
  await expect(botao).toHaveAttribute("aria-pressed", "true");
  await botao.evaluate((el) => el.removeAttribute("data-perf"));
  return ms;
}

test("troca de mapa e de aba em menos de 100 ms", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Mirage/ }).first().click(); // abre o app em Mirage

  expect(await medirTroca(page, "Bomb B", true)).toBeLessThan(100);
  expect(await medirTroca(page, "Fim do Round", true)).toBeLessThan(100);
  expect(await medirTroca(page, /^Inferno$/)).toBeLessThan(100);
  expect(await medirTroca(page, /^Dust II$/)).toBeLessThan(100);
});
