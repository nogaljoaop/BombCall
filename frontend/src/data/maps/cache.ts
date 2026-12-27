// Cache: callouts, bombs, bases e estratégias. Coordenadas em pixels do radar (0 a 1024).
// Depois de mudar callouts ou rotas, rode: node scripts/map-gen/build.mjs
import type { MapSource } from "../types.ts";
import { tactics } from "../tactics.ts";

export const cache: MapSource = {
  name: "Cache",
  desc: "Meio rápido, Squeaky e Main no A, Duto e Main no B.",
  callouts: [
    { id: "tr", name: "Base TR", x: 908, y: 600, zone: "t" },
    { id: "patio", name: "Pátio TR", x: 725, y: 560, zone: "m" },
    { id: "garagem", name: "Garagem", x: 630, y: 560, zone: "m" },
    { id: "meio", name: "Meio", x: 460, y: 545, zone: "m" },
    { id: "conn", name: "Conector", x: 282, y: 570, zone: "m" },
    { id: "highway", name: "Highway", x: 330, y: 455, zone: "a" },
    { id: "ct", name: "Base CT", x: 100, y: 600, zone: "m" },
    { id: "caminhao", name: "Caminhão", x: 196, y: 455, zone: "a" },
    { id: "bomba", name: "Bomb A", x: 320, y: 250, zone: "a" },
    { id: "forklift", name: "Forklift", x: 420, y: 295, zone: "a" },
    { id: "squeaky", name: "Squeaky", x: 475, y: 197, zone: "a" },
    { id: "maina", name: "Main A", x: 484, y: 340, zone: "a" },
    { id: "checkers", name: "Checkers", x: 355, y: 652, zone: "b" },
    { id: "halls", name: "Halls B", x: 593, y: 720, zone: "b" },
    { id: "mainb", name: "Main B", x: 437, y: 730, zone: "b" },
    { id: "bombb", name: "Bomb B", x: 352, y: 845, zone: "b" },
    { id: "arvore", name: "Árvore", x: 212, y: 705, zone: "b" },
  ],
  sites: {
    A: [[290,220],[357,220],[357,326],[290,326]],
    B: [[304,781],[405,781],[405,875],[304,875]],
  },
  spawns: {
    TR: [[858,521],[965,521],[965,671],[853,671],[853,570]],
    CT: [[33,396],[150,396],[150,513],[117,513],[117,520],[147,520],[147,566],[44,566],[44,520],[71,520],[71,513],[33,513]],
  },
  tactics: [
    // Ataque (TR)
    ...tactics("TR", [
      ["A", "Execute", "Execute A Padrão (Main)", "Execução rápida", "tr>maina>bomba", "S@highway S@ct F@maina", [
        "Smokes no Highway e no CT.",
        "Flash saindo do Main A e entrem juntos limpando os cantos.",
      ]],
      ["A", "Split", "Split A (Highway + Main)", "Pressiona dois lados", "tr>meio>highway>bomba ; tr>maina>bomba", "S@conn S@highway", [
        "Tomem o Meio com smoke no Conector.",
        "Subam Highway enquanto o grupo do Main sai junto.",
      ]],
      ["A", "Default", "Default Controle de Meio", "Base da Cache", "tr>meio ; tr>maina", "S@conn", [
        "Dominem o Meio cedo para cortar a rotação rápida entre A e B.",
      ]],
      ["A", "Fake", "Fake B + Explosão A", "Engana CT", "~tr>halls>mainb ; tr>maina>bomba", "S@ct F@mainb", [
        "Utilitária pesada no Main B e ataque imediato no Main A.",
      ]],
      ["A", "Contact", "Rush Squeaky + Main", "Surpresa", "tr>squeaky>bomba ; tr>maina>bomba", "F@bomba", [
        "Quebrem a porta do Squeaky e estourem pelos dois lados ao mesmo tempo.",
      ]],
      ["A", "Contact", "Contato Silencioso Main A", "Shift total", "tr>maina>bomba", "F@bomba", [
        "Andem devagar até o final do Main A e abram sem aviso.",
      ]],
      ["B", "Execute", "Execute B Padrão (Main)", "Smokes e entrada junta", "tr>halls>mainb>bombb", "S@arvore M@bombb F@mainb", [
        "Smoke na Árvore e molotov nos cantos do bomb.",
        "Entrem em fila curta para garantir o trade.",
      ]],
      ["B", "Split", "Split B pelo Meio (Duto)", "Pressiona dois lados", "tr>meio>checkers>bombb ; tr>halls>mainb>bombb", "S@conn F@checkers", [
        "Dominem o Meio e quebrem o duto em direção ao Checkers.",
        "Grupo do Main B espera para entrar junto.",
      ]],
      ["B", "Fake", "Fake A + Ataque B", "Puxa rotação", "~tr>maina ; tr>halls>mainb>bombb", "S@highway S@arvore", [
        "1 jogador faz barulho no Main A enquanto os 4 explodem no B.",
      ]],
      ["B", "Contact", "Rush B Halls (Anti-Eco)", "Velocidade", "tr>halls>mainb>bombb", "F@mainb", [
        "Todos correndo direto pelo Halls B para atropelar o âncora.",
      ]],
      ["B", "Default", "Default Controle Checkers", "Drena utilitária", "tr>mainb ; tr>meio>checkers", "M@checkers", [
        "Trabalhem o Checkers devagar antes de decidir a entrada.",
      ]],
      ["B", "Contact", "Contato Silencioso B", "Shift", "tr>halls>mainb>bombb", "F@bombb", [
        "Andem no Shift até a boca do Main B e saiam rápido com flash.",
      ]],
    ]),
    // Defesa (CT)
    ...tactics("CT", [
      ["A", "Setup", "Forklift + Caminhão", "Segura Main e Squeaky", "ct>caminhao ; ct>bomba>forklift", "M@maina S@squeaky", [
        "Forklift escuta a porta do Squeaky; Caminhão cobre o Main A.",
        "Molotov no Main A corta o rush.",
        "Porta azul quebrada é o sinal para pedir rotação.",
      ]],
      ["B", "Setup", "Árvore + Checkers", "Cruzado no B", "ct>arvore ; ct>arvore>checkers", "M@mainb S@mainb", [
        "Checkers segura o Duto e ouve o Meio; Árvore cobre a saída do Main B.",
        "Smoke no Main B atrasa a execução.",
        "Recuem para a Árvore se o Duto quebrar.",
      ]],
      ["A", "Agressão", "Meio com Highway", "Primeiro abate", "ct>highway>meio", "F@garagem S@garagem", [
        "Highway abre com flash na saída da Garagem.",
        "Smoke na Garagem se o TR responder com AWP.",
        "Com o abate, voltem ao Highway e segurem a rotação.",
      ]],
      ["B", "Retake", "Retomada B por Árvore e Duto", "Dois lados", "ct>arvore>bombb ; ct>conn>meio>checkers>bombb", "F@bombb M@mainb", [
        "Dois entram pela Árvore e um chega pelo Checkers.",
        "Molotov no Main B isola quem saiu do bomb.",
        "Defuse com smoke se restar só um TR.",
      ]],
      ["A", "Retake", "Retomada A por Highway e Caminhão", "Abre o bomb", "ct>caminhao>bomba ; ct>highway>bomba", "S@maina F@bomba M@forklift", [
        "Smoke no Main A e molotov no Forklift.",
        "Highway e Caminhão abrem juntos.",
        "Confiram o Squeaky antes de encostar na bomba.",
      ]],
    ]),
  ],
};
