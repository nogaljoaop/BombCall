// E2E no Firefox: fluxo completo, uso offline, desempenho, celular e aparência dos 7 mapas.
import { expect, test, type Page } from "@playwright/test";

const MAPS = ["Mirage", "Inferno", "Dust II", "Nuke", "Ancient", "Anubis", "Cache"];
const button = (page: Page, name: string | RegExp) => page.getByRole("button", { name, exact: typeof name === "string" });
const pickMap = (page: Page, name: string) => page.getByRole("navigation", { name: "Mapas" }).getByRole("button", { name }).click();

/** Marca, salva e encerra uma partida na Cache. */
async function playMatch(page: Page) {
  await pickMap(page, "Cache");
  await button(page, /^Rush Squeaky/).click();
  await button(page, "Registrar round com esta estratégia").click();
  await page.locator('[data-callout="squeaky"]').click();
  await button(page, "Salvar vitória").click();
  await button(page, "Estatísticas").click();
  await button(page, "Encerrar partida").click();
  await button(page, "Encerrar").click();
}

for (const offline of [false, true])
  test(`fluxo completo sem requisições externas (${offline ? "offline" : "online"})`, async ({ page, context, baseURL }) => {
    const external: string[] = [];
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (!r.url().startsWith(baseURL!) && !/^(data|blob):/.test(r.url())) external.push(r.url());
    });
    await page.goto("/");
    if (offline) await context.setOffline(true); // localhost segue acessível: prova que nada sai da máquina
    await playMatch(page);
    await page.reload();
    await expect(page.getByRole("heading", { name: "Cache" })).toBeVisible();
    await button(page, "Estatísticas").click();
    await button(page, "Todas as partidas").click();
    await expect(page.getByRole("complementary").getByText("Rush Squeaky + Main")).toBeVisible();
    expect(external).toEqual([]);
    expect(errors).toEqual([]);
  });

test("troca de mapa e de modo em menos de 100 ms", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const target of [page.getByRole("navigation", { name: "Mapas" }).getByRole("button", { name: "Nuke" }), button(page, "Registrar round"), button(page, "Estatísticas")]) {
    await expect(target).toHaveAttribute("aria-pressed", "false");
    // Do clique até o segundo quadro pintado, que é o que o jogador percebe.
    const ms = await target.evaluate(async (el: HTMLElement) => {
      const t0 = performance.now();
      el.click();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return performance.now() - t0;
    });
    await expect(target).toHaveAttribute("aria-pressed", "true");
    expect(ms).toBeLessThan(100);
  }
});

test("celular: sem rolagem lateral e callouts tocáveis em todos os mapas", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await button(page, "Registrar round").click();
  await button(page, "Salvar vitória").click(); // para as estatísticas terem conteúdo na Mirage
  for (const name of MAPS) {
    await pickMap(page, name);
    for (const mode of ["Estratégias", "Estatísticas", "Registrar round"]) {
      await page.getByRole("navigation", { name: "Modo" }).getByRole("button", { name: mode }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${name}, ${mode}`).toBeLessThanOrEqual(0);
      // Nenhum nome cortado na borda da tela.
      const cut = await page.evaluate(() => [...document.querySelectorAll(".label")].filter((l) => l.getBoundingClientRect().left < 0 || l.getBoundingClientRect().right > innerWidth).map((l) => l.textContent));
      expect(cut, `${name}, ${mode}`).toEqual([]);
    }
    // Cada ponto recebe o próprio toque: nenhum vizinho cobre o centro dele.
    const covered = await page.evaluate(() => {
      const out: string[] = [];
      for (const g of document.querySelectorAll("[data-callout]")) {
        g.scrollIntoView({ block: "center" });
        const r = g.querySelector(".dot")!.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("[data-callout]");
        if (hit !== g) out.push(g.getAttribute("data-callout")!);
      }
      return out;
    });
    expect(covered, name).toEqual([]);
  }
});

test("foco do teclado aparece mesmo em callout já marcado", async ({ page }) => {
  await page.goto("/");
  await button(page, "Registrar round").click();
  const jungle = page.locator('[data-callout="jungle"]');
  await jungle.click();
  await expect(jungle.locator(".focus-ring")).toBeHidden();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(jungle).toBeFocused();
  await expect(jungle.locator(".focus-ring")).toBeVisible();
});

for (const [name, theme] of [...MAPS.map((m) => [m, "dark"] as const), ["Dust II", "light"] as const])
  test(`aparência: ${name}, ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme: theme });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await pickMap(page, name);
    await expect(page).toHaveScreenshot(`${name.replace(" ", "")}${theme === "light" ? "-claro" : ""}.png`, { animations: "disabled", maxDiffPixelRatio: 0.0003 });
  });
