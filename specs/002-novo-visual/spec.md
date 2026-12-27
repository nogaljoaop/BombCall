# Feature 002: produto de verdade no lugar do rascunho

**Criada em**: 2026-12-27 | **Pedido por**: usuário (sócio 1)

## Contexto

A feature 001 só portou o HTML legado. O usuário deixou claro que o legado era um rascunho para dar
o norte: o app deve ter mapas fiéis ao radar do jogo, interface toda nova e as funções pedidas em
2026-12-18 que ficaram para trás.

## Histórias e critérios de aceite

### US1. Mapas fiéis (P1)
- **FR-001**: cada mapa MUST mostrar a planta real (corredores, desníveis, obstáculos, bombs e bases).
- **FR-002**: todo callout MUST ficar sobre o piso, no lugar real, sem dois no mesmo ponto.
- **FR-003**: as rotas MUST seguir os corredores, sem atravessar parede.
- **FR-004**: Cache: Squeaky acima do Main A, CT à esquerda, TR à direita, Checkers na ligação do duto.

### US2. Interface nova (P1)
- **FR-005**: nenhuma tela, cor, fonte ou componente visual do legado; nenhuma marca d'água ou crédito.
- **FR-006**: abre direto no último mapa; desktop e celular; tema claro e escuro.
- **FR-007**: usável por mouse, toque, teclado e leitor de tela.

### US3. Estratégias de TR e CT (P1)
- **FR-008**: todo mapa tem estratégias dos dois lados e dos dois bombs, filtráveis por tipo.

### US4. Round e estatísticas (P1)
- **FR-009**: o round guarda lado, estratégia usada, resultado e onde morreram aliados e inimigos.
- **FR-010**: no máximo 5 mortos por time.
- **FR-011**: a partida pode ser encerrada; as estatísticas mostram placar, aproveitamento por lado e
  por estratégia e os locais de morte, da partida atual ou de todas.
- **FR-012**: rounds gravados pela versão antiga continuam legíveis.

## Critérios de sucesso

- **SC-001**: os testes de integridade conferem FR-002, FR-003 e FR-004 nos 7 mapas.
- **SC-002**: nenhuma requisição externa; troca de mapa ou modo em menos de 100 ms no Firefox.
- **SC-003**: em 390 px não há rolagem lateral e todo callout recebe o próprio toque.

## Fora desta feature

Backend Rust/PostgreSQL e sincronização, PWA instalável e interface em inglês (constitution II, III e IV).
