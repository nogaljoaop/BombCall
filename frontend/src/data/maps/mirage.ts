// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.
import type { MapData } from "../types";

export const mirage: MapData = {
  geometry: `
          <!-- Base TR -->
          <rect x="78" y="34" width="18" height="24" rx="2" class="map-spawn-t"/>
          <!-- Base CT -->
          <rect x="4" y="42" width="14" height="18" rx="2" class="map-spawn-ct"/>
          <!-- Corredores e áreas -->
          <path d="M78,42 L56,42 L56,50 L78,50 Z" class="map-wall"/>
          <path d="M56,36 L34,36 L34,54 L56,54 Z" class="map-wall"/>
          <!-- Rampa A e Palácio -->
          <path d="M78,54 L66,54 L66,78 L80,78 L80,92 L50,92 L50,74 L62,74 L62,54 Z" class="map-wall"/>
          <!-- Bomb A -->
          <rect x="28" y="64" width="26" height="22" rx="2" class="map-wall"/>
          <rect x="34" y="68" width="15" height="14" rx="1.5" class="map-site"/>
          <text x="41.5" y="75" class="site-watermark">A</text>
          <!-- Conector / Escada / Caverna (Jungle) -->
          <path d="M22,52 L38,52 L38,64 L22,64 Z" class="map-wall"/>
          <!-- Tapete / Apês B -->
          <path d="M78,34 L78,12 L34,12 L34,20 L68,20 L68,34 Z" class="map-wall"/>
          <!-- Bomb B -->
          <rect x="10" y="10" width="26" height="22" rx="2" class="map-wall"/>
          <rect x="14" y="14" width="18" height="14" rx="1.5" class="map-site"/>
          <text x="23" y="21" class="site-watermark">B</text>
          <!-- Mercado e L (Short) -->
          <path d="M10,32 L22,32 L22,46 L10,46 Z" class="map-wall"/>
          <path d="M36,24 L52,24 L52,36 L36,36 Z" class="map-wall"/>
          <path d="M18,52 L28,52 L28,68 L18,68 Z" class="map-wall"/>
        `,

  "accent": "#d99b26",
  "bgGrad": "linear-gradient(135deg, #2b1f12 0%, #16222f 55%, #0d141c 100%)",
  "desc": "Clássico de controle de Meio e splits coordenados.",
  "callouts": [
    [
      "tr",
      "Base TR",
      88,
      46,
      "t"
    ],
    [
      "meio",
      "Meio",
      54,
      45,
      "m"
    ],
    [
      "janela",
      "Janela",
      33,
      44,
      "m"
    ],
    [
      "l",
      "L / Short",
      44,
      29,
      "m"
    ],
    [
      "conn",
      "Conector",
      36,
      56,
      "a"
    ],
    [
      "escada",
      "Escada",
      44,
      62,
      "a"
    ],
    [
      "jungle",
      "Caverna/Jungle",
      26,
      61,
      "a"
    ],
    [
      "rampa",
      "Rampa A",
      67,
      74,
      "a"
    ],
    [
      "palacio",
      "Palácio",
      59,
      88,
      "a"
    ],
    [
      "bomba",
      "Bomb A",
      42,
      76,
      "a"
    ],
    [
      "ct",
      "CT",
      15,
      58,
      "m"
    ],
    [
      "apes",
      "Apês / Tapete",
      54,
      15,
      "b"
    ],
    [
      "bombb",
      "Bomb B",
      22,
      20,
      "b"
    ],
    [
      "mercado",
      "Mercado",
      15,
      38,
      "b"
    ],
    [
      "lixeira",
      "Lixeira / Van",
      31,
      22,
      "b"
    ]
  ],
  "tactics": {
    "A": [
      {
        "name": "Default Controle de Meio",
        "type": "Default",
        "meta": "Meta Tier-1 • 1-3-1",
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
              "rampa"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "apes"
            ],
            "fake": true
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "janela"
          },
          {
            "t": "M",
            "c": "conn"
          }
        ],
        "steps": [
          "1 lurker segura o Apês B em silêncio para negar rotação.",
          "Smoke na Janela da base TR + Molotov no Conector aos 1:40.",
          "2 jogadores dominam Meio buscando pick no L ou Janela.",
          "Com 0:45, reagrupem para Split A (Conector + Rampa/Palácio) ou B."
        ]
      },
      {
        "name": "Execute A Padrão (3 Smokes)",
        "type": "Execute",
        "meta": "Clássico Pro • Alta Taxa",
        "routes": [
          {
            "p": [
              "tr",
              "rampa",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "palacio",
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
            "c": "jungle"
          },
          {
            "t": "S",
            "c": "escada"
          },
          {
            "t": "F",
            "c": "rampa"
          }
        ],
        "steps": [
          "Alinem as 3 smokes obrigatórias: CT, Caverna (Jungle) e Escada.",
          "Pop-flash alta da Rampa para cegar quem segura Tetris/Default.",
          "Entry sai da Rampa limpando Tetris e Firebox; 2º jogador faz trade.",
          "Jogador do Palácio desce sincronizado punindo quem recuar para o sanduíche."
        ]
      },
      {
        "name": "Split A pelo Conector (Meio-A)",
        "type": "Split",
        "meta": "Quebra Setup Duplo",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "conn",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "rampa",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "janela"
          },
          {
            "t": "S",
            "c": "ct"
          },
          {
            "t": "F",
            "c": "escada"
          }
        ],
        "steps": [
          "Smoke na Janela + Flash no Meio para empurrar o AWPer CT.",
          "Dupla do Meio sobe o Conector eliminando o marcador da Escada.",
          "Quando o Meio der o contato, grupo da Rampa solta smoke CT e explode junto.",
          "Plant padrão aberto para o Palácio e Conector."
        ]
      },
      {
        "name": "Contato Silencioso Palácio",
        "type": "Contact",
        "meta": "Surpresa / Anti-ECO ou Eco",
        "routes": [
          {
            "p": [
              "tr",
              "palacio",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "rampa"
            ],
            "fake": true
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "bomba"
          }
        ],
        "steps": [
          "Sem nenhuma utilitária cedo: 3 jogadores andam no Shift até o final do Palácio.",
          "1 jogador faz presença passiva na Rampa sem entregar o passo.",
          "Ao primeiro tiro ou flash, os 3 caem juntos do Palácio direto no Bomb.",
          "Garante abates fáceis em setups com 1 jogador avançado na Rampa."
        ]
      },
      {
        "name": "Fake B + Execução Rápida A",
        "type": "Fake",
        "meta": "Puxa Rotação CT",
        "routes": [
          {
            "p": [
              "tr",
              "apes",
              "bombb"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "rampa",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "palacio",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "mercado"
          },
          {
            "t": "F",
            "c": "lixeira"
          },
          {
            "t": "S",
            "c": "ct"
          }
        ],
        "steps": [
          "1 jogador vai no Apês, solta smoke no Mercado e 2 flashes na Lixeira/Van.",
          "Ele faz barulho de passos e atira para forçar rotação da Caverna/Escada.",
          "Aguardem 5 segundos e estourem no A com 4 jogadores (Rampa + Palácio).",
          "Lurker B corta a rotação pelo L/Meio."
        ]
      },
      {
        "name": "Agressão Escada + Palácio",
        "type": "Execute",
        "meta": "Punição Pós-Round",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "escada",
              "bomba"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "palacio",
              "bomba"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "escada"
          },
          {
            "t": "S",
            "c": "jungle"
          },
          {
            "t": "F",
            "c": "bomba"
          }
        ],
        "steps": [
          "1 jogador sobe rápido no Meio e joga molotov/smoke na Escada.",
          "Forcem a defesa CT a se dividir entre Jungle e Default.",
          "A dupla do Palácio limpa o bombsite enquanto o Meio trava o Conector."
        ]
      }
    ],
    "B": [
      {
        "name": "Split B pelo L (Short)",
        "type": "Split",
        "meta": "Tática Mais Forte do Mapa",
        "routes": [
          {
            "p": [
              "tr",
              "meio",
              "l",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "apes",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "janela"
          },
          {
            "t": "S",
            "c": "mercado"
          },
          {
            "t": "F",
            "c": "l"
          }
        ],
        "steps": [
          "Smoke Janela da base TR e subam o Meio limpando o Conector.",
          "2 jogadores dominam o L/Short em direção ao Bomb B.",
          "3 jogadores seguram o Apês esperando o contato do L.",
          "Entrem simultaneamente: L pega o pilar/van de lado e Apês fecha a troca."
        ]
      },
      {
        "name": "Execute B Padrão (Mercado)",
        "type": "Execute",
        "meta": "Rápida / Trade Limpo",
        "routes": [
          {
            "p": [
              "tr",
              "apes",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "mercado"
          },
          {
            "t": "M",
            "c": "lixeira"
          },
          {
            "t": "F",
            "c": "bombb"
          }
        ],
        "steps": [
          "Smokes na Janela e Porta do Mercado a partir do Apês.",
          "Molotov na Lixeira/Van para tirar o ângulo mais chato do CT.",
          "2 pop-flashes por cima da saída do Apês.",
          "Entry pula da janela direito limpando o Banco; 2º limpa o Pilar."
        ]
      },
      {
        "name": "Fake A + Contact B",
        "type": "Fake",
        "meta": "Engana Rotação",
        "routes": [
          {
            "p": [
              "tr",
              "rampa"
            ],
            "fake": true
          },
          {
            "p": [
              "tr",
              "apes",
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
            "c": "escada"
          },
          {
            "t": "F",
            "c": "bombb"
          }
        ],
        "steps": [
          "1 jogador joga 2 smokes (CT e Escada) + flash na Rampa A.",
          "Os outros 4 já estão no Shift na entrada do Apês B.",
          "Quando o âncora B olhar para o mapa/rotacionar, estourem direto na Van.",
          "Lurker A segura o Meio para impedir o retake rápido."
        ]
      },
      {
        "name": "Rush B Anti-Eco (Full Speed)",
        "type": "Contact",
        "meta": "Round Anti-Eco / Pistol",
        "routes": [
          {
            "p": [
              "tr",
              "apes",
              "lixeira",
              "bombb"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "F",
            "c": "apes"
          },
          {
            "t": "M",
            "c": "lixeira"
          }
        ],
        "steps": [
          "Todos correndo juntos sem parar no Apês (evite bloquear o entry).",
          "Flash única no arco para cegar quem segura recuado.",
          "O primeiro a morrer entrega o espaço; os próximos garantem o trade imediato.",
          "Plant rápido para o Apês/Short."
        ]
      },
      {
        "name": "Default B Lento (Pick na Van)",
        "type": "Default",
        "meta": "Punição de Agressão CT",
        "routes": [
          {
            "p": [
              "tr",
              "apes"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio"
            ],
            "fake": true
          }
        ],
        "utils": [
          {
            "t": "M",
            "c": "lixeira"
          },
          {
            "t": "S",
            "c": "mercado"
          }
        ],
        "steps": [
          "Trabalhem o Apês devagar quebrando a barricada e pescando o jogador da Van.",
          "Se houver smoke/molly no Apês, recuem para o Meio mantendo controle de mapa.",
          "Com 0:35 no relógio, reentrem B aproveitando falta de utilitária CT."
        ]
      },
      {
        "name": "Lurker Meio + Explosão B",
        "type": "Split",
        "meta": "Corta Retake pelo L",
        "routes": [
          {
            "p": [
              "tr",
              "apes",
              "bombb"
            ],
            "fake": false
          },
          {
            "p": [
              "tr",
              "meio",
              "l"
            ],
            "fake": false
          }
        ],
        "utils": [
          {
            "t": "S",
            "c": "janela"
          },
          {
            "t": "S",
            "c": "mercado"
          },
          {
            "t": "F",
            "c": "bombb"
          }
        ],
        "steps": [
          "4 jogadores explodem o Apês B com smoke no Mercado.",
          "1 jogador entra silencioso pelo Meio até o L/Short.",
          "Enquanto o CT tenta retomar o Bomb B pelo L, o lurker pega todos de costas."
        ]
      }
    ]
  }
};
