# Research: Migração do BombCall para Vite + React

Todos os pontos desconhecidos do Technical Context foram resolvidos abaixo.

## 1. Linguagem: TypeScript em vez de JavaScript
- **Decision**: TypeScript em modo estrito.
- **Rationale**: Os dados dos mapas são grandes e estruturados (callouts em tuplas, estratégias com
  rotas e utilitários). Tipos pegam erros de extração e de digitação sem custo de execução, e o
  modelo será reaproveitado quando o backend entrar.
- **Alternatives**: JavaScript puro (mais simples, mas sem checagem dos dados); JSDoc (checagem
  parcial e verbosa).

## 2. Como migrar os dados dos mapas
- **Decision**: Script único `extract-legacy-data.mjs` que lê o HTML legado, isola o objeto `MAPS`
  e gera um módulo `.ts` por mapa. Teste de paridade compara os módulos com o `MAPS` avaliado
  direto do HTML.
- **Rationale**: ~2000 linhas de dados; copiar à mão arrisca erro silencioso. O teste garante
  SC-001 de forma automática.
- **Alternatives**: copiar e colar (frágil); manter os dados em JSON (perde comentários úteis e
  tipos no mesmo arquivo).

## 3. Geometria SVG dos mapas
- **Decision**: Guardar `geometry` como string de markup SVG (como hoje) e renderizar com
  `dangerouslySetInnerHTML` dentro de um `<g>`.
- **Rationale**: Garante paridade visual exata. O conteúdo é estático, fixo no repositório e
  empacotado no build, sem entrada de usuário, então não há risco de injeção. A geometria será
  redesenhada em feature própria e, nessa hora, pode virar componentes.
- **Alternatives**: converter para JSX agora (muito trabalho e risco de diferença visual, sem
  benefício para esta feature).

## 4. Tailwind e fonte sem CDN
- **Decision**: Tailwind CSS 3.4 com PostCSS (mesma geração do CDN do legado); fonte via
  `@fontsource/barlow-semi-condensed` (pesos 400 a 800). O CSS do bloco `<style>` legado vai para
  `src/styles/index.css`.
- **Rationale**: O CDN do legado entrega Tailwind 3. Usar a mesma geração mantém padrões como cor
  de borda, sombras e anel de foco idênticos, o que garante a paridade visual exata. Os nomes de
  classe (inclusive valores arbitrários como `bg-[#16222f]`) funcionam igual; o build gera só o CSS
  usado. O fontsource entrega os arquivos da fonte no próprio build (licença SIL OFL).
- **Alternatives**: Tailwind 4 (muda padrões visuais; fica para depois da paridade, como tarefa
  futura); baixar a fonte à mão (mais manutenção).

## 5. Estado e persistência
- **Decision**: `useReducer` para estado persistido (`map`, `history`) e estado de UI; hook
  `useBombCallState` grava no `localStorage` com a chave `bombcall_cs2_pro_v2`. Leitura validada:
  dado inválido ou mapa inexistente cai no padrão (Mirage).
- **Rationale**: Mantém compatibilidade com dados do app legado (FR-007) e o comportamento atual
  de falha silenciosa (edge cases da spec). Sem Redux/Zustand: o estado é pequeno.
- **Alternatives**: bibliotecas de estado (complexidade sem necessidade, contra o princípio de
  simplicidade).

## 6. Lógica como funções puras
- **Decision**: `computeInsight`, marcar/salvar/desfazer/zerar e leitura/escrita de storage ficam em
  `src/lib`, sem depender de React.
- **Rationale**: Testáveis direto, com os mesmos textos e regras do legado (FR-006).
- **Alternatives**: manter lógica dentro dos componentes (difícil de testar).

## 7. Estratégia de testes
- **Decision**: Vitest + Testing Library para unidade e componentes; Playwright (Firefox) para E2E.
  Três testes especiais: (a) paridade de dados contra o legado; (b) rede: falha se qualquer
  requisição sair do host local, com o navegador também testado em modo offline; (c) comparação
  visual por captura de tela de cada mapa e aba contra capturas de referência do HTML legado
  (tiradas uma vez, com internet, porque o legado depende de CDN para renderizar, e versionadas
  em `frontend/tests/e2e/baseline/`), com tolerância pequena.
- **Rationale**: Cobre SC-001, SC-003, SC-004 e a exigência de testes da constitution. Firefox é
  o navegador principal.
- **Alternatives**: Cypress (sem bom suporte a Firefox em modo igual); só testes manuais (viola a constitution).

## 8. Servir e abrir offline
- **Decision**: `npm run build` gera `dist/`, servido localmente com `npm run preview`. O Vite usa
  `base: "./"` para o build funcionar em qualquer pasta.
- **Rationale**: Atende "offline" desta fase (sem internet, local). Abrir `dist/index.html`
  direto por `file://` pode ser bloqueado por regras de módulo dos navegadores; o suporte
  instalável e offline total é papel da feature de PWA.
- **Alternatives**: arquivo único embutido (voltaria ao modelo legado).

## 9. Ambiente de desenvolvimento
- **Decision**: Exigir o Node.js LTS mais recente e npm, com as versões estáveis mais recentes de React, Vite, TypeScript e Vitest, registradas em `frontend/README.md`. Hoje o Node **não está instalado** nesta máquina;
  instalar com `winget install OpenJS.NodeJS.LTS` faz parte do quickstart.
- **Rationale**: Pré-requisito do Vite e dos testes.
- **Alternatives**: Bun/Deno (menos comuns e sem ganho aqui).

## 10. Itens deliberadamente fora de escopo
Backend Rust + Postgres, PWA/service worker, estratégias de CT, correção dos mapas, estatísticas,
limite de 5 mortos por time e inglês. A acessibilidade por teclado e leitor de tela dos pontos do
mapa entra nesta feature (T031).
