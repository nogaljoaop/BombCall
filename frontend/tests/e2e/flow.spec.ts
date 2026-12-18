// T038: fluxo completo no Firefox, do mapa ao histórico salvo depois de recarregar.
import { test, expect } from "@playwright/test";

test("escolher mapa, trocar abas e filtros, marcar, salvar e recarregar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Dust II/ }).click();

  // Troca para Bomb B e volta para Bomb A (onde o Dust II tem estratégia Execute).
  const abaB = page.getByRole("button", { name: "Bomb B", exact: true });
  await abaB.click();
  await expect(abaB).toHaveAttribute("aria-pressed", "true");
  const abaA = page.getByRole("button", { name: "Bomb A", exact: true });
  await abaA.click();
  await expect(abaA).toHaveAttribute("aria-pressed", "true");

  // Filtro "Execute": ativo e a lista passa a ter só esse tipo.
  const todas = page.getByRole("button", { name: /^Todas/ });
  const execute = page.getByRole("button", { name: "Execute", exact: true });
  await expect(todas).toHaveAttribute("aria-pressed", "true");
  await execute.click();
  await expect(execute).toHaveAttribute("aria-pressed", "true");
  await expect(todas).toHaveAttribute("aria-pressed", "false");

  const estrategias = page.locator("[class~=\"space-y-1.5\"] > button");
  await expect(estrategias.first()).toBeVisible();
  await expect(estrategias.filter({ hasNotText: /execute/i })).toHaveCount(0);
  // Abre a estratégia (fica selecionada) e vai ao Fim do Round.
  await estrategias.first().click();
  await expect(estrategias.first()).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Fim do Round" }).click();
  const marcador = page.locator("[data-callout]").first();
  await marcador.click();
  await marcador.click();
  await page.getByRole("button", { name: "Salvar Round" }).click();
  await expect(page.getByText("Round salvo na leitura!")).toBeVisible();
  await expect(page.getByText("1 rds")).toBeVisible();

  // Recarrega: abre o último mapa pela home e confere mapa (Dust II) e histórico.
  await page.reload();
  await page.getByRole("button", { name: /Continuar último/ }).first().click();
  await expect(page.getByRole("button", { name: /^Dust II$/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("1 rds")).toBeVisible();
});
