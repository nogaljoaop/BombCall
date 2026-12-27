// T040: compara o mapa tático (cada mapa x aba) com as capturas do HTML legado em baseline/.
// As capturas foram geradas por scripts/capture-legacy-baseline.mjs (legado + internet).
import { test, expect } from "@playwright/test";
import { UI_STATES, UI_VIEWPORT, freezeTimers } from "./ui-states";

const MAPS = ["Mirage", "Inferno", "Dust II", "Nuke", "Ancient", "Anubis", "Cache"];
const TABS: [string, string][] = [["A", "Bomb A"], ["B", "Bomb B"], ["E", "Fim do Round"]];

test.use({ viewport: { width: 420, height: 900 } });

for (const map of MAPS) {
  test(`visual igual ao legado: ${map}`, async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.getByRole("button", { name: new RegExp(`^${map}`) }).first().click();
    for (const [key, label] of TABS) {
      await page.getByRole("button", { name: label, exact: true }).click();
      await expect(page.locator("svg.map-svg").first()).toHaveScreenshot(`${map.replace(/\s/g, "")}-${key}.png`, {
        animations: "disabled",
        maxDiffPixelRatio: 0.002, // calibrada pela diferença real (ver README): bem abaixo da diferença entre abas
      });
    }
  });
}

// T048: interface fora do SVG (tela inicial, cabeçalho, listas, painéis e toast) contra o legado.
test.describe("interface", () => {
  test.use({ viewport: UI_VIEWPORT });

  test("visual igual ao legado: telas e painéis", async ({ page }) => {
    await freezeTimers(page);
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const [name, step] of UI_STATES) {
      await step(page);
      await page.mouse.move(0, 0); // sem hover na captura
      await expect.soft(page).toHaveScreenshot(`ui-${name}.png`, {
        fullPage: true,
        animations: "disabled",
        maxDiffPixels: 0, // mesmo motor e mesma fonte: a diferença real para o legado é zero
        threshold: 0, // nem variação leve de cor passa
      });
    }
  });
});
