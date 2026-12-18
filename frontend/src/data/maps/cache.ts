// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const cache: MapData = {
  geometry: `
          <rect x="84" y="38" width="12" height="24" rx="2" class="map-spawn-t"/>
          <rect x="4" y="38" width="12" height="24" rx="2" class="map-spawn-ct"/>
          <!-- Meio -->
          <path d="M32,40 L70,40 L70,60 L32,60 Z" class="map-wall"/>
          <!-- Bomb A / Main A -->
          <rect x="14" y="8" width="26" height="24" rx="2" class="map-wall"/>
          <rect x="18" y="12" width="16" height="16" rx="1.5" class="map-site"/>
          <text x="26" y="20" class="site-watermark">A</text>
          <path d="M40,10 L76,10 L76,24 L40,24 Z" class="map-wall"/>
          <!-- Bomb B / Halls B -->
          <rect x="14" y="68" width="26" height="24" rx="2" class="map-wall"/>
          <rect x="18" y="72" width="16" height="16" rx="1.5" class="map-site"/>
          <text x="26" y="80" class="site-watermark">B</text>
          <path d="M40,76 L76,76 L76,90 L40,90 Z" class="map-wall"/>
        `,

  "accent": "#72a684",
  "bgGrad": "linear-gradient(135deg, #132119 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Mapa simétrico de domínio de Meio e execuções rápidas.",
  "callouts": [
    [
      "tr",
      "Base TR",
      90,
      50,
      "t"
    ],
    [
      "ct",
      "Base CT",
      10,
      50,
      "m"
    ],
    [
      "maina",
      "Main A",
      64,
      15,
      "a"
    ],
    [
      "squeaky",
      "Squeaky",
      48,
      28,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      26,
      20,
      "a"
    ],
    [
      "highway",
      "Highway",
      30,
      36,
      "a"
    ],
    [
      "meio",
      "Meio",
      58,
      50,
      "m"
    ],
    [
      "conn",
      "Conector",
      38,
      50,
      "m"
    ],
    [
      "halls",
      "Halls B",
      72,
      82,
      "b"
    ],
    [
      "mainb",
      "Main B",
      50,
      84,
      "b"
    ],
    [
      "bombb",
      "Bomb B",
      26,
      80,
      "b"
    ],
    [
      "checkers",
      "Checkers",
      36,
      66,
      "b"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Execute A Padrão (Main)",
        "type": "Execute",
        "meta": "Execução Rápida",
        "routes": [
          {
            "p": [
              "tr",
              "maina",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "highway"
          },
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "F",
            "c": "maina"
          }
        ],
        "steps": [
          "Smokes no Highway e no CT (Forklift/Truck).",
          "Flash saindo do Main A e entrem juntos limpando os cantos."
        ]
      },
      {
        "name": "Split A (Meio + Squeaky)",
        "type": "Split",
        "meta": "Pressiona Dois Lados",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "highway",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "maina",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "conn"
          },
          {
            "t": "S",
            "c": "highway"
          }
        ],
        "steps": [
          "Tomem o Meio com smoke no Conector.",
          "Subam Highway enquanto o grupo do Main sai junto."
        ]
      },
      {
        "name": "Default Controle de Meio",
        "type": "Default",
        "meta": "Base Tática Cache",
        "routes": [
          {
            "p": [
              "tr",
              "meio"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "maina"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "conn"
          }
        ],
        "steps": [
          "Dominem o Meio cedo para cortar a rotação rápida entre A e B."
        ]
      },
      {
        "name": "Fake B + Explosão A",
        "type": "Fake",
        "meta": "Engana CT",
        "routes": [
          {
            "p": [
              "tr",
              "halls",
              "mainb"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "maina",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "F",
            "c": "mainb"
          }
        ],
        "steps": [
          "Utilitária pesada no Halls B e ataque imediato no Main A."
        ]
      },
      {
        "name": "Rush Squeaky + Main",
        "type": "Contact",
        "meta": "Surpresa",
        "routes": [
          {
            "p": [
              "tr",
              "squeaky",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "maina",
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
          "Quebrem a porta do Squeaky e estourem pelos dois lados ao mesmo tempo."
        ]
      },
      {
        "name": "Contato Silencioso Main A",
        "type": "Contact",
        "meta": "Shift Total",
        "routes": [
          {
            "p": [
              "tr",
              "maina",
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
          "Andem devagar até o final do Main A e abram sem aviso."
        ]
      }
    ],
    "B": [
      {
        "name": "Execute B Padrão (Main)",
        "type": "Execute",
        "meta": "Clássico Cache",
        "routes": [
          {
            "p": [
              "tr",
              "halls",
              "mainb",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "M",
            "c": "bombb"
          },
          {
            "t": "F",
            "c": "mainb"
          }
        ],
        "steps": [
          "Smoke no CT (Heaven/Tree) e molotov nos cantos do bomb.",
          "Entrem em fila curta para garantir o trade."
        ]
      },
      {
        "name": "Split B pelo Meio (Vents)",
        "type": "Split",
        "meta": "Tática Mais Forte B",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "checkers",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "halls",
              "mainb",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "conn"
          },
          {
            "t": "F",
            "c": "checkers"
          }
        ],
        "steps": [
          "Dominem o Meio e quebrem o duto em direção ao Checkers.",
          "Grupo do Main B espera para entrar junto."
        ]
      },
      {
        "name": "Fake A + Ataque B",
        "type": "Fake",
        "meta": "Puxa Rotação",
        "routes": [
          {
            "p": [
              "tr",
              "maina"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "halls",
              "mainb",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "highway"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "1 jogador faz barulho no Main A enquanto os 4 explodem no B."
        ]
      },
      {
        "name": "Rush B Halls (Anti-Eco)",
        "type": "Contact",
        "meta": "Velocidade",
        "routes": [
          {
            "p": [
              "tr",
              "halls",
              "mainb",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "mainb"
          }
        ],
        "steps": [
          "Todos correndo direto pelo Halls B para atropelar o âncora."
        ]
      },
      {
        "name": "Default Controle Checkers",
        "type": "Default",
        "meta": "Drena Utilitária",
        "routes": [
          {
            "p": [
              "tr",
              "mainb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "checkers"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "checkers"
          }
        ],
        "steps": [
          "Trabalhem o Checkers devagar antes de decidir a entrada."
        ]
      },
      {
        "name": "Contato Silencioso B",
        "type": "Contact",
        "meta": "Shift",
        "routes": [
          {
            "p": [
              "tr",
              "halls",
              "mainb",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "bombb"
          }
        ],
        "steps": [
          "Andem no Shift até a boca do Main B e saiam rápido com flash."
        ]
      }
    ]
  }
};
