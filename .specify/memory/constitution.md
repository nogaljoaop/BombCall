# BombCall Constitution

BombCall é um aplicativo de estudo de CS2. Mostra mapas com áreas, spawns e locais importantes,
e as estratégias de início de round, meio de round e defesa para TR e CT (uso de molotov, flash,
smoke e HE). Salva cada round (estratégia usada e posições onde aliados e inimigos morreram) e
transforma esses dados em estatísticas ao fim da partida.

## Core Principles

### I. Stack e Build
O frontend MUST usar Vite + React, organizado em vários arquivos (o HTML único atual é legado).
O backend MUST ser escrito em Rust com PostgreSQL. Bibliotecas de terceiros são permitidas
quando a feature as exigir. Nenhuma dependência MUST ser carregada de CDN em tempo de execução:
fontes, CSS (por exemplo Tailwind compilado) e bibliotecas MUST ser empacotadas no build.
Aplicativos nativos para celular estão fora do escopo; o caminho para celular é o PWA.

### II. Offline-First e PWA
O aplicativo MUST funcionar totalmente offline e MUST ser instalável como PWA. Rounds salvos
sem conexão MUST ser guardados no dispositivo e sincronizados com o backend quando ele estiver
acessível. Na fase inicial, frontend, backend Rust e Postgres MUST rodar localmente, na máquina
de desenvolvimento. O frontend MAY ser publicado como site estático de demonstração no GitHub
Pages, com os dados só no navegador de cada visitante; nenhum backend ou banco de dados MUST ser
publicado online sem emenda a esta constituição.

### III. Dados, Privacidade e Telemetria
O backend e o banco MUST armazenar rounds e estatísticas de múltiplos usuários; `localStorage`
sozinho NÃO MUST ser a fonte de verdade de dados compartilhados. Não há contas nem login:
usuários são anônimos, identificados por um ID gerado no navegador. A telemetria MUST ser
coletada e armazenada apenas no Postgres do próprio projeto, sem serviço de analytics de
terceiros. O projeto NÃO MUST coletar dados pessoais nem integrar com a API da Steam.

### IV. Produto, Interface e Acessibilidade
O app é uma demonstração pública e gratuita, NÃO monetizada por enquanto, e MUST informar que é
um projeto de fã sem vínculo com a Valve. A interface MUST estar em português e inglês. O HTML
legado é só um rascunho: a interface MUST ter identidade própria, sem reaproveitar o visual dele
nem exibir marcas d'água ou créditos. Os mapas MUST ter áreas bem delimitadas e fiéis ao jogo,
sem retângulos sobrepostos. A interface MUST ser operável por teclado, mouse e leitor de tela, e
MUST ter desempenho fluido. Logos e artes oficiais da Valve/CS2 NÃO MUST ser usados sem
autorização.

### V. Compatibilidade de Navegadores
O Firefox é o navegador principal e todas as features MUST funcionar bem nele. Os demais
navegadores principais SHOULD funcionar; nenhuma feature MUST depender de API exclusiva de
Chromium.

### VI. Processo de Desenvolvimento e Qualidade
O GitHub é o repositório oficial. Commits diretos na `main` são permitidos, mas toda mudança
MUST passar por revisão de código (por exemplo, `/code-review`). Toda feature MUST seguir o
fluxo do Spec Kit (specify, plan, tasks, implement, converge); correções muito simples MAY
pular o fluxo. Toda feature MUST ter testes automatizados. O código MUST ter comentários e
documentação. As regras da skill `karpathy-guidelines` MUST valer: explicitar suposições,
simplicidade primeiro, mudanças cirúrgicas e critérios de sucesso verificáveis.

### VII. Licença e Propriedade
O código MUST permanecer proprietário, sem licença open source, para manter a opção de venda
futura. Dependências de terceiros MUST ter licença compatível com uso comercial fechado.

## Fora do Escopo Atual

- Aplicativos nativos iOS/Android (previstos para o futuro; exigiriam rever o framework).
- Contas de usuário e login.
- Hospedagem online do backend ou do banco de dados.
- Monetização.

## Governance

Esta constituição prevalece sobre outras práticas do projeto. Emendas MUST ser registradas neste
arquivo, com atualização da versão e da data, e aprovadas pelos dois sócios. A versão segue
SemVer: MAJOR para remoção ou redefinição incompatível de princípios; MINOR para novo princípio
ou ampliação material; PATCH para esclarecimentos e ajustes de texto. Cada plano de feature
(`/speckit-plan`) MUST verificar conformidade com esta constituição, e qualquer complexidade
extra MUST ser justificada. O guia de desenvolvimento em execução é a skill `karpathy-guidelines`.

Os princípios II, III e IV descrevem o produto completo e são entregues por features sucessivas.
Cada plano MUST registrar, na tabela de Constitution Check, quais requisitos entrega e quais
adia, indicando a feature que os entregará. Nenhuma feature MAY piorar o estado de conformidade
existente.

Emenda 1.2.0 (2026-12-27): o princípio IV deixa de exigir o visual do legado, a pedido de um dos
sócios. **Aprovação do segundo sócio: pendente.**

Emenda 1.3.0 (2026-12-27): permite publicar o frontend no GitHub Pages como demonstração gratuita
(princípios II e IV). Aprovada pelos dois sócios.

**Version**: 1.3.0 | **Ratified**: 2026-12-18 | **Last Amended**: 2026-12-27
