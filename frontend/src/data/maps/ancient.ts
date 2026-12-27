// Ancient: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const ancient: MapSource = {
  name: "Ancient",
  desc: "Quem ganha o Meio escolhe entre Donut e Caverna.",
  callouts: [
    { id: "tr", name: "Base TR", x: 496, y: 892, zone: "t" },
    { id: "ct", name: "Base CT", x: 518, y: 155, zone: "m" },
    { id: "meio", name: "Meio", x: 495, y: 535, zone: "m" },
    { id: "topo", name: "Topo Meio", x: 486, y: 372, zone: "m" },
    { id: "maina", name: "Main A", x: 230, y: 500, zone: "a" },
    { id: "donut", name: "Donut", x: 315, y: 436, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 305, y: 267, zone: "a" },
    { id: "fundoa", name: "Fundo A", x: 190, y: 300, zone: "a" },
    { id: "templo", name: "Templo", x: 313, y: 165, zone: "a" },
    { id: "cave", name: "Caverna", x: 678, y: 430, zone: "b" },
    { id: "rampab", name: "Rampa B", x: 820, y: 585, zone: "b" },
    { id: "bombb", name: "Bomb B", x: 788, y: 420, zone: "b" },
    { id: "beco", name: "Beco", x: 650, y: 262, zone: "b" },
    { id: "fundob", name: "Fundo B", x: 848, y: 300, zone: "b" },
  ],
  sites: {
    A: [[271,241],[348,241],[348,292],[271,292]],
    B: [[720,392],[785,392],[803,402],[811,420],[803,438],[785,448],[720,448]],
  },
  spawns: {
    TR: [[446,838],[546,838],[546,930],[515,935],[515,925],[464,925],[446,913]],
    CT: [[462,80],[575,80],[575,227],[462,227]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Default", "Default Controle de Meio", "Centro primeiro", "tr>meio ; tr>maina ; ~tr>rampab", "S@topo M@donut", [
        "Briguem pelo Meio com 3 jogadores com smoke no Topo Meio e molotov no Donut.",
        "Com o Meio dominado, vocês controlam tanto o Donut (A) quanto a Caverna (B).",
      ]],
      ["A", "Execute", "Execute A Padrão (Main)", "2 smokes e entrada junta", "tr>maina>bomba", "S@ct S@donut F@maina", [
        "Smokes no CT e no Donut saindo da entrada do Main A.",
        "Pop-flash alta por cima da parede do Main.",
        "Entry limpa o fundo/canto escuro e planta protegido.",
      ]],
      ["A", "Split", "Split A pelo Donut", "Quebra defesa de A", "tr>meio>donut>bomba ; tr>maina>bomba", "S@ct M@donut F@donut", [
        "Tomem o Meio e avancem pelo Donut com molotov e flash.",
        "Grupo do Main aguarda o contato para sair junto.",
      ]],
      ["A", "Fake", "Fake B + Explosão A", "Puxa rotação", "~tr>rampab>bombb ; tr>maina>bomba", "S@cave F@rampab S@ct", [
        "1 jogador faz barulho com utilitária na Rampa B.",
        "O time aguarda calado no Main A e explode após a rotação.",
      ]],
      ["A", "Contact", "Contato Silencioso Main A", "Surpresa sem som", "tr>maina>bomba", "F@bomba", [
        "Andem no Shift até a boca do Main A e abram rápido sem smoke antes.",
        "Ideal contra adversários que dependem de utilitária reativa.",
      ]],
      ["A", "Split", "Pressão CT pelo Meio", "Corta retake", "tr>meio>ct>bomba ; tr>maina>bomba", "S@donut F@ct", [
        "Avancem pelo Meio em direção ao CT enquanto 2 pressionam o Main.",
        "Peguem os defensores do A presos dentro do site.",
      ]],
      ["B", "Execute", "Execute B Padrão (Rampa)", "Smokes e entrada junta", "tr>rampab>bombb", "S@cave S@beco F@rampab", [
        "Smokes na Caverna e no Beco do CT.",
        "Flash por cima da rampa para cegar quem marca o pilar.",
        "Entrem todos juntos limpando o canto direito.",
      ]],
      ["B", "Split", "Split B pela Caverna", "Pressiona dois lados", "tr>meio>cave>bombb ; tr>rampab>bombb", "S@ct M@cave", [
        "Dominem o Meio e tomem a Caverna em dupla.",
        "Grupo da Rampa espera o tiro da Caverna para entrar junto.",
      ]],
      ["B", "Contact", "Rush B Rampa (HE + Flash)", "Quebra setup inicial", "tr>rampab>bombb", "H@bombb F@rampab", [
        "Corram rápido para a Rampa B ignorando o Meio.",
        "Foco total em trocar tiro perto do pilar e plantar rápido.",
      ]],
      ["B", "Fake", "Fake A + Ataque B", "Engana CT", "~tr>maina ; tr>rampab>bombb", "S@maina F@maina S@cave", [
        "Joguem smoke e flash no Main A com 1 jogador.",
        "Os outros 4 atacam a Rampa B segundos depois.",
      ]],
      ["B", "Default", "Default Controle Caverna", "Drena utilitária", "tr>meio>cave ; tr>rampab", "M@cave", [
        "Forcem a defesa do B a gastar todas as molotovs cedo.",
        "Ataquem com 0:35 no relógio.",
      ]],
      ["B", "Contact", "Contato Silencioso na Caverna", "Surpresa silenciosa", "tr>meio>cave>bombb", "F@bombb", [
        "Sem utilitária na rampa: subam no Shift pela Caverna e entrem juntos.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["A", "Setup", "Bomb A + Donut", "2 no A, 1 no Donut", "ct>bomba ; ct>topo>donut", "M@maina S@maina", [
        "Donut cobre o Meio e corta a subida para o A.",
        "Molotov no Main A logo que ouvir passos.",
        "Se o Donut cair, o bomb recua para o Templo.",
      ]],
      ["B", "Setup", "Caverna + Fundo B", "Cruzado no B", "ct>beco>fundob ; ct>beco>bombb>cave", "M@rampab S@rampab", [
        "Caverna segura o Meio e o Fundo B segura a Rampa.",
        "Smoke na Rampa B atrasa a execução em até 18 segundos.",
        "Quem está na Caverna nunca abre sem flash.",
      ]],
      ["A", "Agressão", "Meio com HE dupla", "Ganha o centro", "ct>topo>meio", "H@meio H@meio F@meio", [
        "Duas HE no Meio nos primeiros segundos.",
        "Dupla desce com flash e limpa os cantos.",
        "Com o Meio na mão, avisem Donut e Caverna para avançar a mira.",
      ]],
      ["B", "Retake", "Retomada B pelo Beco", "Fundo + Caverna", "ct>beco>bombb ; ct>topo>meio>cave>bombb", "F@bombb M@rampab", [
        "Grupo principal vem pelo Beco e um fecha pela Caverna.",
        "Molotov na Rampa B corta a fuga e a troca.",
        "O pilar esconde um jogador: limpem os dois lados.",
      ]],
      ["A", "Retake", "Retomada A por Templo e CT", "Dupla entrada", "ct>templo>bomba ; ct>bomba", "S@donut F@bomba M@fundoa", [
        "Smoke no Donut evita tiro pelas costas.",
        "Molotov no Fundo A tira o pós-plant mais forte.",
        "Entrem juntos por Templo e CT.",
      ]],
    ]),
  ],
};
