// Nuke: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const nuke: MapSource = {
  name: "Nuke",
  desc: "Dois andares: domínio do Fora por cima e queda no B por baixo.",
  callouts: [
    { id: "tr", name: "Base TR", x: 205, y: 558, zone: "t" },
    { id: "lobby", name: "Lobby", x: 490, y: 548, zone: "m" },
    { id: "radio", name: "Rádio", x: 512, y: 480, zone: "m" },
    { id: "rampa", name: "Rampa", x: 612, y: 390, zone: "b" },
    { id: "cabana", name: "Cabana", x: 550, y: 560, zone: "a" },
    { id: "rangente", name: "Rangente", x: 545, y: 608, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 592, y: 530, zone: "a" },
    { id: "heaven", name: "Heaven", x: 668, y: 472, zone: "a" },
    { id: "mini", name: "Main", x: 590, y: 652, zone: "m" },
    { id: "silo", name: "Silo", x: 470, y: 655, zone: "m" },
    { id: "fora", name: "Fora", x: 600, y: 708, zone: "m" },
    { id: "garagem", name: "Garagem", x: 755, y: 695, zone: "m" },
    { id: "ct", name: "Base CT", x: 838, y: 472, zone: "m" },
    { id: "secret", name: "Secret", x: 686, y: 1110, zone: "b", lower: true },
    { id: "tunel", name: "Túnel", x: 570, y: 1069, zone: "b", lower: true },
    { id: "decon", name: "Decon", x: 670, y: 912, zone: "b", lower: true },
    { id: "bombb", name: "Bomb B", x: 585, y: 970, zone: "b", lower: true },
  ],
  sites: {
    A: [[565,486],[617,486],[617,547],[565,547]],
    B: [[551,940],[570,940],[592,957],[617,957],[617,1018],[551,1018]],
  },
  spawns: {
    TR: [[157,536],[252,536],[252,567],[256,567],[256,598],[225,598],[225,577],[163,577],[163,596],[157,596]],
    CT: [[782,452],[892,452],[892,505],[875,505],[860,493],[830,488],[800,495],[782,508]],
  },
  // Passagens que a malha do jogo não liga direto: porta da Cabana, pulo do Heaven e queda pelo duto.
  links: {
    "lobby>cabana": [[[490,548],[550,560]]],
    "heaven>bomba": [[[668,472],[650,486]],[[610,516],[592,530]]],
    "bomba>bombb": [[[592,530],[592,540]],[[585,948],[585,970]]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Execute", "Execute A Padrão (Cabana + Rangente)", "Explosão pelo Lobby", "tr>lobby>cabana>bomba ; tr>lobby>rangente>bomba", "M@cabana F@rangente S@heaven", [
        "Molotov dentro da Cabana e abram a porta Rangente a tiro.",
        "Joguem flash saindo do Lobby para cegar quem segura o bomb.",
        "1 jogador entra pela Cabana olhando o Heaven; o resto sai da Rangente.",
      ]],
      ["A", "Split", "Parede de Smokes Fora + A", "Fora + Lobby", "tr>fora>mini>bomba ; tr>lobby>cabana>bomba", "S@fora S@heaven F@mini", [
        "Alinhem a parede de smokes no Fora para cortar a visão da Garagem.",
        "1 ou 2 entram pelo Main para flanquear o Bomb A.",
        "Ao mesmo tempo o Lobby explode pela Cabana e Rangente.",
      ]],
      ["A", "Default", "Default Controle de Fora", "Informação cedo", "tr>fora ; tr>lobby", "S@fora M@rampa", [
        "Neguem informação no Fora com smokes cedo.",
        "Peguem quem marca o Fora ou a Rampa e definam o bomb.",
      ]],
      ["A", "Fake", "Fake Rampa + Explosão A", "Puxa âncora do A", "~tr>lobby>rampa ; tr>lobby>rangente>bomba", "S@rampa F@rampa S@heaven", [
        "Soltem utilitária pesada na Rampa fazendo muito barulho.",
        "Recuem em segundos para o Lobby e estourem pela Rangente.",
      ]],
      ["A", "Contact", "Rush Rangente Rápido", "Round forçado / surpresa", "tr>lobby>rangente>bomba", "H@rangente F@bomba", [
        "Quebrem a porta com HE e saiam todos juntos pulando para o lado esquerdo.",
        "Limpem o Heaven depois de plantar rápido no Bomb A.",
      ]],
      ["A", "Split", "Pressão Heaven + Lobby", "Corta a rotação superior", "tr>fora>heaven>bomba ; tr>lobby>cabana>bomba", "S@fora M@heaven", [
        "Dupla do Fora sobe as escadas externas pressionando o Heaven.",
        "Quando tirarem o jogador de cima, o Lobby entra livre no A.",
      ]],
      ["B", "Execute", "Secret (Parede de Smokes)", "Queda silenciosa", "tr>fora>secret>bombb", "S@fora S@secret F@bombb", [
        "Façam a parede de smokes clássica no Fora.",
        "Desçam em silêncio pela escada do Secret até o subsolo.",
        "1 jogador fica no Lobby ouvindo a rotação da Rampa.",
      ]],
      ["B", "Execute", "Execute Rampa Direta", "Força controle do B", "tr>lobby>rampa>bombb", "M@rampa F@rampa S@bombb", [
        "Molotov no fundo da Rampa para tirar a mira cravada.",
        "2 flashes altas saindo do Rádio.",
        "Entrem juntos descendo a rampa em direção ao Bomb B.",
      ]],
      ["B", "Split", "Split B (Secret + Rampa)", "Pressiona dois lados", "tr>fora>secret>bombb ; tr>lobby>rampa>bombb", "S@fora F@rampa", [
        "3 jogadores descem pelo Secret via parede de smokes.",
        "2 jogadores aguardam na entrada da Rampa.",
        "Fechem o Bomb B simultaneamente pelos dois acessos.",
      ]],
      ["B", "Fake", "Fake A + Rampa", "Puxa rotação para cima", "~tr>lobby>cabana ; tr>lobby>rampa>bombb", "S@cabana F@rangente M@rampa", [
        "Soltem flash e smoke na Cabana e Rangente.",
        "Esperem 4 segundos e desçam todos pela Rampa para o B.",
      ]],
      ["B", "Contact", "Rush Rampa Anti-Eco", "Pressiona sem parar", "tr>lobby>rampa>bombb", "F@rampa", [
        "Corram direto pela Rampa sem dar tempo do CT descer da Cabana.",
        "Plantem rápido perto das portas duplas.",
      ]],
      ["B", "Split", "Vent Drop (queda pelo duto) + Rampa", "Jogada ensaiada", "tr>lobby>bomba>bombb ; tr>lobby>rampa>bombb", "S@heaven F@bomba", [
        "Entrem rápido no A, quebrem o duto e caiam direto no B.",
        "Sincronizem com um companheiro descendo pela Rampa.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["A", "Setup", "Heaven + Cabana", "Segura a explosão", "ct>heaven ; ct>mini>bomba", "M@cabana S@rangente", [
        "Heaven tem a visão do bomb todo e avisa a quantidade.",
        "Quem joga embaixo segura Cabana com molotov e recua para o Main.",
        "Rampa e Fora só rotacionam com a confirmação do Heaven.",
      ]],
      ["B", "Setup", "Âncora da Rampa", "Rampa + Secret", "ct>heaven>rampa ; ct>garagem>secret", "M@rampa F@rampa", [
        "Quem está na Rampa joga recuado e usa a molotov para ganhar tempo.",
        "O jogador do Secret escuta a escada e avisa a queda.",
        "Perderam a Rampa: recuem para o Decon e esperem a retomada.",
      ]],
      ["A", "Agressão", "Domínio do Fora", "AWP na Garagem", "ct>garagem ; ct>fora", "S@silo F@fora", [
        "AWP abre da Garagem com flash do companheiro.",
        "Smoke perto do Silo fecha o avanço para o Secret.",
        "Conseguiram o abate, recuem: não troquem no aberto.",
      ]],
      ["B", "Retake", "Retomada B pelo Decon", "Portas + Rampa", "ct>garagem>secret>decon>bombb ; ct>heaven>rampa>bombb", "F@bombb M@bombb", [
        "Três descem pelo Secret e juntam no Decon; um vem pela Rampa para dividir a mira.",
        "Flash pelas portas e entrada em dupla.",
        "Confiram os cantos de trás antes do defuse.",
      ]],
      ["A", "Retake", "Retomada A por Heaven e Main", "De cima e de baixo", "ct>heaven>bomba ; ct>mini>bomba", "F@bomba M@cabana S@rangente", [
        "Heaven limpa de cima enquanto dois entram pelo Main.",
        "Smoke na Rangente e molotov na Cabana isolam o Lobby.",
        "Defuse só com o Lobby coberto.",
      ]],
    ]),
  ],
};
