# Feature Specification: Migração do BombCall para Vite + React (paridade com o app atual)

**Feature Branch**: `001-migrate-vite-react`

**Created**: 2026-12-18

**Status**: Draft

**Input**: User description: "Migrar o BombCall do arquivo HTML único legado ("BombCall CS2 - Pro Edition.html") para um projeto Vite + React em vários arquivos, mantendo exatamente o comportamento e o visual atuais (mapas, estratégias de TR, seleção de mortes por round, armazenamento atual). Nenhuma dependência de CDN em tempo de execução: Tailwind e a fonte Barlow Semi Condensed devem ser empacotados no build, de modo que o app funcione offline. Deve funcionar bem no Firefox. Esta feature é só a migração de base (paridade com o app atual); não inclui backend Rust/Postgres, PWA, novas estratégias de CT, correção dos mapas nem estatísticas, que serão features separadas. Deve ter testes automatizados e código comentado, conforme a constitution."

> **Nota (2026-12-27)**: depois da migração, duas correções pedidas pelo usuário substituem a paridade
> em FR-004 e FR-013: na Cache, o Squeaky fica acima do Main A; e o round aceita no máximo 5
> marcações por time. Não são regressões.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Usar o playbook de estratégias por mapa (Priority: P1)

O jogador abre o app, escolhe um dos 7 mapas na tela inicial (Mirage, Inferno, Dust II, Nuke, Ancient,
Anubis, Cache) e entra no playbook. Ali alterna entre as abas Bomb A e Bomb B, filtra as
estratégias por tipo (Todas, Default, Execute, Split, Fake, Contact), seleciona uma estratégia e
vê no mapa os callouts e o passo a passo de execução, com os usos de utilitários.

**Why this priority**: É o valor central do app hoje. Sem isso a migração não entrega nada.

**Independent Test**: Abrir o app, escolher cada mapa, percorrer abas e filtros e conferir que as
estratégias, o mapa e os passos exibidos são idênticos aos do app legado.

**Acceptance Scenarios**:

1. **Given** a tela inicial, **When** o jogador escolhe um mapa e entra no playbook, **Then** vê o
   mapa escolhido com as estratégias da aba Bomb A.
2. **Given** um mapa aberto, **When** o jogador troca para Bomb B ou aplica um filtro, **Then** a
   lista mostra somente as estratégias correspondentes e a primeira fica selecionada.
3. **Given** uma estratégia selecionada, **When** o jogador a escolhe na lista, **Then** o mapa e o
   passo a passo mostram o conteúdo dessa estratégia.
4. **Given** o app aberto em um mapa, **When** o jogador usa o seletor de mapas do topo, **Then**
   o app troca para o outro mapa e reinicia filtro, estratégia selecionada e marcações em andamento.

---

### User Story 2 - Registrar o fim do round e ler a tendência (Priority: P1)

Na aba Fim do Round, o jogador marca no mapa onde inimigos foram vistos e onde aliados morreram
(escolhendo alvo inimigo/aliado e ação adicionar/remover), salva o round, pode desfazer o último
round salvo e zerar o histórico do mapa. O app mostra uma leitura dos últimos 3 rounds.

**Why this priority**: É o outro fluxo principal e a base dos dados que as próximas features vão
usar.

**Independent Test**: Marcar posições, salvar rounds, conferir contadores e a leitura, desfazer e
zerar, e comparar com o comportamento do app legado.

**Acceptance Scenarios**:

1. **Given** a aba Fim do Round, **When** o jogador toca em um callout com alvo e ação definidos,
   **Then** o contador do callout muda conforme a ação.
2. **Given** marcações feitas, **When** o jogador salva o round, **Then** o round entra no
   histórico do mapa e as marcações em andamento são limpas.
3. **Given** rounds salvos, **When** o jogador vê as abas de estratégia, **Then** o mapa mostra os
   dados dos últimos 3 rounds e a leitura indica o lado mais fraco e o ponto crítico de mortes.
4. **Given** rounds salvos, **When** o jogador usa desfazer, **Then** o último round é removido.
5. **Given** o botão de zerar, **When** o jogador o aciona, **Then** o histórico do mapa só é
   apagado após a confirmação em duas etapas já existente no app legado.
6. **Given** nenhum round salvo, **When** a leitura é exibida, **Then** o texto "Sem dados ainda"
   orienta o jogador a marcar o fim do round.

---

### User Story 3 - Retomar de onde parou (Priority: P2)

O jogador fecha e reabre o app e continua no último mapa usado, com o histórico de rounds
preservado. A tela inicial oferece "Continuar último" e um slideshow de fundo com os mapas.

**Why this priority**: Preserva o armazenamento atual e a rotina de uso, mas depende das
histórias 1 e 2.

**Independent Test**: Salvar rounds, recarregar a página e verificar que o mapa e o histórico
continuam iguais.

**Acceptance Scenarios**:

1. **Given** rounds salvos em um mapa, **When** o jogador recarrega o app, **Then** o histórico
   continua igual e o último mapa é o selecionado.
2. **Given** dados no formato do app legado colocados no armazenamento do navegador, **When** o
   novo app abre, **Then** o histórico é lido sem perda.
3. **Given** a tela inicial, **When** o jogador usa "Continuar último" ou "Entrar no playbook",
   **Then** entra no mapa correspondente.

---

### User Story 4 - Funcionar offline no Firefox (Priority: P2)

O jogador usa o app sem internet. Fontes e estilos vêm junto com o próprio app, sem depender de
nenhum serviço externo. O app tem boa aparência e funciona no Firefox, o navegador principal.

