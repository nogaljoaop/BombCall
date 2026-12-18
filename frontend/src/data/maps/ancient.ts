// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const ancient: MapData = {
  geometry: `
          <rect x="38" y="86" width="24" height="10" rx="2" class="map-spawn-t"/>
          <rect x="38" y="6" width="24" height="10" rx="2" class="map-spawn-ct"/>
          <!-- Meio -->
          <path d="M40,34 L60,34 L60,68 L40,68 Z" class="map-wall"/>
          <!-- Bomb A -->
          <rect x="8" y="10" width="24" height="28" rx="2" class="map-wall"/>
          <rect x="12" y="14" width="16" height="18" rx="1.5" class="map-site"/>
          <text x="20" y="23" class="site-watermark">A</text>
          <!-- Main A / Donut -->
          <path d="M8,44 L24,44 L24,78 L8,78 Z" class="map-wall"/>
          <path d="M26,32 L40,32 L40,46 L26,46 Z" class="map-wall"/>
          <!-- Bomb B -->
          <rect x="68" y="10" width="24" height="28" rx="2" class="map-wall"/>
          <rect x="72" y="14" width="16" height="18" rx="1.5" class="map-site"/>
          <text x="80" y="23" class="site-watermark">B</text>
          <!-- Rampa B / Cave -->
          <path d="M76,44 L92,44 L92,78 L76,78 Z" class="map-wall"/>
          <path d="M60,38 L76,38 L76,56 L60,56 Z" class="map-wall"/>
        `,

  "accent": "#55a86b",
  "bgGrad": "linear-gradient(135deg, #11241a 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Briga brutal pelo Meio e execuções pesadas de Smoke no B.",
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
      "Meio",
      50,
      54,
      "m"
    ],
    [
      "maina",
      "Main A",
      16,
      62,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      20,
      23,
      "a"
    ],
    [
      "donut",
      "Donut / Templo",
      33,
      39,
      "a"
    ],
    [
      "cave",
      "Caverna / Jaguar",
      68,
      46,
      "b"
    ],
    [
      "rampab",
      "Rampa B",
      84,
      62,
      "b"
    ],
    [
      "bombb",
      "Bomb B",
      80,
      23,
      "b"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Default Controle de Meio",
        "type": "Default",
        "meta": "Padrão Ancient Pro",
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
          },
          {
            "p": [
              "tr",
              "rampab"
            ],
            "fake": true
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "meio"
          },
          {
            "t": "M",
            "c": "donut"
          }
        ],
        "steps": [
          "Briguem pelo Meio com 3 jogadores usando HE e smoke no Red Room.",
          "Com o Meio dominado, você controla tanto o Donut (A) quanto a Caverna (B)."
        ]
      },
      {
        "name": "Execute A Padrão (Main)",
        "type": "Execute",
        "meta": "3 Smokes Limpas",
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
            "c": "ct"
          },
          {
            "t": "S",
            "c": "donut"
          },
          {
            "t": "F",
            "c": "maina"
          }
        ],
        "steps": [
          "Smokes no CT e no Donut saindo da entrada do Main A.",
          "Pop-flash alta por cima da parede do Main.",
          "Entry limpa o fundo/canto escuro e planta protegido."
        ]
      },
      {
        "name": "Split A pelo Donut",
        "type": "Split",
        "meta": "Quebra Defesa de A",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "donut",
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
            "c": "ct"
          },
          {
            "t": "M",
            "c": "donut"
          }
        ],
        "steps": [
          "Tomem o Meio e avancem pelo Donut com molotov e flash.",
          "Grupo do Main aguarda o contato para sair junto."
        ]
      },
      {
        "name": "Fake B + Explosão A",
        "type": "Fake",
        "meta": "Puxa Rotação",
        "routes": [
          {
            "p": [
              "tr",
              "rampab",
              "bombb"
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
            "c": "cave"
          },
          {
            "t": "F",
            "c": "rampab"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "1 jogador faz barulho com utilitária na Rampa B.",
          "O time aguarda calado no Main A e explode após a rotação."
        ]
      },
      {
        "name": "Contato Silencioso Main A",
        "type": "Contact",
        "meta": "Surpresa Sem Som",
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
          "Andem no Shift até a boca do Main A e abram rápido sem smoke antes.",
          "Ideal contra adversários que dependem de utilitária reativa."
        ]
      },
      {
        "name": "Pressão CT (Meio-Templo)",
        "type": "Split",
        "meta": "Corta Retake",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "ct",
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
            "c": "donut"
          },
          {
            "t": "F",
            "c": "ct"
          }
        ],
        "steps": [
          "Avancem pelo Meio em direção ao CT enquanto 2 pressionam o Main.",
          "Peguem os defensores do A presos dentro do site."
        ]
      }
    ],
    "B": [
      {
        "name": "Execute B Padrão (Rampa)",
        "type": "Execute",
        "meta": "Meta Dominante no B",
        "routes": [
          {
            "p": [
              "tr",
              "rampab",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "cave"
          },
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "F",
            "c": "rampab"
          }
        ],
        "steps": [
          "Smokes na Caverna e no Long/Short CT.",
          "Flash por cima da rampa para cegar quem marca o pilar.",
          "Entrem todos juntos limpando o canto direito."
        ]
      },
      {
        "name": "Split B pela Caverna (Cave)",
        "type": "Split",
        "meta": "Pressiona Dois Lados",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "cave",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "rampab",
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
            "c": "cave"
          }
        ],
        "steps": [
          "Dominem o Meio e tomem a Caverna/Jaguar em dupla.",
          "Grupo da Rampa espera o tiro da Caverna para entrar junto."
        ]
      },
      {
        "name": "Rush B Rampa (HE + Flash)",
        "type": "Contact",
        "meta": "Quebra Setup Inicial",
        "routes": [
          {
            "p": [
              "tr",
              "rampab",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "rampab"
          },
          {
            "t": "M",
            "c": "bombb"
          }
        ],
        "steps": [
          "Corram rápido para a Rampa B ignorando o Meio.",
          "Foco total em trocar tiro perto do pilar e plantar rápido."
        ]
      },
      {
        "name": "Fake A + Ataque B",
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
              "rampab",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "donut"
          },
          {
            "t": "S",
            "c": "cave"
          }
        ],
        "steps": [
          "Joguem smoke e flash no Main A com 1 jogador.",
          "Os outros 4 atacam a Rampa B segundos depois."
        ]
      },
      {
        "name": "Default Controle Caverna",
        "type": "Default",
        "meta": "Drena Utilitária",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "cave"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "rampab"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "cave"
          }
        ],
        "steps": [
          "Forcem a defesa do B a gastar todas as molotovs cedo.",
          "Ataquem com 0:35 no relógio."
        ]
      },
      {
        "name": "Contato Silencioso Cave",
        "type": "Contact",
        "meta": "Surpresa Silenciosa",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "cave",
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
          "Sem utilitária na rampa: subam no Shift pela Caverna e entrem juntos."
        ]
      }
    ]
  }
};
