// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const nuke: MapData = {
  geometry: `
          <rect x="4" y="42" width="14" height="20" rx="2" class="map-spawn-t"/>
          <rect x="82" y="34" width="14" height="20" rx="2" class="map-spawn-ct"/>
          <!-- Lobby / Rampa / Cabana -->
          <path d="M18,38 L44,38 L44,64 L18,64 Z" class="map-wall"/>
          <!-- Fora -->
          <path d="M24,10 L82,10 L82,26 L24,26 Z" class="map-wall"/>
          <!-- Bomb A -->
          <rect x="52" y="36" width="28" height="26" rx="2" class="map-wall"/>
          <rect x="58" y="42" width="16" height="14" rx="1.5" class="map-site"/>
          <text x="66" y="49" class="site-watermark">A</text>
          <!-- Rampa / Bomb B -->
          <path d="M36,68 L54,68 L54,90 L36,90 Z" class="map-wall"/>
          <rect x="56" y="70" width="28" height="24" rx="2" class="map-wall"/>
          <rect x="62" y="74" width="16" height="14" rx="1.5" class="map-site"/>
          <text x="70" y="81" class="site-watermark">B</text>
        `,

  "accent": "#5ba4cf",
  "bgGrad": "linear-gradient(135deg, #102030 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Mapa vertical de domínio de Fora e explosões no Lobby.",
  "callouts": [
    [
      "tr",
      "Base TR",
      11,
      52,
      "t"
    ],
    [
      "lobby",
      "Lobby",
      28,
      50,
      "m"
    ],
    [
      "rampa",
      "Rampa",
      44,
      78,
      "b"
    ],
    [
      "bombb",
      "Bomb B (Sub)",
      70,
      82,
      "b"
    ],
    [
      "cabana",
      "Cabana / Hut",
      44,
      54,
      "a"
    ],
    [
      "rangente",
      "Rangente",
      45,
      38,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      66,
      49,
      "a"
    ],
    [
      "fora",
      "Fora / Yard",
      46,
      17,
      "m"
    ],
    [
      "secret",
      "Secret",
      74,
      17,
      "b"
    ],
    [
      "heaven",
      "Heaven",
      87,
      42,
      "a"
    ],
    [
      "ct",
      "Mini / Main",
      62,
      28,
      "m"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Execute A Padrão (Hut + Rangente)",
        "type": "Execute",
        "meta": "Explosão Clássica Lobby",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "cabana",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "lobby",
              "rangente",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "cabana"
          },
          {
            "t": "F",
            "c": "rangente"
          },
          {
            "t": "S",
            "c": "heaven"
          }
        ],
        "steps": [
          "Molotov dentro do Hut/Cabana e abram a Porta Rangente com HE/Tiro.",
          "Joguem flash saindo do Lobby para cegar quem segura atrás da nave.",
          "1 jogador entra pela Cabana olhando o Heaven; o resto sai da Rangente."
        ]
      },
      {
        "name": "Parede de Smokes Fora + A",
        "type": "Split",
        "meta": "Meta Astralis / Vitality",
        "routes": [
          {
            "p": [
              "tr",
              "fora",
              "ct",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "lobby",
              "cabana",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "fora"
          },
          {
            "t": "S",
            "c": "heaven"
          },
          {
            "t": "F",
            "c": "ct"
          }
        ],
        "steps": [
          "Alinhem a parede de smokes no Fora para cortar a visão da Garagem/Mini.",
          "1 ou 2 entram pelo Mini/Main para flanquear o Bomb A.",
          "Ao mesmo tempo o Lobby explode pela Cabana e Rangente."
        ]
      },
      {
        "name": "Default Controle de Fora",
        "type": "Default",
        "meta": "Obrigatório no Nuke",
        "routes": [
          {
            "p": [
              "tr",
              "fora"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "lobby"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "fora"
          },
          {
            "t": "M",
            "c": "rampa"
          }
        ],
        "steps": [
          "Negue informação fora com smokes cedo.",
          "Pescando o marcador do Fora ou da Rampa, defina o site."
        ]
      },
      {
        "name": "Fake Rampa + Explosão A",
        "type": "Fake",
        "meta": "Puxa Âncora do A",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "rampa"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "lobby",
              "rangente",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "rampa"
          },
          {
            "t": "F",
            "c": "rampa"
          },
          {
            "t": "S",
            "c": "heaven"
          }
        ],
        "steps": [
          "Solte utilitária pesada na Rampa fazendo muito barulho.",
          "Recuem em segundos para o Lobby e estourem pela Rangente."
        ]
      },
      {
        "name": "Rush Rangente Rápido",
        "type": "Contact",
        "meta": "Round Forçado / Surpresa",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "rangente",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "bomba"
          }
        ],
        "steps": [
          "Quebrem a porta com HE e saiam todos juntos pulando para o lado esquerdo.",
          "Limpem o Heaven depois de plantar rápido no Bomb A."
        ]
      },
      {
        "name": "Pressão Heaven + Lobby",
        "type": "Split",
        "meta": "Corta a Rotação Superior",
        "routes": [
          {
            "p": [
              "tr",
              "fora",
              "heaven",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "lobby",
              "cabana",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "fora"
          },
          {
            "t": "M",
            "c": "heaven"
          }
        ],
        "steps": [
          "Dupla do Fora sobe as escadas externas pressionando o Heaven.",
          "Quando tirarem o jogador de cima, o Lobby entra livre no A."
        ]
      }
    ],
    "B": [
      {
        "name": "Secret (Parede de Smokes)",
        "type": "Execute",
        "meta": "Tática Mais Usada no Pro",
        "routes": [
          {
            "p": [
              "tr",
              "fora",
              "secret",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "fora"
          },
          {
            "t": "S",
            "c": "secret"
          },
          {
            "t": "F",
            "c": "bombb"
          }
        ],
        "steps": [
          "Façam a parede de smokes clássica no Fora.",
          "Desçam em silêncio pela escada do Secret até o subsolo.",
          "1 jogador fica no Lobby ouvindo a rotação da Rampa."
        ]
      },
      {
        "name": "Execute Rampa Direta",
        "type": "Execute",
        "meta": "Força Controle do B",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "rampa",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "rampa"
          },
          {
            "t": "F",
            "c": "rampa"
          },
          {
            "t": "S",
            "c": "bombb"
          }
        ],
        "steps": [
          "Molotov no fundo da Rampa para tirar a mira cravada.",
          "2 flashes altas saindo do rádio/lobby.",
          "Entrem juntos descendo a rampa em direção ao Bomb B."
        ]
      },
      {
        "name": "Split B (Secret + Rampa)",
        "type": "Split",
        "meta": "Impossível de Segurar",
        "routes": [
          {
            "p": [
              "tr",
              "fora",
              "secret",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "lobby",
              "rampa",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "fora"
          },
          {
            "t": "F",
            "c": "rampa"
          }
        ],
        "steps": [
          "3 jogadores descem pelo Secret via parede de smokes.",
          "2 jogadores aguardam na entrada da Rampa.",
          "Fechem o Bomb B simultaneamente pelos dois acessos."
        ]
      },
      {
        "name": "Fake A + Rampa",
        "type": "Fake",
        "meta": "Puxa Rotação para Cima",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "cabana"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "lobby",
              "rampa",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "cabana"
          },
          {
            "t": "F",
            "c": "bomba"
          },
          {
            "t": "M",
            "c": "rampa"
          }
        ],
        "steps": [
          "Soltem flash e smoke na Cabana e Rangente.",
          "Esperem 4 segundos e desçam todos pela Rampa para o B."
        ]
      },
      {
        "name": "Rush Rampa Anti-Eco",
        "type": "Contact",
        "meta": "Pressiona Sem Parar",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "rampa",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "rampa"
          }
        ],
        "steps": [
          "Corram direto pela Rampa sem dar tempo do CT descer da Cabana.",
          "Plantem rápido perto das portas duplas."
        ]
      },
      {
        "name": "Vent Drop (Queda Duto) + Rampa",
        "type": "Split",
        "meta": "Jogada Plástico Pro",
        "routes": [
          {
            "p": [
              "tr",
              "lobby",
              "bomba",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "lobby",
              "rampa",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "heaven"
          },
          {
            "t": "F",
            "c": "bomba"
          }
        ],
        "steps": [
          "Entrem rápido no A, quebrem o duto e caiam direto no B.",
          "Sincronizem com um companheiro descendo pela Rampa."
        ]
      }
    ]
  }
};
