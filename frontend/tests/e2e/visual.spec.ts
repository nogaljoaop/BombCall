// T040: compara o mapa tático (cada mapa x aba) com as capturas do HTML legado em baseline/.
// As capturas foram geradas por scripts/capture-legacy-baseline.mjs (legado + internet).
import { test, expect } from "@playwright/test";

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
