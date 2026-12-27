// Mirage: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const mirage: MapSource = {
  name: "Mirage",
  desc: "Meio decide tudo: abre o split para os dois bombs.",
  callouts: [
    { id: "tr", name: "Base TR", x: 902, y: 372, zone: "t" },
    { id: "topmeio", name: "Topo Meio", x: 712, y: 425, zone: "m" },
    { id: "meio", name: "Meio", x: 560, y: 475, zone: "m" },
    { id: "janela", name: "Janela", x: 408, y: 455, zone: "m" },
    { id: "l", name: "L / Short", x: 480, y: 315, zone: "m" },
    { id: "under", name: "Underpass", x: 512, y: 258, zone: "m" },
    { id: "conn", name: "Conector", x: 514, y: 540, zone: "a" },
    { id: "escada", name: "Escada", x: 553, y: 650, zone: "a" },
    { id: "jungle", name: "Jungle", x: 440, y: 622, zone: "a" },
    { id: "tetris", name: "Tetris", x: 625, y: 668, zone: "a" },
    { id: "rampa", name: "Rampa A", x: 722, y: 650, zone: "a" },
    { id: "sacada", name: "Sacada", x: 657, y: 745, zone: "a" },
    { id: "palacio", name: "Palácio", x: 790, y: 755, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 557, y: 782, zone: "a" },
    { id: "bilheteria", name: "Bilheteria", x: 425, y: 815, zone: "a" },
    { id: "ct", name: "Base CT", x: 325, y: 712, zone: "m" },
    { id: "apes", name: "Apês", x: 392, y: 190, zone: "b" },
    { id: "lixeira", name: "Van", x: 212, y: 222, zone: "b" },
    { id: "bombb", name: "Bomb B", x: 236, y: 288, zone: "b" },
    { id: "banco", name: "Banco", x: 138, y: 278, zone: "b" },
    { id: "mercado", name: "Mercado", x: 240, y: 456, zone: "b" },
  ],
  sites: {
    A: [[521,755],[593,755],[593,810],[521,810]],
    B: [[200,250],[271,250],[271,327],[200,327]],
  },
  spawns: {
    TR: [[867,316],[937,316],[937,422],[867,422]],
    CT: [[303,653],[354,653],[354,775],[307,775],[296,750],[235,750],[235,692],[290,692],[303,680]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Default", "Default Controle de Meio", "Formação 1-3-1", "tr>meio ; tr>rampa ; ~tr>apes", "S@janela M@conn", [
        "1 lurker segura o Apês B em silêncio para negar rotação.",
        "Smoke na Janela da base TR + Molotov no Conector aos 1:40.",
        "2 jogadores dominam Meio buscando pick no L ou Janela.",
        "Com 0:45, reagrupem para Split A (Conector + Rampa/Palácio) ou B.",
      ]],
      ["A", "Execute", "Execute A Padrão (3 Smokes)", "Smokes e entrada junta", "tr>rampa>bomba ; tr>palacio>sacada>bomba", "S@ct S@jungle S@escada F@rampa", [
        "Alinhem as 3 smokes obrigatórias: CT, Jungle e Escada.",
        "Pop-flash alta da Rampa para cegar quem segura Tetris/Default.",
        "Entry sai da Rampa limpando Tetris e Firebox; 2º jogador faz trade.",
        "Jogador do Palácio desce sincronizado punindo quem recuar para o sanduíche.",
      ]],
      ["A", "Split", "Split A pelo Conector (Meio-A)", "Quebra setup duplo", "tr>meio>conn>bomba ; tr>rampa>bomba", "S@janela S@ct F@escada", [
        "Smoke na Janela para tirar a AWP e flash na Escada.",
        "Dupla do Meio sobe o Conector eliminando o marcador da Escada.",
        "Quando o Meio der o contato, grupo da Rampa solta smoke CT e explode junto.",
        "Plant padrão aberto para o Palácio e Conector.",
      ]],
      ["A", "Contact", "Contato Silencioso Palácio", "Surpresa", "tr>palacio>sacada>bomba ; ~tr>rampa", "F@bomba", [
        "Sem nenhuma utilitária cedo: 3 jogadores andam no Shift até o final do Palácio.",
        "1 jogador faz presença passiva na Rampa sem entregar o passo.",
        "Ao primeiro tiro ou flash, os 3 caem juntos do Palácio direto no Bomb.",
        "Garante abates fáceis em setups com 1 jogador avançado na Rampa.",
      ]],
      ["A", "Fake", "Fake B + Execução Rápida A", "Puxa rotação CT", "~tr>apes>bombb ; tr>rampa>bomba ; tr>palacio>sacada>bomba", "S@mercado F@lixeira S@ct", [
        "1 jogador vai no Apês, solta smoke no Mercado e 2 flashes na Van.",
        "Ele faz barulho de passos e atira para forçar rotação do Jungle e da Escada.",
        "Aguardem 5 segundos e estourem no A com 4 jogadores (Rampa + Palácio).",
        "Lurker B corta a rotação pelo L/Meio.",
      ]],
      ["A", "Execute", "Agressão Escada + Palácio", "Dois ângulos", "tr>meio>escada>bomba ; tr>palacio>sacada>bomba", "M@escada S@jungle F@bomba", [
        "1 jogador sobe rápido no Meio e joga molotov/smoke na Escada.",
        "Forcem a defesa CT a se dividir entre Jungle e Default.",
        "A dupla do Palácio limpa o bombsite enquanto o Meio trava o Conector.",
      ]],
      ["B", "Split", "Split B pelo L (Short)", "Pressiona dois lados", "tr>meio>l>bombb ; tr>apes>bombb", "S@janela S@mercado F@l", [
        "Smoke Janela da base TR e subam o Meio limpando o Conector.",
        "2 jogadores dominam o L/Short em direção ao Bomb B.",
        "3 jogadores seguram o Apês esperando o contato do L.",
        "Entrem simultaneamente: L pega o pilar/van de lado e Apês fecha a troca.",
      ]],
      ["B", "Execute", "Execute B Padrão (Mercado)", "Rápida / trade limpo", "tr>apes>bombb", "S@mercado M@lixeira F@bombb", [
        "Smoke na porta do Mercado a partir do Apês.",
        "Molotov na Van para tirar o ângulo mais chato do CT.",
        "2 pop-flashes por cima da saída do Apês.",
        "Entry pula da janela direito limpando o Banco; 2º limpa o Pilar.",
      ]],
      ["B", "Fake", "Fake A + Contact B", "Engana rotação", "~tr>rampa ; tr>apes>bombb", "S@ct S@escada F@rampa", [
        "1 jogador joga 2 smokes (CT e Escada) + flash na Rampa A.",
        "Os outros 4 já estão no Shift na entrada do Apês B.",
        "Quando o âncora B olhar para o mapa/rotacionar, estourem para a Van.",
        "Lurker A segura o Meio para impedir o retake rápido.",
      ]],
      ["B", "Contact", "Rush B Anti-Eco (Full Speed)", "Round anti-eco / pistol", "tr>apes>lixeira>bombb", "F@apes M@lixeira", [
        "Todos correndo juntos sem parar no Apês (evite bloquear o entry).",
        "Flash única no arco para cegar quem segura recuado.",
        "O primeiro a morrer entrega o espaço; os próximos garantem o trade imediato.",
        "Plant rápido para o Apês/Short.",
      ]],
      ["B", "Default", "Default B Lento (Pick na Van)", "Punição de agressão CT", "tr>apes ; ~tr>meio", "M@lixeira S@mercado", [
        "Trabalhem o Apês devagar quebrando a barricada e pescando o jogador da Van.",
        "Se houver smoke/molly no Apês, recuem para o Meio mantendo controle de mapa.",
        "Com 0:35 no relógio, reentrem B aproveitando falta de utilitária CT.",
      ]],
      ["B", "Split", "Lurker Meio + Explosão B", "Corta retake pelo L", "tr>apes>bombb ; tr>meio>l", "S@janela S@mercado F@bombb", [
        "4 jogadores explodem o Apês B com smoke no Mercado.",
        "1 jogador entra silencioso pelo Meio até o L/Short.",
        "Enquanto o CT tenta retomar o Bomb B pelo L, o lurker pega todos de costas.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["A", "Setup", "Triângulo do A", "2 no bomb + Jungle", "ct>jungle ; ct>bilheteria ; ct>tetris", "S@rampa M@palacio", [
        "Jungle cobre Conector e Escada; Bilheteria cruza a mira com ele.",
        "Quem joga no Tetris segura a Rampa com smoke cedo e recua após o primeiro contato.",
        "Molotov na saída do Palácio quando ouvir passos, para ninguém cair junto.",
      ]],
      ["B", "Setup", "Âncora B com Mercado", "1 no bomb + rotação", "ct>mercado ; ct>mercado>banco", "M@apes S@apes", [
        "Âncora joga no Banco e o apoio fica no Mercado, prontos para trocar o abate.",
        "Primeiro barulho no Apês: molotov na saída e recuo de meio segundo.",
        "Não troquem tiro seco: segurem até o Mercado abrir junto.",
      ]],
      ["A", "Agressão", "Domínio do Meio cedo", "Janela + L", "ct>janela ; ct>mercado>l", "S@topmeio F@meio", [
        "Janela abre a mira com flash do Conector logo no início.",
        "Jogador do L avança até ver o Meio e cruza a mira com a Janela.",
        "Com um abate, voltem às posições: a vantagem já é sua.",
      ]],
      ["B", "Retake", "Retomada B por dois lados", "Mercado + L", "ct>mercado>bombb ; ct>conn>l>bombb", "F@bombb M@banco H@lixeira", [
        "Esperem os dois grupos chegarem: Mercado e L entram na mesma contagem.",
        "Flash por cima do bomb e molotov no Banco para tirar o canto forte.",
        "Um limpa a Van enquanto o outro dá cobertura ao defuse.",
      ]],
      ["A", "Retake", "Retomada A por Jungle e CT", "Smoke para o defuse", "ct>jungle>bomba ; ct>bilheteria>bomba", "S@bomba F@palacio M@tetris", [
        "Agrupem no Jungle e na Bilheteria antes de aparecer.",
        "Flash no Palácio e molotov no Tetris limpam os dois pós-plants comuns.",
        "Smoke em cima da bomba e defuse com os outros cobrindo Rampa e Palácio.",
      ]],
    ]),
  ],
};
