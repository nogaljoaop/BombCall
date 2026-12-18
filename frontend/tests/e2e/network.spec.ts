// T037: nenhuma requisição pode sair do servidor local (SC-003), online ou offline.
import { test, expect, type Page } from "@playwright/test";

const ORIGIN = "http://localhost:4173";

/** Percorre os fluxos principais: mapas, abas, filtros, estratégia, marcação, salvar e recarregar. */
async function percorrerFluxos(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: /^Inferno/ }).click();
  await page.getByRole("button", { name: "Bomb B", exact: true }).click();
  await page.getByRole("button", { name: "Bomb A", exact: true }).click();
  await page.getByRole("button", { name: "Default", exact: true }).click(); // filtro
  await page.locator("[class~=\"space-y-1.5\"] > button").first().click(); // abre uma estratégia
  await page.getByRole("button", { name: "Fim do Round", exact: true }).click();
  await page.locator("[data-callout]").first().click();
  await page.getByRole("button", { name: "Salvar Round" }).click();
  await page.reload();
  await page.getByRole("button", { name: /Continuar último/ }).click();
  await page.getByRole("button", { name: "Início" }).click();
}

for (const offline of [false, true]) {
  test(`sem requisições externas (${offline ? "offline" : "online"})`, async ({ page, context }) => {
    const externas: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      // data:/blob: não saem da máquina; o resto precisa ser do servidor local.
      if (!url.startsWith(ORIGIN) && !url.startsWith("data:") && !url.startsWith("blob:")) externas.push(url);
    });
    // Corta a rede depois de carregar. O Playwright mantém localhost acessível, então este caso prova
    // que nada sai para fora, não que o app funciona sem servidor.
    if (offline) {
      await page.goto("/");
      await context.setOffline(true);
    }
    await percorrerFluxos(page);
    expect(externas).toEqual([]);
  });
}
