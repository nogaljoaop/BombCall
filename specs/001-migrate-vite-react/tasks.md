---

description: "Lista de tarefas da migração do BombCall para Vite + React"
---

# Tasks: Migração do BombCall para Vite + React (paridade com o app atual)

**Input**: Documentos de design em `specs/001-migrate-vite-react/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Incluídos. Testes automatizados são exigidos pela spec (FR-011) e pela constitution (Princípio VI). Em cada história, escreva os testes primeiro e confirme que falham antes de implementar.

**Organization**: Tarefas agrupadas por história de usuário, para implementar e testar cada uma de forma independente.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história de usuário da tarefa (US1 a US4)
- Todos os caminhos são relativos à raiz do repositório; o código novo fica em `frontend/`
- Referência de comportamento: `BombCall CS2 - Pro Edition.html` (não editar)
- Regra do projeto (karpathy-guidelines): mudanças mínimas, sem funcionalidades além da spec, código comentado

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ambiente e esqueleto do projeto

- [x] T001 Instalar o Node.js LTS mais recente (`winget install OpenJS.NodeJS.LTS`), reabrir o terminal e confirmar `node --version` e `npm --version` (passo manual do usuário; ver quickstart.md)
- [x] T002 Criar `frontend/package.json` com scripts `dev`, `build`, `preview`, `test`, `test:e2e` e as dependências do plan.md, instalando as versões estáveis mais recentes de React, Vite, TypeScript e Vitest e registrando-as em `frontend/README.md`: Tailwind CSS 3.4 com `postcss` e `autoprefixer`, `@fontsource/barlow-semi-condensed`, Testing Library, jsdom e Playwright
- [x] T003 [P] Criar `frontend/tsconfig.json` (modo estrito) e `frontend/vite.config.ts` com `base: "./"`, plugin React e configuração do Vitest (jsdom), além de `frontend/postcss.config.js` e `frontend/tailwind.config.js` (Tailwind 3.4)
- [x] T004 [P] Criar `frontend/playwright.config.ts` com projeto Firefox, `webServer` rodando `npm run preview` e pasta de capturas de referência
- [x] T005 [P] Criar `frontend/index.html` (lang `pt-BR`, mesmo `<title>` e meta viewport do legado, sem `<link>` ou `<script>` externos) e `.gitignore` na raiz ignorando `node_modules/`, `dist/`, `frontend/test-results/` e `frontend/playwright-report/`
- [x] T006 Rodar `npm install` e `npx playwright install firefox` em `frontend/` e confirmar que `npm run build` gera um `dist/` vazio sem erros

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tipos, dados migrados, estilos e persistência que todas as histórias usam

**⚠️ CRITICAL**: Nenhuma história começa antes desta fase terminar

- [x] T007 Definir os tipos em `frontend/src/data/types.ts` conforme `data-model.md`: `MapData`, `Callout` (tupla `[id, nome, x, y, zona]`), `Tactic`, `RoundRecord`, `PersistedState` e `UiState`; respeitar as restrições de `data-model.md` `MapData.name` (7 mapas), `Callout.x`, `Callout.y` (0 a 100), `Callout.zona` (t/a/b/m), `Tactic.type` (5 tipos), `Tactic.utils` (S/M/F), `PersistedState.map`, `UiState.screen`, `UiState.tab`, `UiState.filter`, `UiState.markTarget` e `UiState.markAction`
- [x] T008 Escrever `frontend/scripts/extract-legacy-data.mjs`: lê `BombCall CS2 - Pro Edition.html`, isola o objeto `MAPS`, avalia-o e gera um módulo tipado por mapa em `frontend/src/data/maps/` (`mirage.ts`, `inferno.ts`, `dust2.ts`, `nuke.ts`, `ancient.ts`, `anubis.ts`, `cache.ts`), preservando `geometry` como texto SVG
- [x] T009 Rodar o script de T008 e criar `frontend/src/data/index.ts` exportando `MAPS` e `MAP_NAMES` (mesma ordem do legado)
- [x] T010 [P] Teste de paridade em `frontend/tests/unit/data-parity.test.ts`: avalia o `MAPS` direto do HTML legado e compara com `frontend/src/data/index.ts` (7 mapas, 84 estratégias no total, callouts, passos, geometria)
- [x] T011 [P] Teste de integridade em `frontend/tests/unit/data-integrity.test.ts`: todo id em `data-model.md` `Tactic.routes` e `Tactic.utils` existe nos callouts do mesmo mapa; `Callout.x` e `Callout.y` ficam entre 0 e 100; `Tactic.type` e `Callout.zona` só têm valores válidos
- [x] T012 [P] Migrar os estilos: copiar o bloco `<style>` do legado para `frontend/src/styles/index.css` (variáveis, classes `map-*`, `callout-label`, `badge-num`, `slide-bg`, toast etc., mais as diretivas `@tailwind base; @tailwind components; @tailwind utilities`) e criar `frontend/src/styles/fonts.css` importando os pesos 400 a 800 de `@fontsource/barlow-semi-condensed`
- [x] T013 [P] Implementar `frontend/src/lib/storage.ts`: `loadState()` e `saveState()` com a chave `bombcall_cs2_pro_v2`, seguindo `contracts/local-storage.schema.json`; valor ausente, inválido ou mapa desconhecido (`data-model.md` `PersistedState.map`) volta ao padrão (Mirage, histórico vazio); falha ao gravar é ignorada em silêncio
- [x] T014 [P] Teste unitário de `storage.ts` em `frontend/tests/unit/storage.test.ts`: JSON corrompido, chave ausente, mapa inexistente, `localStorage` que lança erro e leitura de um valor no formato do legado
- [x] T015 Criar `frontend/src/main.tsx` e `frontend/src/App.tsx` (casca mínima que importa os estilos e alterna `home` e `app` via `UiState.screen`) e `frontend/src/state/useBombCallState.ts` com `useReducer` para estado de interface e histórico (sem persistência ainda)

**Checkpoint**: Dados migrados e verificados, estilos e storage prontos

---

## Phase 3: User Story 1 - Usar o playbook de estratégias por mapa (Priority: P1) 🎯 MVP

**Goal**: Escolher um mapa, navegar por Bomb A/B e filtros e ver estratégia, mapa e passo a passo idênticos ao legado

**Independent Test**: Abrir o app, passar pelos 7 mapas, abas e filtros e conferir que o conteúdo bate com o legado

### Tests for User Story 1 ⚠️ (escrever primeiro e ver falhar)

- [x] T016 [P] [US1] Teste de componente em `frontend/tests/component/playbook.test.tsx`: escolher mapa na grade abre o playbook na aba Bomb A; trocar para Bomb B e aplicar filtro mostra só as estratégias correspondentes e seleciona a primeira; escolher estratégia atualiza o passo a passo; trocar de mapa reinicia filtro e seleção

### Implementation for User Story 1

- [x] T017 [P] [US1] Criar `frontend/src/components/MapSelector.tsx` e `frontend/src/components/TabNav.tsx` (abas Bomb A, Bomb B e Fim do Round, mesmos textos e estilos do legado; usar `<button>`)
- [x] T018 [P] [US1] Criar `frontend/src/components/TacticalMap.tsx`: SVG 0–100 com `geometry` via `dangerouslySetInnerHTML` (conteúdo estático empacotado, ver research.md item 3), callouts, rotas conforme `data-model.md` `Tactic.routes` e utilitários (S = smoke, M = molotov, F = flash) da estratégia selecionada, exatamente como o legado
- [x] T019 [P] [US1] Criar `frontend/src/components/TacticList.tsx` com os filtros (`UiState.filter`: Todas, Default, Execute, Split, Fake, Contact) e a lista de estratégias por aba (`Tactic.type`, `Tactic.name`, `Tactic.meta`)
- [x] T020 [P] [US1] Criar `frontend/src/components/TacticDetail.tsx` ("Execução Passo a Passo" com `Tactic.steps` e legenda de utilitários)
- [x] T021 [US1] Criar `frontend/src/components/HomeScreen.tsx` básico (título, grade de mapas com `MapData.desc`, botão "Entrar no playbook") e `frontend/src/components/AppScreen.tsx` (topo com "Início", seletor de mapas, abas, mapa, lista e detalhe)
- [x] T022 [US1] Ligar tudo em `frontend/src/App.tsx` e `useBombCallState.ts`: escolha de mapa, troca de aba, filtro, estratégia selecionada, e reset de filtro, seleção e marcações ao trocar de mapa (ver "Trocar mapa" em data-model.md)

**Checkpoint**: US1 funcional e testável sozinha (MVP)

---

## Phase 4: User Story 2 - Registrar o fim do round e ler a tendência (Priority: P1)

**Goal**: Marcar inimigos e mortes de aliados, salvar, desfazer, zerar e ler a tendência dos últimos 3 rounds

**Independent Test**: Marcar posições, salvar rounds, conferir contadores e leitura, desfazer e zerar, igual ao legado

### Tests for User Story 2 ⚠️

- [x] T023 [P] [US2] Teste unitário de `computeInsight` em `frontend/tests/unit/insight.test.ts`: sem histórico ("Sem dados ainda"), site A mais fraco, site B mais fraco, empate, ponto crítico de mortes de aliados e uso só dos últimos 3 rounds; textos idênticos ao legado
- [x] T024 [P] [US2] Teste unitário de `round.ts` em `frontend/tests/unit/round.test.ts`: soma e subtração por callout sem passar de 0, salvar empilha e limpa marcações, desfazer remove o último, zerar exige confirmação em dois passos
- [x] T025 [P] [US2] Teste de componente em `frontend/tests/component/round.test.tsx`: tocar em callout fora da aba Fim do Round não altera nada; fluxo de marcar, salvar, desfazer e zerar com a leitura atualizada; marcar um callout usando só o teclado (Tab e Enter/Espaço) e conferir `aria-label` com nome e contagens

### Implementation for User Story 2

- [x] T026 [P] [US2] Implementar `frontend/src/lib/insight.ts` com `computeInsight` (mesmas regras e textos do legado, usando `RoundRecord.e`, `RoundRecord.d` e `Callout.zona` de `data-model.md`)
- [x] T027 [P] [US2] Implementar `frontend/src/lib/round.ts` (marcar, com teto de 5 por callout por paridade com o legado) e, no reducer, salvar, desfazer e zerar sobre `RoundRecord.e`, `RoundRecord.d` e `PersistedState.history` (contagem nunca abaixo de 0; sem limite de 5 mortos por time, que é feature futura)
- [x] T028 [P] [US2] Criar `frontend/src/components/InsightCard.tsx` e `frontend/src/components/Toast.tsx` (mensagem por 2 segundos como no legado)
- [x] T029 [US2] Criar `frontend/src/components/RoundPanel.tsx`: alvo (`UiState.markTarget`: inimigo/aliado), ação (`UiState.markAction`: adicionar/remover), botões salvar, desfazer e zerar com `armedReset`
- [x] T030 [US2] Estender `TacticalMap.tsx` com os pontos duplos por callout (vermelho = inimigo, azul = aliado, contadores, últimos 3 rounds fora da aba Fim do Round e marcações atuais dentro dela) e o clique em callout só na aba Fim do Round
- [x] T031 [US2] Tornar os pontos de `TacticalMap.tsx` operáveis por teclado e leitor de tela (`role="button"`, `tabindex="0"`, `aria-label` com o nome do callout e as contagens, ativação por Enter/Espaço), sem alterar o visual (constitution IV)
- [x] T032 [US2] Ligar `RoundPanel`, `InsightCard` e `Toast` ao estado em `useBombCallState.ts` e `AppScreen.tsx`

**Checkpoint**: US1 e US2 funcionam, ainda sem persistência

---

## Phase 5: User Story 3 - Retomar de onde parou (Priority: P2)

**Goal**: Persistir mapa e histórico, ler dados do app legado e completar a tela inicial

**Independent Test**: Salvar rounds, recarregar e conferir mapa e histórico; abrir com dados gravados pelo legado

### Tests for User Story 3 ⚠️

- [x] T033 [P] [US3] Teste de componente em `frontend/tests/component/persistence.test.tsx`: salvar round, remontar o app e ver o mesmo mapa e histórico; `localStorage` indisponível não quebra o app
- [x] T034 [P] [US3] Teste de compatibilidade em `frontend/tests/unit/legacy-compat.test.ts`: um valor gravado pelo app legado (chave `bombcall_cs2_pro_v2`) é lido sem perda e validado contra `contracts/local-storage.schema.json`

### Implementation for User Story 3

- [x] T035 [US3] Ligar `storage.ts` ao `useBombCallState.ts`: carregar no início e gravar a cada mudança de `PersistedState.map` e `PersistedState.history`
- [x] T036 [US3] Completar `HomeScreen.tsx`: slideshow de fundo com os mapas (`MapData.bgGrad` e `geometry`), indicador "Mapa em destaque", botão "Continuar último" e rodapé de créditos como no legado

**Checkpoint**: US1 a US3 funcionam e os dados sobrevivem a recarregar

---

## Phase 6: User Story 4 - Funcionar offline no Firefox (Priority: P2)

**Goal**: Provar que o app roda sem rede, sem requisições externas e igual ao legado no Firefox

**Independent Test**: Rodar o E2E no Firefox com a rede bloqueada

### Tests for User Story 4 ⚠️

- [x] T037 [P] [US4] E2E de rede em `frontend/tests/e2e/network.spec.ts`: percorrer todos os fluxos e falhar se qualquer requisição sair do servidor local; repetir com o contexto offline
- [x] T038 [P] [US4] E2E de fluxo completo em `frontend/tests/e2e/flow.spec.ts` (Firefox): escolher mapa, trocar abas e filtros, marcar, salvar, recarregar e conferir histórico
- [x] T039 [P] [US4] E2E de desempenho em `frontend/tests/e2e/performance.spec.ts` (Firefox): medir a troca de mapa e de aba e falhar se passar de 100 ms (SC-005)
- [x] T040 [P] [US4] E2E visual em `frontend/tests/e2e/visual.spec.ts`: comparar cada mapa nas abas Bomb A, Bomb B e Fim do Round com as capturas de referência em `frontend/tests/e2e/baseline/`, tiradas uma vez do HTML legado com internet (ele depende de CDN para renderizar) e versionadas, com tolerância pequena

### Implementation for User Story 4

- [x] T041 [US4] Corrigir qualquer diferença apontada por T037 a T040 (fonte, estilos, espaçamentos) em `frontend/src/styles/index.css` e nos componentes, sem alterar o legado
- [x] T042 [US4] Verificar o tamanho do build (meta: menos de 500 KB gzip, incluindo a fonte) e confirmar em `frontend/dist/` que não há referência a domínios externos

**Checkpoint**: Todas as histórias validadas

---

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T043 [P] Escrever `frontend/README.md` (como rodar, testar e gerar o build, versões instaladas, estrutura de pastas e como copiar o histórico do app antigo pelo console do navegador, já que o armazenamento é separado por origem) e criar o `README.md` da raiz, mantendo o aviso de que o HTML legado é só referência
- [x] T044 Revisar comentários do código novo (cada módulo e função não trivial explicados) e remover código morto introduzido pela migração
- [x] T045 Rodar a validação completa do `specs/001-migrate-vite-react/quickstart.md` (`npm test`, `npm run test:e2e`, `npm run build; npm run preview`) e registrar o resultado
- [x] T046 Conferir os critérios SC-001 a SC-006 da spec e marcar divergências restantes como defeitos

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sem dependências; T001 (Node) bloqueia T006 e tudo que roda `npm`
- **Foundational (Phase 2)**: depende do Setup e bloqueia as histórias
- **US1 (Phase 3)**: depende da Phase 2
- **US2 (Phase 4)**: depende da Phase 2 e usa `TacticalMap.tsx`, `AppScreen.tsx` e `useBombCallState.ts` criados em US1; portanto, após US1
- **US3 (Phase 5)**: depende de US1 e US2 (precisa de histórico para persistir)
- **US4 (Phase 6)**: depende de US1 a US3
- **Polish (Phase 7)**: depende de todas as histórias

### Within Each User Story

- Testes primeiro, falhando antes da implementação
- Funções puras (`lib/`) antes dos componentes; componentes antes da ligação ao estado

### Parallel Opportunities

- Setup: T003, T004 e T005 em paralelo
- Foundational: T010, T011, T012, T013 e T014 em paralelo depois de T009
- US1: T017 a T020 em paralelo
- US2: T023 a T025 em paralelo; T026 a T028 em paralelo
- US3: T033 e T034 em paralelo
- US4: T037 a T040 em paralelo

---

## Parallel Example: User Story 2

```bash
# Testes juntos:
Task: "Teste unitário de computeInsight em frontend/tests/unit/insight.test.ts"
Task: "Teste unitário de round.ts em frontend/tests/unit/round.test.ts"
Task: "Teste de componente em frontend/tests/component/round.test.tsx"

