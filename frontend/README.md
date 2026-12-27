# BombCall — frontend (Vite + React)

Migração do app legado (`../BombCall CS2 - Pro Edition.html`, **só referência**) para
Vite + React + TypeScript. Mesmo visual, comportamento e armazenamento local; funciona offline.

## Requisitos

- Node.js LTS e npm (`winget install OpenJS.NodeJS.LTS`)
- Firefox do Playwright, para os testes E2E: `npx playwright install firefox`

## Comandos

Todos rodam dentro de `frontend/`.

```powershell
npm install
```
```powershell
npm run dev
```
```powershell
npm test
```
```powershell
npm run build
```
```powershell
npm run preview
```
```powershell
npm run test:e2e
```

- `npm test`: Vitest (unidade e componentes, jsdom).
- `npm run test:e2e`: Playwright no Firefox; ele gera o build e sobe o preview sozinho. Cobre fluxo
  completo, ausência de requisições externas (online e offline), desempenho (< 100 ms) e
  comparação visual com o legado.
- `npm run build`: confere os tipos e gera `dist/` (sem CDN; Tailwind e a fonte vão empacotados).

## Versões instaladas

- Node.js v26.15.1, npm 11.21.3
- React 19.3.1, Vite 8.4.4, TypeScript 7.1.2, Vitest 5.1.2
- Tailwind CSS 3.4.19 (+ postcss, autoprefixer), `@fontsource/barlow-semi-condensed` 5.3.1
- Testing Library (react 16.3.3), jsdom 31.3.0, Playwright 1.66.1 (Firefox)

## Estrutura

```text
frontend/
├── src/
│   ├── data/        # tipos e dados dos 7 mapas (extraídos do legado)
│   ├── lib/         # lógica pura: round, insight, tactics, storage
│   ├── state/       # useBombCallState (reducer + persistência)
│   ├── components/  # telas e peças da interface
│   └── styles/      # Tailwind e fonte
├── scripts/         # extract-legacy-data.mjs e capture-legacy-baseline.mjs (uso único)
└── tests/
    ├── unit/        # lógica, dados, compatibilidade com o legado
    ├── component/   # fluxos de tela (Testing Library)
    └── e2e/         # Playwright (baseline/ = capturas do legado)
```

## Capturas de referência (visual)

`tests/e2e/baseline/` vem do HTML legado, que depende de CDN. Para regerar (precisa de internet):

```powershell
node scripts/capture-legacy-baseline.mjs
```

## Copiar o histórico do app antigo

O navegador separa o `localStorage` por origem, então o histórico do HTML legado (aberto por
`file://`) não aparece em `http://localhost`. Para copiar:

1. Abra o app antigo, abra o console (F12) e rode `copy(localStorage.getItem("bombcall_cs2_pro_v2"))`.
2. Abra o app novo, abra o console e rode
   `localStorage.setItem("bombcall_cs2_pro_v2", "<cole aqui o valor copiado>")`.
3. Recarregue a página. A chave e o formato são os mesmos
   (`specs/001-migrate-vite-react/contracts/local-storage.schema.json`).

## Resultado da validação (T045 a T048, atualizado em 2026-12-27)

- `npm test`: 83 testes passando (10 arquivos).
- `npm run build`: sem erros de tipo; `dist/` com 302.139 bytes (~295 KiB) de gzip somando todos os arquivos (meta < 500 KB, incluindo a fonte, só subconjunto latin) e nenhuma referência a domínios externos (só URIs de namespace XML/SVG e uma string de erro do React).
- `npm run test:e2e` (Firefox): 12 testes passando — rede online e offline, fluxo completo,
  desempenho (< 100 ms) e visual dos 7 mapas × 3 abas contra o legado.
- Visual: tolerância de 0,2% dos pixels, bem abaixo da diferença entre abas do próprio legado (≥ 1,3%), então o teste detecta rotas/utilitários ausentes ou aba errada. Capturas geradas por `capture-legacy-baseline.mjs`, nunca com `--update-snapshots`.
- Desempenho: o teste confere que a seleção mudou (`aria-pressed`) antes de aceitar a medida.
- SC-001 a SC-006 atendidos.
- Fase 8 (convergência): rounds corrompidos são descartados na leitura, e o teste visual também compara
  a interface inteira (tela inicial e playbook no Mirage, 6 estados) com o legado, com tolerância de zero
  pixel e de cor (`maxDiffPixels: 0`, `threshold: 0`): nenhuma diferença. Conferido que remover só o texto "rds" faz o teste falhar.
