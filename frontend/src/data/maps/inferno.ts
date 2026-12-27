// Inferno: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const inferno: MapSource = {
  name: "Inferno",
  desc: "A Banana manda no round; no A, a utilitária decide a entrada.",
  callouts: [
    { id: "tr", name: "Base TR", x: 100, y: 690, zone: "t" },
    { id: "banana", name: "Banana", x: 462, y: 505, zone: "b" },
    { id: "carro", name: "Carro", x: 532, y: 378, zone: "b" },
    { id: "bombb", name: "Bomb B", x: 498, y: 238, zone: "b" },
    { id: "caixao", name: "Caixão", x: 535, y: 140, zone: "b" },
    { id: "escuro", name: "Escuro", x: 437, y: 270, zone: "b" },
    { id: "ruinas", name: "Construção", x: 655, y: 142, zone: "b" },
    { id: "ct", name: "Base CT", x: 915, y: 355, zone: "m" },
    { id: "arco", name: "Arco", x: 797, y: 500, zone: "m" },
    { id: "meio", name: "Meio", x: 545, y: 668, zone: "m" },
    { id: "meio2", name: "2º Meio", x: 530, y: 803, zone: "m" },
    { id: "moto", name: "Moto", x: 718, y: 560, zone: "a" },
    // O id continua "longo" para as mortes já salvas ali aparecerem no Nip.
    { id: "longo", name: "Nip", x: 800, y: 560, zone: "a" },
    { id: "biblio", name: "Biblioteca", x: 925, y: 497, zone: "a" },
    { id: "short", name: "Short", x: 712, y: 728, zone: "a" },
    { id: "xuxa", name: "Xuxa", x: 775, y: 783, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 828, y: 715, zone: "a" },
    { id: "cemiterio", name: "Cemitério", x: 905, y: 735, zone: "a" },
    { id: "apes", name: "Apês", x: 735, y: 853, zone: "a" },
    { id: "sacada", name: "Sacada", x: 851, y: 832, zone: "a" },
    { id: "pit", name: "Pit", x: 915, y: 860, zone: "a" },
  ],
  sites: {
    A: [[794,640],[868,640],[868,753],[794,753]],
    B: [[466,180],[530,180],[543,193],[543,255],[530,268],[466,268],[453,255],[453,193]],
  },
  spawns: {
    TR: [[71,652],[84,652],[84,640],[106,622],[130,629],[130,740],[71,740]],
    CT: [[889,290],[946,290],[946,360],[940,398],[925,430],[889,430]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Default", "Default Controle de Banana + A", "Banana primeiro", "tr>banana>carro ; tr>meio>short ; tr>meio2>apes", "M@carro F@banana", [
        "2 jogadores contestam a Banana cedo com molotov no Carro e flash.",
        "Com a Banana sob controle, 1 segura o avanço enquanto 4 preparam o A.",
        "Dessa forma os CTs não conseguem rotacionar ou flanquear pelas costas.",
      ]],
      ["A", "Execute", "Execute A (Short + Apês)", "Padrão de time", "tr>meio>short>xuxa>bomba ; tr>meio2>apes>sacada>bomba", "S@moto S@biblio M@pit F@short", [
        "Smokes obrigatórias na Moto e na Biblioteca vindas do Meio/Short.",
        "Jogador do Apês joga Molotov dentro do Pit.",
        "Pop-flash por cima do telhado do Short: Short e Apês entram no mesmo segundo.",
        "Limpem o Cemitério e plantem protegidos para o Short.",
      ]],
      ["A", "Split", "Split A pelo Nip", "Quebra defesa de Pit", "tr>meio>moto>longo>bomba ; tr>meio2>apes>sacada>bomba", "S@ct S@biblio S@arco", [
        "Smoke no Arco cedo para cruzar do Meio até o Nip.",
        "Smoke no CT ou Biblioteca para isolar o lado esquerdo.",
        "Grupo do Nip pressiona o Bomb de frente enquanto Apês cai no Pit.",
      ]],
      ["A", "Default", "Pressão lenta no Apês", "Anti-AWP no Pit", "tr>meio2>apes>sacada>bomba", "M@pit F@apes", [
        "2 jogadores dominam o Apês devagar ouvindo o barulho no boiler/pit.",
        "Troquem utilitária cedo com o marcador do Pit sem se expor.",
        "Quando ele recuar ou queimar a molotov, avancem em dupla com flash.",
      ]],
      ["A", "Fake", "Fake Banana + Explosão A", "Puxa 3 CTs para B", "~tr>banana>carro ; tr>meio>short>xuxa>bomba", "S@ct S@caixao F@banana S@moto", [
        "2 jogadores fazem festa na Banana: smokes CT + Caixão e flashes.",
        "Os outros 3 ficam no Shift entre Short e Apês.",
        "Após 5 segundos do barulho na Banana, explodam no Bomb A.",
      ]],
      ["A", "Contact", "Fast Short / Anti-Eco", "Explosivo", "tr>meio>short>xuxa>bomba", "S@arco F@short", [
        "Todos correndo pelo Meio com smoke rápida no Arco.",
        "Entrem pela Xuxa ignorando o Pit no primeiro momento e plantem rápido.",
        "Foquem em trocar tiro curto no bombsite.",
      ]],
      ["B", "Execute", "Execute B Completa (CT + Caixão)", "Utilitária completa", "tr>banana>carro>bombb", "S@ct S@caixao M@escuro F@carro", [
        "Controlem a Banana antes dos 1:15 com utilitária.",
        "Alinhem as duas smokes perfeitas: CT e Caixão.",
        "Molotov no Escuro e 2 flashes altas do Carro.",
        "Entrem todos juntos limpando Escuro, fonte e primeira caixa.",
      ]],
      ["B", "Contact", "Rush B Banana (All-in)", "Quebra economia", "tr>banana>carro>bombb", "F@banana M@carro", [
        "Sem parar na entrada da Banana: os 5 sobem juntos.",
        "O jogador da frente joga flash para trás; os demais ignoram utilitária CT.",
        "Foco total em trade imediato em cima do âncora do Carro.",
      ]],
      ["B", "Fake", "Fake A + volta na Banana", "Força rotação pelo CT", "~tr>meio>short ; tr>banana>bombb", "S@moto S@ct S@caixao F@apes", [
        "Soltem smoke na Moto e flash no Apês.",
        "Esperem 15s no fundo da Banana sem fazer barulho.",
        "Reentrem no B quando a dupla CT estiver se deslocando para o A.",
      ]],
      ["B", "Default", "Controle Banana + Atraso 30s", "Drena utilitária CT", "tr>banana>carro", "M@carro S@ct", [
        "Briguem pela Banana cedo para queimar smokes e molotovs dos CTs.",
        "Segurem o mapa até faltar 30s sem entregar morte.",
        "No final do round os CTs não terão nada para segurar o plant.",
      ]],
      ["B", "Split", "Split B pela Construção (Pós-Meio)", "Surpresa avançada", "tr>meio>arco>ct>ruinas>bombb ; tr>banana>bombb", "S@arco S@caixao", [
        "1 dupla passa agressivo pelo Arco/CT em direção à Construção.",
        "Grupo principal aguarda na Banana até o contato do CT.",
        "Peguem os âncoras de B completamente de costas.",
      ]],
      ["B", "Contact", "Contato Silencioso B", "Sem utilitária", "tr>banana>carro>bombb", "F@bombb", [
        "Após as smokes iniciais CT acabarem, andem no Shift até a curva do Carro.",
        "Sem dar som, surpreendam o âncora antes que ele possa pedir suporte.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["B", "Setup", "Controle da Banana", "2 no B, briga cedo", "ct>ruinas>bombb>carro ; ct>ruinas>caixao", "M@banana H@banana S@carro", [
        "Molotov e HE na Banana nos primeiros segundos para frear o avanço.",
        "Se perder a disputa, smoke no Carro e recuo para o bomb.",
        "Um no Caixão e outro no Escuro: nunca os dois no mesmo ângulo.",
      ]],
      ["A", "Setup", "Pit + Biblioteca", "Cruzado no A", "ct>arco>longo>pit ; ct>biblio", "M@short S@meio", [
        "Pit segura Apês e Short; Biblioteca cobre o Nip e a troca.",
        "Smoke no Meio aos 1:30 para atrasar a informação do TR.",
        "Molotov no Short assim que ouvir o grupo subir.",
      ]],
      ["A", "Agressão", "Avanço no Apês", "Pega o lurker", "ct>arco>moto>short>apes", "F@apes", [
        "Dupla passa pelo Short e entra no Apês por trás, com flash.",
        "Se não houver ninguém, voltem em até 10 segundos.",
      ]],
      ["B", "Retake", "Retomada B por CT e Banana", "Fecha a saída", "ct>ruinas>bombb ; ct>arco>meio>banana>bombb", "S@escuro F@bombb M@caixao", [
        "Três entram pela Construção e um dá a volta pelo Meio para cortar a Banana.",
        "Molotov no Caixão e flash alta sobre a fonte.",
        "Quem vem da Banana aperta só depois do primeiro contato.",
      ]],
      ["A", "Retake", "Retomada A pelo Nip", "Pit primeiro", "ct>arco>longo>bomba ; ct>biblio>cemiterio", "M@pit F@bomba S@short", [
        "Limpem o Cemitério e o Nip antes de olhar para o bomb.",
        "Molotov no Pit: é o pós-plant mais comum.",
        "Smoke no Short isola quem joga recuado e libera o defuse.",
      ]],
    ]),
  ],
};