# Lógica e componentes independentes juntos:
Task: "Implementar frontend/src/lib/insight.ts"
Task: "Implementar frontend/src/lib/round.ts"
Task: "Criar frontend/src/components/InsightCard.tsx e Toast.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Phase 1 (Setup) e Phase 2 (Foundational)
2. Phase 3 (US1)
3. **PARAR e validar**: o playbook de estratégias bate com o legado

### Incremental Delivery

1. Setup + Foundational: dados migrados e verificados
2. US1: playbook (MVP)
3. US2: registro do round e leitura
4. US3: persistência e tela inicial completa
5. US4: offline, Firefox e visual
6. Polish e quickstart

---

## Notes

- Fora de escopo (features separadas): backend Rust + Postgres, PWA, estratégias de CT, correção dos mapas, estatísticas, limite de 5 mortos por time, inglês e acessibilidade completa dos callouts em SVG
- O arquivo legado não é alterado
- Fazer commit a cada tarefa ou grupo lógico; a spec permite commits diretos na `main`

---

## Phase 8: Convergence

- [x] T047 Fazer `frontend/src/lib/storage.ts` descartar entradas de round inválidas (`null`, não objeto, ou `e`/`d` fora do formato de `contracts/local-storage.schema.json`) para o app abrir sem erro, mantendo os rounds válidos, com teste em `frontend/tests/unit/storage.test.ts` per Edge Case "Dados salvos corrompidos" (partial)
- [x] T048 Estender `frontend/scripts/capture-legacy-baseline.mjs` e `frontend/tests/e2e/visual.spec.ts` para comparar também a interface fora do SVG (tela inicial com slideshow parado, cabeçalho, seletor, abas, legenda, lista, detalhe e painel de Fim do Round) com o legado, e corrigir as diferenças apontadas per FR-009 (partial)
