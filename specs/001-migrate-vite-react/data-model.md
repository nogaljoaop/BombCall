# Data Model: Migração do BombCall

Modelo extraído do app legado. Os nomes técnicos seguem o legado para manter a compatibilidade
com os dados já salvos.

## MapData (em `src/data/maps/*.ts`, somente leitura)
| Campo | Tipo | Descrição |
|---|---|---|
| name | string (chave) | Mirage, Inferno, Dust II, Nuke, Ancient, Anubis, Cache |
| accent | string (cor) | Cor de destaque do mapa |
| bgGrad | string (CSS) | Gradiente do fundo no slideshow |
| desc | string | Descrição curta exibida na grade |
| geometry | string (SVG) | Markup SVG do desenho do mapa (coordenadas 0–100) |
| callouts | Callout[] | Pontos nomeados do mapa |
| tactics | { A: Tactic[]; B: Tactic[] } | Estratégias por site |

## Callout (tupla `[id, nome, x, y, zona]`)
- `id`: string única dentro do mapa (ex.: `meio`, `bombb`).
- `x`, `y`: números de 0 a 100.
- `zona`: `"t"` (base TR), `"a"`, `"b"` ou `"m"` (meio).

## Tactic
| Campo | Tipo | Regra |
|---|---|---|
| name | string | Título exibido |
| type | `Default` \| `Execute` \| `Split` \| `Fake` \| `Contact` | Usado nos filtros |
| meta | string | Subtítulo (ex.: "Meta Tier-1 • 1-3-1") |
| routes | `{ p: string[]; fake: boolean }[]` | `p` lista ids de callouts existentes |
| utils | `{ t: "S" \| "M" \| "F"; c: string }[]` | S = smoke, M = molotov, F = flash; c = id do callout |
| steps | string[] | Passo a passo |

Validação: todo id em `routes.p` e `utils.c` deve existir em `callouts` do mesmo mapa (coberto por
teste).

## RoundRecord (histórico salvo)
| Campo | Tipo | Descrição |
|---|---|---|
| e | `Record<calloutId, number>` | Inimigos vistos por callout |
| d | `Record<calloutId, number>` | Mortes de aliados por callout |

## PersistedState (chave `bombcall_cs2_pro_v2`)
| Campo | Tipo | Regra |
|---|---|---|
| map | string | Deve ser um mapa existente; senão volta a `Mirage` |
| history | `Record<mapName, RoundRecord[]>` | Ausente para mapa sem rounds |

Contrato JSON em [contracts/local-storage.schema.json](./contracts/local-storage.schema.json).

## UiState (não persistido)
`screen` (`home` \| `app`), `tab` (`A` \| `B` \| `E`), `filter` (Todas + 5 tipos), `selectedTactic`,
`markTarget` (`enemy` \| `ally`), `markAction` (`add` \| `del`), `curEnemy`, `curAlly`,
`armedReset`, `slideIdx`.

## Transições principais
- **Marcar**: em `E`, tocar em callout soma ou subtrai 1 em `curEnemy` ou `curAlly` (nunca abaixo de 0).
- **Salvar**: empilha `{ e: curEnemy, d: curAlly }` em `history[map]` e zera `curEnemy`/`curAlly`.
- **Desfazer**: remove o último item de `history[map]`.
- **Zerar**: primeiro toque arma (`armedReset`), segundo apaga `history[map]`.
- **Trocar mapa**: atualiza `map`, zera filtro, estratégia, marcações e `armedReset`.
