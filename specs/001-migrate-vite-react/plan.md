# Implementation Plan: Migração do BombCall para Vite + React (paridade com o app atual)

**Branch**: `001-migrate-vite-react` | **Date**: 2026-12-18 | **Spec**: [spec.md](./spec.md)

## Summary

Reescrever o app de arquivo único (`BombCall CS2 - Pro Edition.html`, ~2650 linhas) como um projeto
Vite + React + TypeScript em vários arquivos, com o mesmo comportamento, visual e armazenamento
local. Os dados dos 6 mapas são extraídos do HTML legado por um script único (sem digitação
manual) e verificados por teste contra o original. Tailwind e a fonte Barlow Semi Condensed são
empacotados no build, sem nenhuma requisição externa. A lógica (leitura dos últimos rounds,
marcação e salvamento) vira funções puras testáveis. Testes: Vitest para a lógica e componentes,
Playwright no Firefox para fluxos, ausência de rede externa e comparação visual com capturas de referência do legado.

## Technical Context

**Language/Version**: TypeScript (strict) sobre o Node.js LTS mais recente (somente para build e testes); as versões instaladas são registradas em `frontend/README.md`

**Primary Dependencies**: React, Vite (versões estáveis mais recentes), Tailwind CSS 3.4 com PostCSS (mesma geração do CDN usado no legado, para paridade visual exata), `@fontsource/barlow-semi-condensed`

**Storage**: `localStorage` do navegador, com a mesma chave do app legado (`bombcall_cs2_pro_v2`)

**Testing**: Vitest + React Testing Library (jsdom) para unidade e componentes; Playwright (projeto Firefox) para E2E, rede e comparação visual

**Target Platform**: Navegadores modernos, Firefox como principal; uso em desktop e celular (telas estreitas, largura máxima de 520 px como hoje)

**Project Type**: Web app de frontend (SPA estática). O backend Rust + Postgres é feature futura

**Performance Goals**: Troca de tela e de mapa sem espera perceptível; build final pequeno (meta: menos de 500 KB gzip, incluindo a fonte)

**Constraints**: Offline (zero requisições externas); paridade visual e funcional com o legado; nenhum recurso exclusivo de Chromium

**Scale/Scope**: 6 mapas, 3 abas, ~15 callouts por mapa e 84 estratégias no total (12 por mapa, 24 no Inferno), 1 usuário local

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Situação | Observação |
|---|---|---|
| I. Stack e Build | PASSA | Vite + React em vários arquivos; Tailwind e fonte empacotados, sem CDN. Backend Rust fora do escopo desta feature |
| II. Offline-First e PWA | PASSA com entrega adiada | Entrega: app sem requisições externas, servível localmente. Adiado: service worker, instalação PWA e sincronização, para a feature de PWA e a do backend |
| III. Dados, Privacidade e Telemetria | PASSA com entrega adiada | Entrega: `localStorage` no mesmo formato do legado, sem dados pessoais. Adiado: banco, ID anônimo e telemetria, para a feature do backend |
| IV. Produto, Interface e Acessibilidade | PASSA com entrega adiada | Entrega: visual mantido, controles em `<button>` e pontos do mapa operáveis por teclado e leitor de tela (T031). Adiado: inglês, para a feature de internacionalização; redesenho dos mapas, para a feature dos mapas |
| V. Compatibilidade | PASSA | Playwright roda no Firefox; sem APIs exclusivas de Chromium |
| VI. Processo e Qualidade | PASSA | Segue Spec Kit; testes automatizados; código comentado; README de execução |
| VII. Licença | PASSA | React, Vite, Tailwind, Vitest (MIT), Playwright (Apache-2.0) e Barlow (SIL OFL) permitem uso comercial fechado |

Reavaliação após o design (Phase 1): sem mudanças; nenhuma violação a justificar.

## Project Structure

### Documentation (this feature)

```text
specs/001-migrate-vite-react/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   └── local-storage.schema.json
├── checklists/requirements.md
└── tasks.md              # gerado depois por /speckit-tasks
```

### Source Code (repository root)

```text
frontend/
├── index.html
├── package.json
├── vite.config.ts
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── playwright.config.ts
├── scripts/
│   └── extract-legacy-data.mjs     # extrai MAPS do HTML legado (uso único, versionado)
├── src/
│   ├── main.tsx
│   ├── App.tsx                     # alterna tela inicial / playbook
│   ├── styles/
│   │   ├── index.css               # Tailwind + variáveis e classes do <style> legado
│   │   └── fonts.css               # imports do fontsource
│   ├── data/
│   │   ├── types.ts
│   │   ├── index.ts                # MAPS e MAP_NAMES
│   │   └── maps/                   # mirage.ts, inferno.ts, nuke.ts, ancient.ts, anubis.ts, cache.ts
│   ├── lib/
│   │   ├── insight.ts              # computeInsight (leitura dos últimos 3 rounds)
│   │   ├── round.ts                # marcar, salvar, desfazer, zerar
│   │   └── storage.ts              # leitura/escrita validada em localStorage
│   ├── state/
│   │   └── useBombCallState.ts     # estado persistido + estado de interface
│   └── components/
│       ├── HomeScreen.tsx          # slideshow, grade de mapas, continuar
│       ├── AppScreen.tsx
│       ├── MapSelector.tsx
│       ├── TabNav.tsx
│       ├── TacticalMap.tsx         # SVG: geometria + callouts + marcações
│       ├── TacticList.tsx          # filtros + lista de estratégias
│       ├── TacticDetail.tsx        # passo a passo e utilitários
│       ├── RoundPanel.tsx          # aba Fim do Round
│       ├── InsightCard.tsx
│       └── Toast.tsx
└── tests/
    ├── unit/                       # insight, round, storage, paridade de dados
    ├── component/                  # fluxos principais com Testing Library
    └── e2e/                        # Firefox: fluxos, rede, comparação visual

BombCall CS2 - Pro Edition.html     # legado, mantido como referência
```

**Structure Decision**: o frontend fica em `frontend/` para que o futuro backend Rust entre como
`backend/` sem reorganizar o repositório. Sem roteador: a tela atual (`home` ou `app`) é estado
local, como no legado. Sem biblioteca de estado: `useReducer` + um hook de persistência bastam.

## Complexity Tracking

Sem violações da constitution; tabela omitida.
