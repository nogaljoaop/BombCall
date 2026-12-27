// Uso único (T040 e T048): gera as capturas de referência a partir do HTML legado.
// O legado carrega Tailwind e a fonte por CDN, então este script PRECISA de internet.
// Saída: tests/e2e/baseline/<Mapa>-<aba>.png (mapa tático) e ui-<estado>.png (interface inteira) (versionadas; o teste visual não usa rede).
// Rodar: node scripts/capture-legacy-baseline.mjs
import { firefox } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { UI_STATES, UI_VIEWPORT, freezeTimers } from "../tests/e2e/ui-states.ts";

const LEGACY = resolve(import.meta.dirname, "../../BombCall CS2 - Pro Edition.html");
const OUT = resolve(import.meta.dirname, "../tests/e2e/baseline");
const MAPS = ["Mirage", "Inferno", "Dust II", "Nuke", "Ancient", "Anubis", "Cache"];
const TABS = [["A", "Bomb A"], ["B", "Bomb B"], ["E", "Fim do Round"]];

const browser = await firefox.launch();
const page = await browser.newPage({ viewport: { width: 420, height: 900 } });
await page.goto(pathToFileURL(LEGACY).href, { waitUntil: "networkidle" });
// Garante que a fonte web carregou antes de qualquer captura.
await page.evaluate(() => document.fonts.ready);

for (const map of MAPS) {
  // Entra no mapa pelo card da home (legado) ou pelo seletor, se já estiver dentro do app.
  if (await page.locator("#home-screen").isVisible()) {
    await page.locator("#home-map-grid button", { hasText: map }).first().click();
  } else {
    await page.locator("#map-nav button", { hasText: map }).first().click();
  }
  for (const [key, label] of TABS) {
    await page.locator("#tab-nav button", { hasText: label }).click();
    await page.locator("#tactical-map").screenshot({
      path: `${OUT}/${map.replace(/\s/g, "")}-${key}.png`,
      animations: "disabled",
    });
  }
}
// Interface inteira (T048): contexto novo, sem histórico, com o slideshow parado.
const ui = await browser.newPage({ viewport: UI_VIEWPORT });
await freezeTimers(ui);
await ui.goto(pathToFileURL(LEGACY).href, { waitUntil: "networkidle" });
await ui.evaluate(() => document.fonts.ready);
for (const [name, step] of UI_STATES) {
  await step(ui);
  await ui.mouse.move(0, 0); // sem hover na captura
  await ui.screenshot({ path: `${OUT}/ui-${name}.png`, fullPage: true, animations: "disabled" });
}
await browser.close();
console.log("Capturas geradas em", OUT);
