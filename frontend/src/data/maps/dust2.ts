// Dust II: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const dust2: MapSource = {
  name: "Dust II",
  desc: "Duelo no Fundo, controle do Meio e split para o B.",
  callouts: [
    { id: "tr", name: "Base TR", x: 392, y: 918, zone: "t" },
    { id: "topmeio", name: "Topo Meio", x: 612, y: 650, zone: "m" },
    { id: "meio", name: "Meio", x: 472, y: 560, zone: "m" },
    { id: "xbox", name: "Xbox", x: 470, y: 432, zone: "m" },
    { id: "pmeio", name: "Portas Meio", x: 466, y: 350, zone: "m" },
    { id: "ct", name: "Base CT", x: 625, y: 215, zone: "m" },
    { id: "short", name: "Varanda", x: 600, y: 405, zone: "a" },
    { id: "plong", name: "Casinha", x: 706, y: 615, zone: "a" },
    { id: "pit", name: "Poço", x: 885, y: 640, zone: "a" },
    { id: "long", name: "Fundo / Long", x: 885, y: 400, zone: "a" },
    { id: "carro", name: "Carro", x: 945, y: 275, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 815, y: 178, zone: "a" },
    { id: "ganso", name: "Ganso", x: 862, y: 70, zone: "a" },
    { id: "tunelc", name: "Túnel", x: 125, y: 460, zone: "b" },
    { id: "tunelb", name: "Escuro", x: 360, y: 412, zone: "b" },
    { id: "portab", name: "Porta B", x: 268, y: 240, zone: "b" },
    { id: "janelab", name: "Janela B", x: 292, y: 135, zone: "b" },
    { id: "bombb", name: "Bomb B", x: 212, y: 135, zone: "b" },
    { id: "plat", name: "Plataforma", x: 112, y: 140, zone: "b" },
    { id: "carrob", name: "Carro B", x: 195, y: 300, zone: "b" },
  ],
  sites: {
    A: [[781,139],[848,139],[848,207],[797,207],[797,185],[781,185]],
    B: [[169,82],[218,82],[256,104],[256,174],[169,174]],
  },
  spawns: {
    TR: [[294,874],[350,874],[350,890],[404,890],[404,880],[490,880],[490,957],[294,957]],
    CT: [[574,154],[678,154],[678,259],[574,259]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Execute", "Domínio do Fundo + Execute A", "Controle do Long", "tr>plong>long>bomba", "S@ct F@plong M@pit", [
        "Usem os melhores spawns para correr ao Long com pop-flash na porta.",
        "Limpem o Poço com molotov e travem o ângulo do Bomb A.",
        "Smoke no CT/Cross e subam juntos; 1 fica marcando a Varanda.",
      ]],
      ["A", "Split", "Split A (Long + Varanda)", "Pressiona dois lados", "tr>plong>long>bomba ; tr>meio>short>bomba", "S@ct S@xbox F@short", [
        "3 jogadores dominam o Long e travam o Cross.",
        "Dupla do Meio sobe a Varanda/Short após smoke no Xbox.",
        "Entrem sincronizados no Bomb A para eliminar quem marca o bomb.",
      ]],
      ["A", "Execute", "Execute Rápida Varanda (Cat)", "Anti-AWP no Long", "tr>meio>short>bomba", "S@xbox F@short M@bomba", [
        "Smoke no Xbox para bloquear a visão das Portas do Meio.",
        "Todos sobem a Varanda em fila curta com flash alta.",
        "Entry pula limpando Ninja/Ganso; plant rápido para o Short.",
      ]],
      ["A", "Default", "Default D2 (Controle Escuro)", "Leitura de spawn", "tr>plong ; tr>meio ; ~tr>tunelb", "S@pmeio", [
        "Peguem presença no Escuro, Meio e Casinha do Long.",
        "Busquem o primeiro pick sem forçar entrada.",
        "Definam o lado final baseando-se nas utilitárias gastas pelo CT.",
      ]],
      ["A", "Fake", "Fake B + Execução Long", "Move rotação CT", "~tr>tunelc>bombb ; tr>plong>long>bomba", "S@portab F@tunelc S@ct", [
        "1 jogador joga smoke e flash saindo do Túnel B.",
        "Grupo principal já está pronto no Long.",
        "Após a rotação CT, cruzem o Cross com smoke e plantem no A.",
      ]],
      ["A", "Contact", "Rush Varanda Anti-Eco", "Velocidade total", "tr>meio>short>bomba", "F@short", [
        "Todos direto pela Varanda sem parar no Meio.",
        "Foco em trocar tiro perto e não dar tempo para o AWP do CT.",
      ]],
      ["B", "Split", "Split B pelo Meio (Mid-to-B)", "Pressiona dois lados", "tr>meio>pmeio>portab>bombb ; tr>tunelc>bombb", "S@ct F@pmeio", [
        "Smoke na Base CT e passem pelas portas do Meio em direção à Porta B.",
        "1 ou 2 jogadores ficam quietos no Túnel.",
        "Na call, os dois lados entram no mesmo instante destroçando o âncora.",
      ]],
      ["B", "Contact", "Rush B Padrão (Túnel)", "Clássico explosivo", "tr>tunelc>bombb", "F@tunelc S@portab", [
        "Primeiro jogador sai correndo do Túnel pulando em direção à esquerda.",
        "Pop-flash alta da saída do túnel para cegar o Carro/Plataforma.",
        "Smoke na Porta B para segurar o retake.",
      ]],
      ["B", "Fake", "Fake Long + Volta Túnel B", "Quebra setup 3A", "~tr>plong>long ; tr>tunelb>tunelc>bombb", "F@plong S@ct S@portab", [
        "Façam barulho e flash na Casinha do Long para segurar 3 CTs no A.",
        "Voltem rápido pelo Escuro em direção ao Túnel B.",
        "Explodam no B com 4 jogadores.",
      ]],
      ["B", "Execute", "Execute B Lenta (Crossfire)", "Limpa cada ângulo", "tr>tunelc>bombb", "S@portab S@janelab M@plat F@tunelc", [
        "Smoke na Porta B e na Janela.",
        "Molotov na Plataforma para tirar o esconderijo mais forte.",
        "Entrem em dupla fazendo trade em todos os cantos.",
      ]],
      ["B", "Contact", "Contato Silencioso Escuro", "Surpresa sem som", "tr>tunelb>tunelc>bombb", "F@bombb", [
        "Subam o Escuro no Shift e juntem todos no Túnel.",
        "Sem jogar utilitária antes do contato, saiam rápido surpreendendo o âncora.",
      ]],
      ["B", "Default", "Default Pressão Portas Meio", "Informações do CT", "tr>meio>pmeio ; ~tr>tunelc", "S@pmeio", [
        "Usem o AWP TR para pegar informação de quantos CTs cruzam para o B.",
        "Se apenas 1 cruzar, preparem Split B rápido pelo Meio.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["A", "Setup", "2 no Fundo, 1 na Varanda", "Padrão A", "ct>bomba>carro ; ct>bomba ; ct>short", "F@plong S@short", [
        "Carro e bomb cruzam a mira no Fundo com flash na Casinha.",
        "Varanda joga com smoke para atrasar a subida.",
        "Perderam o Fundo? Recuem para a Base CT e esperem a rotação.",
      ]],
      ["B", "Setup", "Âncora no Carro B", "1 fixo + Porta B", "ct>portab>carrob ; ct>portab", "M@tunelc S@tunelc", [
        "Âncora no Carro B e apoio na Porta B, prontos para trocar.",
        "Molotov na saída do Túnel ao primeiro som.",
        "Jogador do meio rotaciona pela Porta B, nunca pelo Túnel.",
      ]],
      ["B", "Agressão", "Avanço pelo Escuro", "Corta o split", "ct>pmeio>tunelb", "F@tunelb M@tunelb", [
        "Com smoke TR gasta no Xbox, avancem em dupla no Escuro.",
        "Peguem um abate e voltem para trás das Portas do Meio.",
      ]],
      ["A", "Retake", "Retomada A por CT e Varanda", "Dois ângulos", "ct>bomba ; ct>short>bomba", "S@carro F@bomba M@ganso", [
        "Esperem a dupla da Varanda antes de abrir o bomb.",
        "Molotov no Ganso e smoke no Carro cortam os ângulos longos.",
        "Defuse sob smoke, com alguém segurando o Fundo.",
      ]],
      ["B", "Retake", "Retomada B por Porta e Janela", "Entrada simultânea", "ct>portab>bombb ; ct>janelab>bombb", "F@bombb M@plat S@tunelc", [
        "Um grupo na Porta, outro na Janela; entrem na mesma contagem.",
        "Molotov na Plataforma e flash por cima da porta.",
        "Smoke na saída do Túnel para isolar quem recuou.",
      ]],
    ]),
  ],
};
