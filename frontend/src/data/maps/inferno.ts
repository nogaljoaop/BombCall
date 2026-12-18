// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const inferno: MapData = {
  geometry: `
          <rect x="4" y="54" width="14" height="22" rx="2" class="map-spawn-t"/>
          <rect x="78" y="20" width="16" height="18" rx="2" class="map-spawn-ct"/>
          <!-- Banana -->
          <path d="M16,54 L26,28 L42,18 L48,26 L36,36 L26,56 Z" class="map-wall"/>
          <!-- Bomb B -->
          <rect x="38" y="6" width="28" height="20" rx="2" class="map-wall"/>
          <rect x="44" y="10" width="16" height="12" rx="1.5" class="map-site"/>
          <text x="52" y="16" class="site-watermark">B</text>
          <!-- Meio / Meio Falso / Short -->
          <path d="M18,56 L58,56 L58,68 L18,68 Z" class="map-wall"/>
          <path d="M20,74 L56,74 L56,88 L20,88 Z" class="map-wall"/>
          <!-- Arco / Moto / Biblioteca -->
          <path d="M58,36 L76,36 L76,56 L58,56 Z" class="map-wall"/>
          <!-- Bomb A / Pit -->
          <rect x="66" y="56" width="26" height="24" rx="2" class="map-wall"/>
          <rect x="71" y="60" width="15" height="14" rx="1.5" class="map-site"/>
          <text x="78.5" y="67" class="site-watermark">A</text>
          <rect x="84" y="78" width="12" height="14" rx="1.5" class="map-wall"/>
        `,

  "accent": "#e07a38",
  "bgGrad": "linear-gradient(135deg, #2e1810 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Batalha pela Banana e utilitária pesada no Bomb A.",
  "callouts": [
    [
      "tr",
      "Base TR",
      11,
      65,
      "t"
    ],
    [
      "banana",
      "Banana",
      32,
      34,
      "b"
    ],
    [
      "carro",
      "Carro",
      37,
      25,
      "b"
    ],
    [
      "bombb",
      "Bomb B",
      52,
      16,
      "b"
    ],
    [
      "caixao",
      "Caixão",
      59,
      10,
      "b"
    ],
    [
      "ct",
      "CT",
      84,
      29,
      "m"
    ],
    [
      "ruinas",
      "Ruínas",
      66,
      20,
      "b"
    ],
    [
      "meio",
      "Meio",
      38,
      61,
      "m"
    ],
    [
      "meio2",
      "2º Meio",
      30,
      81,
      "m"
    ],
    [
      "short",
      "Short",
      56,
      61,
      "a"
    ],
    [
      "apes",
      "Xuxa / Apês",
      52,
      82,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      78,
      66,
      "a"
    ],
    [
      "pit",
      "Pit / Areia",
      89,
      85,
      "a"
    ],
    [
      "arco",
      "Arco",
      65,
      42,
      "a"
    ],
    [
      "moto",
      "Moto",
      72,
      48,
      "a"
    ],
    [
      "biblio",
      "Biblioteca",
      86,
      52,
      "a"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Default Controle de Banana + A",
        "type": "Default",
        "meta": "Meta Clássica Inferno",
        "routes": [
          {
            "p": [
              "tr",
              "banana",
              "carro"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio",
              "short"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio2",
              "apes"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "carro"
          },
          {
            "t": "F",
            "c": "banana"
          }
        ],
        "steps": [
          "2 jogadores contestam a Banana cedo com molotov no Carro e flash.",
          "Com a Banana sob controle, 1 segura o avanço enquanto 4 preparam o A.",
          "Dessa forma os CTs não conseguem rotacionar ou flanquear pelas costas."
        ]
      },
      {
        "name": "Execute A (Short + Apês)",
        "type": "Execute",
        "meta": "Padrão de Time",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "short",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio2",
              "apes",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "moto"
          },
          {
            "t": "S",
            "c": "biblio"
          },
          {
            "t": "M",
            "c": "pit"
          },
          {
            "t": "F",
            "c": "short"
          }
        ],
        "steps": [
          "Smokes obrigatórias na Moto e na Biblioteca vindas do Meio/Short.",
          "Jogador do Apês (Xuxa) joga Molotov dentro do Pit.",
          "Pop-flash por cima do telhado do Short: Short e Apês entram no mesmo segundo.",
          "Limpe o Cemitério e plante protegido para o Short."
        ]
      },
      {
        "name": "Split A pelo Arco (Longo)",
        "type": "Split",
        "meta": "Quebra Defesa de Pit",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "arco",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio2",
              "apes",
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
            "c": "biblio"
          },
          {
            "t": "F",
            "c": "arco"
          }
        ],
        "steps": [
          "Smoke no Arco/Meio cedo para cruzar em direção ao Longo.",
          "Smoke no CT ou Biblioteca para isolar o lado esquerdo.",
          "Grupo do Arco pressiona o Bomb de frente enquanto Apês cai no Pit."
        ]
      },
      {
        "name": "Pressão Apês (Xuxa) Lenta",
        "type": "Default",
        "meta": "Anti-AWP no Pit",
        "routes": [
          {
            "p": [
              "tr",
              "meio2",
              "apes",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "pit"
          },
          {
            "t": "F",
            "c": "apes"
          }
        ],
        "steps": [
          "2 jogadores dominam o Apês devagar ouvindo o barulho no boiler/pit.",
          "Troquem utilitária cedo com o marcador do Pit sem se expor.",
          "Quando ele recuar ou queimar a molotov, avancem em dupla com flash."
        ]
      },
      {
        "name": "Fake Banana + Explosão A",
        "type": "Fake",
        "meta": "Puxa 3 CTs para B",
        "routes": [
          {
            "p": [
              "tr",
              "banana",
              "carro"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "meio",
              "short",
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
            "c": "caixao"
          },
          {
            "t": "S",
            "c": "moto"
          }
        ],
        "steps": [
          "2 jogadores fazem festa na Banana: smokes CT + Caixão e flashes.",
          "Os outros 3 ficam no Shift entre Short e Apês.",
          "Após 5 segundos do barulho na Banana, explodam no Bomb A."
        ]
      },
      {
        "name": "Fast Short / Anti-Eco",
        "type": "Contact",
        "meta": "Explosivo",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "short",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "arco"
          },
          {
            "t": "F",
            "c": "short"
          }
        ],
        "steps": [
          "Todos correndo pelo Meio com smoke rápida no Arco.",
          "Entrem pelo Short ignorando o Pit no primeiro momento e plantem rápido.",
          "Foquem em trocar tiro curto no bombsite."
        ]
      }
    ],
    "B": [
      {
        "name": "Execute B Completa (CT + Caixão)",
        "type": "Execute",
        "meta": "Execução Meta Tier-1",
        "routes": [
          {
            "p": [
              "tr",
              "banana",
              "carro",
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
            "c": "caixao"
          },
          {
            "t": "M",
            "c": "bombb"
          },
          {
            "t": "F",
            "c": "carro"
          }
        ],
        "steps": [
          "Controlem a Banana antes dos 1:15 com utilitária.",
          "Alinem as duas smokes perfeitas: CT e Caixão.",
          "Molotov no New Box (ponto escuro) e 2 flashes altas do Carro.",
          "Entrem todos juntos limpando Dark, Fonte e Primeira Caixa."
        ]
      },
      {
        "name": "Rush B Banana (All-in)",
        "type": "Contact",
        "meta": "Quebra Economia",
        "routes": [
          {
            "p": [
              "tr",
              "banana",
              "carro",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "banana"
          },
          {
            "t": "M",
            "c": "carro"
          }
        ],
        "steps": [
          "Sem parar na entrada da Banana: os 5 sobem juntos.",
          "O jogador da frente joga flash para trás; os demais ignoram utilitária CT.",
          "Foco total em trade imediato em cima do âncora do Carro."
        ]
      },
      {
        "name": "Fake A + Re-take Banana",
        "type": "Fake",
        "meta": "Força Rotação pelo CT",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "short"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "banana",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "moto"
          },
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "S",
            "c": "caixao"
          }
        ],
        "steps": [
          "Soltem smoke na Moto e flash no Apês A.",
          "Esperem 15s no fundo da Banana sem fazer barulho.",
          "Reentrem no B quando a dupla CT estiver se deslocando para o A."
        ]
      },
      {
        "name": "Controle Banana + Atraso 30s",
        "type": "Default",
        "meta": "Drena Utilitária CT",
        "routes": [
          {
            "p": [
              "tr",
              "banana",
              "carro"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "carro"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "Briguem pela Banana cedo para queimar smokes e molotovs dos CTs.",
          "Segurem o mapa até faltar 30s sem entregar morte.",
          "No final do round os CTs não terão nada para segurar o plant."
        ]
      },
      {
        "name": "Split B pela Ruína (Pós-Meio)",
        "type": "Split",
        "meta": "Surpresa Avançada",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "arco",
              "ct",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "banana",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "arco"
          },
          {
            "t": "S",
            "c": "caixao"
          }
        ],
        "steps": [
          "1 dupla passa agressivo pelo Arco/CT em direção às Ruínas.",
          "Grupo principal aguarda na Banana até o contato do CT.",
          "Peguem os âncoras de B completamente de costas."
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
              "banana",
              "carro",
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
          "Após as smokes iniciais CT acabarem, andem no Shift até a curva do Carro.",
          "Sem dar som, surpreendam o âncora antes que ele possa pedir suporte."
        ]
      }
    ]
  }
};
