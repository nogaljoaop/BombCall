// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const dust2: MapData = {
  geometry: `
          <rect x="34" y="84" width="28" height="12" rx="2" class="map-spawn-t"/>
          <rect x="46" y="6" width="20" height="12" rx="2" class="map-spawn-ct"/>
          <!-- Long A -->
          <path d="M62,74 L92,74 L92,26 L76,26 L76,62 L62,62 Z" class="map-wall"/>
          <!-- Bomb A -->
          <rect x="68" y="8" width="24" height="22" rx="2" class="map-wall"/>
          <rect x="73" y="12" width="14" height="14" rx="1.5" class="map-site"/>
          <text x="80" y="19" class="site-watermark">A</text>
          <!-- Meio e Short -->
          <path d="M42,26 L56,26 L56,74 L42,74 Z" class="map-wall"/>
          <path d="M56,34 L70,34 L70,46 L56,46 Z" class="map-wall"/>
          <!-- Túnel B -->
          <path d="M8,44 L36,44 L36,64 L8,64 Z" class="map-wall"/>
          <!-- Bomb B -->
          <rect x="8" y="8" width="24" height="26" rx="2" class="map-wall"/>
          <rect x="12" y="12" width="16" height="16" rx="1.5" class="map-site"/>
          <text x="20" y="20" class="site-watermark">B</text>
        `,

  "accent": "#d6a44b",
  "bgGrad": "linear-gradient(135deg, #2a2114 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Duelos de mira no Long, controle de Meio e splits B.",
  "callouts": [
    [
      "tr",
      "Base TR",
      48,
      90,
      "t"
    ],
    [
      "plong",
      "Casinha / Long",
      72,
      72,
      "a"
    ],
    [
      "long",
      "Fundo / Long",
      85,
      50,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      80,
      19,
      "a"
    ],
    [
      "short",
      "Varanda / Short",
      63,
      38,
      "a"
    ],
    [
      "meio",
      "Meio",
      49,
      54,
      "m"
    ],
    [
      "pmeio",
      "Portas Meio",
      49,
      32,
      "m"
    ],
    [
      "tunelc",
      "Túnel Cima",
      18,
      49,
      "b"
    ],
    [
      "tunelb",
      "Escuro Baixo",
      31,
      56,
      "m"
    ],
    [
      "bombb",
      "Bomb B",
      20,
      19,
      "b"
    ],
    [
      "portab",
      "Porta B",
      34,
      24,
      "b"
    ],
    [
      "ct",
      "Base CT",
      56,
      12,
      "m"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Domínio Long + Execute A",
        "type": "Execute",
        "meta": "Meta Obrigatória D2",
        "routes": [
          {
            "p": [
              "tr",
              "plong",
              "long",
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
            "c": "plong"
          },
          {
            "t": "M",
            "c": "long"
          }
        ],
        "steps": [
          "Use os melhores spawns para correr ao Long com pop-flash na porta.",
          "Limpem o Pit e travem o ângulo do Bomb A.",
          "Smoke no CT/Cross e subam juntos; 1 fica marcando a Varanda."
        ]
      },
      {
        "name": "Split A (Long + Varanda)",
        "type": "Split",
        "meta": "Pressiona Dois Lados",
        "routes": [
          {
            "p": [
              "tr",
              "plong",
              "long",
              "bomba"
            ],
            "fake": false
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
            "c": "pmeio"
          },
          {
            "t": "F",
            "c": "short"
          }
        ],
        "steps": [
          "3 jogadores dominam o Long e travam o Cross.",
          "Dupla do Meio sobe a Varanda/Short após smoke no CT Meio (Xbox).",
          "Entrem sincronizados no Bomb A para eliminar o marcador do Ramp/Default."
        ]
      },
      {
        "name": "Execute Rápida Varanda (Cat)",
        "type": "Execute",
        "meta": "Anti-AWP no Long",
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
            "c": "pmeio"
          },
          {
            "t": "F",
            "c": "short"
          },
          {
            "t": "M",
            "c": "bomba"
          }
        ],
        "steps": [
          "Smoke na Xbox para bloquear a visão da porta do Meio.",
          "Todos sobem a Varanda em fila curta com flash alta.",
          "Entry pula limpando Ninja/Goose; plant rápido para o Short."
        ]
      },
      {
        "name": "Default D2 (Controle Escuro)",
        "type": "Default",
        "meta": "Leitura de Spawn",
        "routes": [
          {
            "p": [
              "tr",
              "plong"
            ],
            "fake": false
          },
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
              "tunelb"
            ],
            "fake": true
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "pmeio"
          }
        ],
        "steps": [
          "Peguem presença no Escuro Baixo, Meio e Casinha do Long.",
          "Busquem o primeiro pick sem forçar entrada.",
          "Definam o lado final baseando-se nas utilitárias gastas pelo CT."
        ]
      },
      {
        "name": "Fake B + Execução Long",
        "type": "Fake",
        "meta": "Move Rotação CT",
        "routes": [
          {
            "p": [
              "tr",
              "tunelc",
              "bombb"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "plong",
              "long",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "portab"
          },
          {
            "t": "F",
            "c": "tunelc"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "1 jogador joga smoke e flash saindo do Túnel B.",
          "Grupo principal já está pronto no Long.",
          "Após a rotação CT, cruzem o Cross com smoke e plantem no A."
        ]
      },
      {
        "name": "Rush Varanda Anti-Eco",
        "type": "Contact",
        "meta": "Velocidade Total",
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
            "t": "F",
            "c": "short"
          }
        ],
        "steps": [
          "Todos direto pela Varanda sem parar no Meio.",
          "Foco em trocar tiro perto e não dar tempo para o AWP do CT."
        ]
      }
    ],
    "B": [
      {
        "name": "Split B pelo Meio (Mid-to-B)",
        "type": "Split",
        "meta": "Melhor Tática B da D2",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "pmeio",
              "portab",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "tunelc",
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
            "c": "portab"
          },
          {
            "t": "F",
            "c": "pmeio"
          }
        ],
        "steps": [
          "Smoke no CT (Xbox/Meio) e passem pelas portas do Meio em direção à Porta B.",
          "1 ou 2 jogadores ficam quietos no Túnel de Cima.",
          "Na call, os dois lados entram no mesmo instante destroçando o âncora."
        ]
      },
      {
        "name": "Rush B Padrão (Túnel)",
        "type": "Contact",
        "meta": "Clássico Explosivo",
        "routes": [
          {
            "p": [
              "tr",
              "tunelc",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "tunelc"
          },
          {
            "t": "S",
            "c": "portab"
          }
        ],
        "steps": [
          "Primeiro jogador sai correndo do Túnel pulando em direção à esquerda.",
          "Pop-flash alta da saída do túnel para cegar o Carro/Plataforma.",
          "Smoke na Porta B para segurar o retake."
        ]
      },
      {
        "name": "Fake Long + Volta Túnel B",
        "type": "Fake",
        "meta": "Quebra Setup 3A",
        "routes": [
          {
            "p": [
              "tr",
              "plong",
              "long"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "tunelb",
              "tunelc",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "plong"
          },
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "S",
            "c": "portab"
          }
        ],
        "steps": [
          "Façam barulho e flash na Casinha do Long para segurar 3 CTs no A.",
          "Voltem rápido pelo Escuro Baixo em direção ao Túnel B.",
          "Explodam no B com 4 jogadores."
        ]
      },
      {
        "name": "Execute B Lenta (Crossfire)",
        "type": "Execute",
        "meta": "Limpa Cada Ângulo",
        "routes": [
          {
            "p": [
              "tr",
              "tunelc",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "portab"
          },
          {
            "t": "M",
            "c": "bombb"
          },
          {
            "t": "F",
            "c": "tunelc"
          }
        ],
        "steps": [
          "Smoke na Porta B e na Janela.",
          "Molotov no Carro/Plataforma para tirar o esconderijo mais forte.",
          "Entrem em dupla fazendo trade em todos os cantos."
        ]
      },
      {
        "name": "Contato Silencioso Escuro",
        "type": "Contact",
        "meta": "Surpresa Sem Som",
        "routes": [
          {
            "p": [
              "tr",
              "tunelb",
              "tunelc",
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
          "Subam o Escuro Baixo no Shift e juntem todos no Túnel Cima.",
          "Sem jogar utilitária antes do contato, saiam rápido surpreendendo o âncora."
        ]
      },
      {
        "name": "Default Pressão Portas Meio",
        "type": "Default",
        "meta": "Informações do CT",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "pmeio"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "tunelc"
            ],
            "fake": true
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "pmeio"
          }
        ],
        "steps": [
          "Usem o AWP TR para pegar informação de quantos CTs cruzam para o B.",
          "Se apenas 1 cruzar, preparem Split B rápido pelo Meio."
        ]
      }
    ]
  }
};
