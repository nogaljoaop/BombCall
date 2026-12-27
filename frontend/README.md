# BombCall: frontend (Vite + React)

Mapas de CS2 com estratégias de TR e CT, registro de rounds e estatísticas. Funciona offline e guarda
tudo no navegador.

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
npm run test:e2e
```
```powershell
npm run build
```

- `npm test`: Vitest (lógica, integridade dos mapas e fluxos de tela).
- `npm run test:e2e`: Playwright no Firefox; gera o build e sobe o preview sozinho. Cobre o fluxo
  completo online e offline, desempenho, celular e a aparência dos 7 mapas.
- `npm run build`: confere os tipos e gera `dist/`.

## Estrutura

```text
src/
├── data/maps/      # callouts, bombs, bases e estratégias de cada mapa
├── data/geometry/  # GERADO: contornos, relevo, obstáculos e rotas
├── lib/            # lógica pura: estatísticas, leitura, filtros, nomes no mapa, armazenamento
├── state/          # reducer + persistência
├── components/     # mapa tático e painéis
└── styles/
scripts/map-gen/    # gerador da geometria
tests/              # unit, component, e2e (baseline/ = capturas de referência)
```

## Mudar um mapa ou uma estratégia

Edite `src/data/maps/<mapa>.ts` (a notação está em `src/data/tactics.ts`). Se mexeu em posição de
callout ou criou uma rota nova, regere a geometria. O script só lê os arquivos do CS2 instalado:

```powershell
node scripts/map-gen/build.mjs mirage
```

Se o jogo não estiver na pasta padrão do Steam, passe o caminho de `game/csgo` como segundo argumento.
Depois confira o resultado e atualize as capturas:

```powershell
npx playwright test -g aparência --update-snapshots=all
```

Os contornos derivam do radar do jogo. Reveja isso antes de vender o app.

## Publicação

Cada envio para a `master` que mexe em `frontend/` roda os testes e publica o app em
<https://nogaljoaop.github.io/BombCall/> (`.github/workflows/pages.yml`). No GitHub, a opção
Settings → Pages → Source precisa estar em "GitHub Actions". Os testes de aparência e de tempo só
rodam na máquina de desenvolvimento, porque dependem das fontes e da velocidade dela.

## Dados salvos

Chave `bombcall_cs2_pro_v2` do `localStorage`; formato em
`specs/002-novo-visual/contracts/local-storage.schema.json`. Rounds das versões antigas continuam
valendo (contam como TR, sem resultado). Para trazer o histórico do HTML antigo, abra o console (F12)
nele, rode `copy(localStorage.getItem("bombcall_cs2_pro_v2"))` e, no app novo,
`localStorage.setItem("bombcall_cs2_pro_v2", '<valor copiado>')`, com aspas simples em volta do
valor; depois recarregue. Um valor que o app não consegue ler é copiado para
`bombcall_cs2_pro_v2_backup` antes de qualquer gravação.
