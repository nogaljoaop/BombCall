# BombCall

App de estudo de CS2 (mapas, estratégias e registro de rounds). O app legado é o arquivo
`BombCall CS2 - Pro Edition.html`: era só um rascunho, não copie o visual nem o comportamento dele.
O código fica em `frontend/`; a feature atual é `specs/002-novo-visual/`.

## Fonte de verdade

- `.specify/memory/constitution.md` é obrigatória e prevalece sobre qualquer outra instrução.
- Cada feature segue o fluxo do Spec Kit: `/speckit-specify` → `/speckit-plan` →
  `/speckit-tasks` → `/speckit-implement` → `/speckit-converge`. As tarefas ficam em
  `specs/<feature>/tasks.md`; marque cada tarefa concluída com `[x]`.
- Siga a skill `karpathy-guidelines`: simplicidade, mudanças mínimas e critérios verificáveis.
- Código sempre com comentários e testes automatizados.

## Divisão de modelos (dev e revisor)

- **Sessão principal (dev)**: rode no **Sonnet** (`/model`). Ela implementa as tarefas do
  `tasks.md`.
- **Revisor sênior**: subagente `revisor-senior` (**Opus**, em `.claude/agents/`), somente leitura
  e execução de testes. Chame-o ao fim de cada fase ou checkpoint do `tasks.md` informando o
  intervalo de tarefas e a pasta da feature. Ele devolve veredito e lista de problemas.
- Fluxo: implementar a fase → chamar `revisor-senior` → corrigir os problemas apontados →
  chamar de novo até APROVADO → só então commitar e marcar a fase como concluída.
- Prefira uma fase do `tasks.md` por sessão, parando nos checkpoints.

## Ambiente

- Windows, PowerShell. Node.js LTS e npm são necessários (`winget install OpenJS.NodeJS.LTS`).
- Firefox é o navegador principal dos testes E2E.
- Commits diretos na `master` são permitidos pela constitution; mensagens em inglês, no formato
  `tipo: resumo` (`feat:`, `fix:`, `docs:`, `test:`).
