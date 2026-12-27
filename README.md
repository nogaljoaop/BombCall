# BombCall

Playbook de Counter-Strike 2 para estudar estratégias no mapa, registrar os rounds do seu time e
descobrir onde vocês ganham e perdem.

**[Abrir o BombCall](https://nogaljoaop.github.io/BombCall/)** (grátis, sem cadastro, no computador ou
no celular)

![Estratégia de execução no Bomb A da Inferno, com rotas e utilitárias desenhadas no mapa](docs/estrategias.png)

## O que dá para fazer

- **Estudar estratégias:** 12 de TR e 5 de CT em cada mapa, com rotas, smokes, molotovs, flashes e HEs
  desenhadas no mapa e o passo a passo ao lado. Filtre por lado, bomb e tipo de jogada.
- **Registrar rounds:** escolha a estratégia usada, toque no mapa onde cada jogador morreu e salve como
  vitória ou derrota.
- **Ver estatísticas:** placar, aproveitamento por lado e por estratégia e os pontos onde o time mais
  mata e mais morre, na partida atual ou em todas.

![Estatísticas de uma partida na Mirage, com os locais de morte marcados no mapa](docs/estatisticas.png)

**Mapas:** Mirage, Inferno, Dust II, Nuke, Ancient, Anubis e Cache.

## Seus dados

Tudo fica salvo só no seu navegador; nada é enviado para servidor nenhum. Limpar os dados do navegador
apaga o histórico, e ele não passa de um aparelho para outro.

## Rodar no seu computador

Precisa do [Node.js](https://nodejs.org/) (versão LTS).

```sh
git clone https://github.com/nogaljoaop/BombCall.git
cd BombCall/frontend
npm install
npm run dev
```

Feito com React, TypeScript e Vite. Testes, estrutura do código e como editar mapas e estratégias estão em
[frontend/README.md](frontend/README.md).

## Próximos passos

- Sincronizar os rounds entre aparelhos
- Instalar como aplicativo
- Versão em inglês

## Direitos

Código proprietário, todos os direitos reservados. BombCall é um projeto de fã, sem vínculo com a Valve.
Counter-Strike é marca da Valve Corporation.