**Why this priority**: É exigência da constitution (offline e Firefox), mas só pode ser validada
com o app já migrado.

**Independent Test**: Abrir o app com a rede desligada no Firefox e percorrer todos os fluxos.

**Acceptance Scenarios**:

1. **Given** uma máquina sem internet, **When** o app é aberto, **Then** todos os fluxos funcionam
   e a fonte e os estilos aparecem normalmente.
2. **Given** o app rodando, **When** se observam as requisições de rede, **Then** não há nenhuma
   para domínios externos.
3. **Given** o Firefox, **When** o jogador percorre os fluxos, **Then** não há falhas visuais ou
   funcionais.

---

### Edge Cases

- Dados salvos corrompidos ou ausentes: o app abre normalmente no mapa padrão, sem erro.
- Armazenamento do navegador indisponível ou cheio: o app segue funcionando; apenas não persiste.
- Mapa salvo que não existe mais: o app volta ao mapa padrão.
- Troca de mapa, aba ou filtro com marcações em andamento: segue o comportamento do app legado.
- Toque em callout fora da aba Fim do Round: não altera marcações.
- A seleção de mais de 5 mortos por time existe hoje no app legado e é mantida nesta feature; a
  correção é uma feature separada.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O app MUST oferecer os mesmos 7 mapas do app legado, com o mesmo conteúdo de
  estratégias, callouts, passos e dicas de utilitários.
- **FR-002**: O app MUST manter o fluxo tela inicial → playbook, incluindo slideshow de mapas,
  "Continuar último" e "Entrar no playbook".
- **FR-003**: O app MUST manter as abas Bomb A, Bomb B e Fim do Round e os filtros Todas, Default,
  Execute, Split, Fake e Contact.
- **FR-004**: O app MUST exibir o mapa tático com os mesmos desenhos, posições e cores do app
  legado, inclusive as imprecisões já conhecidas (corrigidas em feature futura).
- **FR-005**: O app MUST permitir marcar inimigos e mortes de aliados por callout, adicionar ou
  remover marcações, salvar, desfazer e zerar o histórico com confirmação em duas etapas.
- **FR-006**: O app MUST calcular e exibir a leitura dos últimos 3 rounds com as mesmas regras e
  textos do app legado.
- **FR-007**: O app MUST persistir mapa atual e histórico de rounds localmente e MUST usar o mesmo
  formato e a mesma chave do app legado, de modo que um histórico copiado do app antigo seja lido
  sem perda.
- **FR-008**: O app MUST funcionar sem conexão e MUST NOT fazer requisições a domínios externos em
  tempo de execução; fonte e estilos MUST vir junto com o app.
- **FR-009**: O app MUST funcionar sem falhas no Firefox e manter a aparência do app legado.
- **FR-010**: O projeto MUST estar dividido em vários arquivos organizados e MUST ter código
  comentado e documentação mínima de como rodar, testar e gerar o build.
- **FR-011**: O projeto MUST ter testes automatizados cobrindo, no mínimo, a leitura dos últimos
  rounds, a marcação e salvamento de rounds, a persistência e a ausência de requisições externas.
- **FR-012**: O app MUST permanecer em português, mantendo todos os textos do app legado.
- **FR-013**: Esta feature MUST NOT incluir backend, PWA, estratégias de CT, correção de mapas,
  estatísticas ou limite de 5 mortos por time.

### Key Entities *(include if feature involves data)*

- **Mapa**: nome, cor de destaque, descrição, desenho, lista de callouts e estratégias.
- **Callout**: identificador, nome, posição no mapa e zona (A ou B).
- **Estratégia**: título, tipo (Default, Execute, Split, Fake, Contact), site (A ou B), passos e
  utilitários com local de uso.
- **Round salvo**: contagem de inimigos vistos e de mortes de aliados por callout.
- **Estado salvo**: mapa atual e histórico de rounds por mapa.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos 7 mapas, com todas as suas estratégias e callouts, aparecem no app novo com
  o mesmo conteúdo do app legado (conferido por comparação lado a lado e por testes).
- **SC-002**: Um jogador completa o fluxo "escolher mapa → ver estratégia → marcar round → salvar"
  em menos de 1 minuto, igual ao app legado.
- **SC-003**: Com a rede desligada, 100% dos fluxos funcionam e 0 requisições externas são feitas.
- **SC-004**: Um histórico no formato do app legado é lido intacto pelo app novo em 100% dos testes.
- **SC-005**: A troca de mapa e de aba termina em menos de 100 ms, medida no Firefox em um
  computador comum.
- **SC-006**: Todos os testes automatizados passam antes de a feature ser considerada concluída.

## Assumptions

- O app legado é a referência de comportamento e visual; qualquer divergência é um defeito da
  migração, exceto as melhorias listadas como fora de escopo.
- O armazenamento continua local no navegador; a chave e o formato dos dados são os mesmos do app
  legado. O navegador separa o armazenamento por origem, então o histórico do app antigo não
  aparece sozinho no novo; quem quiser migrá-lo copia o valor (o README explica como).
- O app legado em `BombCall CS2 - Pro Edition.html` é mantido no repositório como referência até
  a migração ser validada.
- A stack (Vite + React, bibliotecas empacotadas no build) já está definida na constitution e será
  detalhada no plano.
- O uso é em computador e celular pelo navegador; app nativo e PWA ficam para features futuras.
- Os créditos do rodapé ("Criado por você & Gemini") são mantidos como estão por ora.
