// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const anubis: MapData = {
  geometry: `
          <rect x="38" y="86" width="24" height="10" rx="2" class="map-spawn-t"/>
          <rect x="38" y="6" width="24" height="10" rx="2" class="map-spawn-ct"/>
          <!-- Meio -->
          <path d="M40,34 L60,34 L60,68 L40,68 Z" class="map-wall"/>
          <!-- Canal -->
          <path d="M60,66 L80,66 L80,82 L60,82 Z" class="map-wall"/>
          <!-- Bomb B -->
          <rect x="8" y="12" width="24" height="26" rx="2" class="map-wall"/>
          <rect x="12" y="16" width="16" height="16" rx="1.5" class="map-site"/>
          <text x="20" y="24" class="site-watermark">B</text>
          <!-- Main B -->
          <path d="M8,44 L26,44 L26,76 L8,76 Z" class="map-wall"/>
          <!-- Bomb A -->
          <rect x="68" y="12" width="24" height="26" rx="2" class="map-wall"/>
          <rect x="72" y="16" width="16" height="16" rx="1.5" class="map-site"/>
          <text x="80" y="24" class="site-watermark">A</text>
          <!-- Main A -->
          <path d="M74,44 L92,44 L92,76 L74,76 Z" class="map-wall"/>
        `,

  "accent": "#d99f4c",
  "bgGrad": "linear-gradient(135deg, #2b2312 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Mapa totalmente TR-sided focado no controle de Canal e Meio.",
  "callouts": [
    [
      "tr",
      "Base TR",
      50,
      91,
      "t"
    ],
    [
      "ct",
      "Base CT",
      50,
      11,
      "m"
    ],
    [
      "meio",
      "Meio / Ponte",
      50,
      56,
      "m"
    ],
    [
      "mainb",
      "Main B",
      16,
      62,
      "b"
    ],
    [
      "bombb",
      "Bomb B",
      20,
      24,
      "b"
    ],
    [
      "connb",
      "Conector B",
      34,
      40,
      "b"
    ],
    [
      "canal",
      "Canal / Água",
      68,
      74,
      "a"
    ],
    [
      "maina",
      "Main A",
      84,
      62,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      80,
      24,
      "a"
    ],
    [
      "conna",
      "Conector A",
      64,
      40,
      "a"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Default Canal + Meio",
        "type": "Default",
        "meta": "Meta Anubis TR",
        "routes": [
          {
            "p": [
              "tr",
              "canal",
              "maina"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "meio"
          },
          {
            "t": "M",
            "c": "conna"
          }
        ],
        "steps": [
          "O Canal é o coração do Anubis: dominem a Água cedo com HE e molotov.",
          "Com controle de Canal, você ameaça tanto o A quanto o B."
        ]
      },
      {
        "name": "Execute A Padrão (Main)",
        "type": "Execute",
        "meta": "Smokes Limpas",
        "routes": [
          {
            "p": [
              "tr",
              "canal",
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
            "t": "S",
            "c": "conna"
          },
          {
            "t": "F",
            "c": "maina"
          }
        ],
        "steps": [
          "Smokes no Fundo/CT (Heaven) e no Conector A (Plateau).",
          "Flash saindo do Main A e entrada imediata."
        ]
      },
      {
        "name": "Split A (Meio + Main)",
        "type": "Split",
        "meta": "Tática Mais Forte A",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "conna",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "canal",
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
            "c": "conna"
          }
        ],
        "steps": [
          "Tomem o Meio e entrem pelo Conector A (Câmera).",
          "Grupo do Main aguarda para fechar o bomb pelos dois lados."
        ]
      },
      {
        "name": "Fake B + Volta Canal A",
        "type": "Fake",
        "meta": "Puxa Rotação CT",
        "routes": [
          {
            "p": [
              "tr",
              "mainb",
              "bombb"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "canal",
              "maina",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "connb"
          },
          {
            "t": "F",
            "c": "mainb"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "1 jogador joga utilitária forte no Main B.",
          "Resto do time explode no A pelo Canal."
        ]
      },
      {
        "name": "Rush Main A (Anti-Eco)",
        "type": "Contact",
        "meta": "Velocidade Total",
        "routes": [
          {
            "p": [
              "tr",
              "canal",
              "maina",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "maina"
          }
        ],
        "steps": [
          "Sem parar no Canal, subam todos direto pelo Main A."
        ]
      },
      {
        "name": "Pressão Conector A (Escuro)",
        "type": "Split",
        "meta": "Surpresa",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "conna",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "conna"
          },
          {
            "t": "F",
            "c": "bomba"
          }
        ],
        "steps": [
          "Explosão direta pelo Meio para dentro do Bomb A."
        ]
      }
    ],
    "B": [
      {
        "name": "Execute B Padrão (Main)",
        "type": "Execute",
        "meta": "Alta Taxa de Vitória",
        "routes": [
          {
            "p": [
              "tr",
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
            "t": "S",
            "c": "connb"
          },
          {
            "t": "F",
            "c": "mainb"
          }
        ],
        "steps": [
          "Smokes obrigatórias no CT (Temple) e no Conector B (E-box).",
          "Pop-flash alta saindo do Main B e entrem juntos."
        ]
      },
      {
        "name": "Split B pelo Conector (Água)",
        "type": "Split",
        "meta": "Meta Tier-1",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "connb",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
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
            "c": "connb"
          }
        ],
        "steps": [
          "Dominem o Canal/Meio e entrem no Conector B (E-box).",
          "Fechem o Bomb B simultaneamente com o grupo do Main."
        ]
      },
      {
        "name": "Fake A + Explosão B",
        "type": "Fake",
        "meta": "Engana CT",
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
              "mainb",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "conna"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "1 jogador faz barulho no Main A.",
          "4 jogadores atacam rápido o Main B."
        ]
      },
      {
        "name": "Rush B Main (Explosivo)",
        "type": "Contact",
        "meta": "Quebra Economia",
        "routes": [
          {
            "p": [
              "tr",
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
          "Saída rápida em bloco pelo Main B trocando todas as miras."
        ]
      },
      {
        "name": "Default Pressão Main B",
        "type": "Default",
        "meta": "Pescando Agressão",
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
              "meio"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "connb"
          }
        ],
        "steps": [
          "Trabalhem o Main B devagar buscando o erro do marcador CT."
        ]
      },
      {
        "name": "Contato Silencioso B",
        "type": "Contact",
        "meta": "Sem Utilitária",
        "routes": [
          {
            "p": [
              "tr",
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
          "Entrem no Shift até o arco e surpreendam o âncora sem som."
        ]
      }
    ]
  }
};
