// Anubis: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const anubis: MapSource = {
  name: "Anubis",
  desc: "Canal e Meio abrem os dois bombs para o TR.",
  callouts: [
    { id: "tr", name: "Base TR", x: 500, y: 930, zone: "t" },
    { id: "ct", name: "Base CT", x: 440, y: 235, zone: "m" },
    { id: "meio", name: "Meio", x: 520, y: 690, zone: "m" },
    { id: "ponte", name: "Ponte", x: 515, y: 560, zone: "m" },
    { id: "portas", name: "Portas Meio", x: 580, y: 440, zone: "m" },
    { id: "mainb", name: "Main B", x: 285, y: 645, zone: "b" },
    { id: "bombb", name: "Bomb B", x: 318, y: 528, zone: "b" },
    { id: "connb", name: "Conector B", x: 406, y: 595, zone: "b" },
    { id: "palacio", name: "Palácio", x: 410, y: 470, zone: "b" },
    { id: "canal", name: "Canal", x: 735, y: 530, zone: "a" },
    { id: "maina", name: "Main A", x: 858, y: 415, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 762, y: 300, zone: "a" },
    { id: "conna", name: "Conector A", x: 640, y: 387, zone: "a" },
    { id: "agua", name: "Água CT", x: 635, y: 240, zone: "a" },
  ],
  sites: {
    A: [[783,203],[830,203],[830,257],[793,257],[790,280],[772,303],[755,309],[717,309],[717,280],[727,250],[750,235],[783,235]],
    B: [[300,470],[345,470],[373,498],[373,539],[300,539]],
  },
  spawns: {
    TR: [[405,880],[428,898],[587,898],[587,969],[437,969],[378,908]],
    CT: [[357,199],[440,199],[475,176],[507,176],[507,275],[490,275],[475,264],[402,264],[402,272],[355,272]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Default", "Default Canal + Meio", "Canal primeiro", "tr>canal>maina ; tr>meio", "S@meio M@conna", [
        "O Canal é o coração do Anubis: dominem-no cedo, com smoke no Meio e molotov no Conector A.",
        "Com controle de Canal, vocês ameaçam tanto o A quanto o B.",
      ]],
      ["A", "Execute", "Execute A Padrão (Main)", "Smokes e entrada junta", "tr>canal>maina>bomba", "S@ct S@conna F@maina", [
        "Smokes no Fundo/CT e no Conector A.",
        "Flash saindo do Main A e entrada imediata.",
      ]],
      ["A", "Split", "Split A (Meio + Main)", "Pressiona dois lados", "tr>meio>ponte>portas>conna>bomba ; tr>canal>maina>bomba", "S@ct F@conna", [
        "Tomem o Meio e entrem pelo Conector A.",
        "Grupo do Main aguarda para fechar o bomb pelos dois lados.",
      ]],
      ["A", "Fake", "Fake B + Volta Canal A", "Puxa rotação CT", "~tr>mainb>bombb ; tr>canal>maina>bomba", "S@connb F@mainb S@ct", [
        "1 jogador joga utilitária forte no Main B.",
        "Resto do time explode no A pelo Canal.",
      ]],
      ["A", "Contact", "Rush Main A (Anti-Eco)", "Velocidade total", "tr>canal>maina>bomba", "F@maina", [
        "Sem parar no Canal, subam todos direto pelo Main A.",
      ]],
      ["A", "Split", "Pressão no Conector A", "Surpresa", "tr>meio>ponte>portas>conna>bomba", "S@conna F@bomba", [
        "Explosão direta pelo Meio para dentro do Bomb A.",
      ]],
      ["B", "Execute", "Execute B Padrão (Main)", "Smokes e entrada junta", "tr>mainb>bombb", "S@ct S@connb F@mainb", [
        "Smokes obrigatórias no CT e no Conector B.",
        "Pop-flash alta saindo do Main B e entrem juntos.",
      ]],
      ["B", "Split", "Split B pelo Conector", "Pressiona dois lados", "tr>meio>ponte>connb>bombb ; tr>mainb>bombb", "S@ct M@connb", [
        "Dominem o Canal/Meio e entrem no Conector B.",
        "Fechem o Bomb B simultaneamente com o grupo do Main.",
      ]],
      ["B", "Fake", "Fake A + Explosão B", "Engana CT", "~tr>maina ; tr>mainb>bombb", "S@conna S@ct", [
        "1 jogador faz barulho no Main A.",
        "4 jogadores atacam rápido o Main B.",
      ]],
      ["B", "Contact", "Rush B Main (Explosivo)", "Quebra economia", "tr>mainb>bombb", "F@mainb", [
        "Saída rápida em bloco pelo Main B trocando todas as miras.",
      ]],
      ["B", "Default", "Default Pressão Main B", "Pescando agressão", "tr>mainb ; tr>meio", "M@connb", [
        "Trabalhem o Main B devagar buscando o erro do marcador CT.",
      ]],
      ["B", "Contact", "Contato Silencioso B", "Sem utilitária", "tr>mainb>bombb", "F@bombb", [
        "Entrem no Shift até o arco e surpreendam o âncora sem som.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["A", "Setup", "Bomb A + Conector", "Segura Main e Meio", "ct>agua>bomba ; ct>portas>conna", "M@maina S@maina", [
        "Conector A escuta o Meio e cobre as costas do bomb.",
        "Molotov no Main A ao ouvir o grupo sair do Canal.",
        "Recuem para a Água CT se o Conector cair.",
      ]],
      ["B", "Setup", "Âncora B + Palácio", "Mira cruzada", "ct>bombb ; ct>palacio", "M@mainb S@connb", [
        "Bomb e Palácio cruzam a mira na saída do Main B.",
        "Smoke no Conector B transforma o ataque em uma entrada só.",
        "Um pede rotação cedo: o B cai rápido.",
      ]],
      ["A", "Agressão", "Disputa das Portas do Meio", "AWP + flash", "ct>portas>ponte", "F@ponte H@meio", [
        "AWP abre nas Portas do Meio com flash por cima.",
        "HE no Meio pune quem corre para a Ponte.",
        "Um abate basta: recuem para o Conector.",
      ]],
      ["B", "Retake", "Retomada B por CT e Conector", "Dois lados", "ct>bombb ; ct>portas>ponte>connb>bombb", "F@bombb M@mainb", [
        "Três vêm da base CT e um pelo Conector B.",
        "Molotov no Main B impede a troca de quem ficou fora.",
        "Limpem o Palácio antes do defuse.",
      ]],
      ["A", "Retake", "Retomada A por Água e Conector", "Fecha o bomb", "ct>agua>bomba ; ct>portas>conna>bomba", "S@maina F@bomba M@bomba", [
        "Smoke no Main A tira a mira de quem recuou.",
        "Água CT e Conector entram na mesma contagem.",
        "Um cobre o Canal durante o defuse.",
      ]],
    ]),
  ],
};
