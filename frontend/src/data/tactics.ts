// Notação curta das estratégias, para os arquivos de mapa ficarem fáceis de ler e editar.
import type { Side, Site, Tactic, TacticType, UtilType } from "./types.ts";

/**
 * [bomb, tipo, nome, resumo, rotas, utilitários, passos]
 * Rotas: "tr>meio>bomba ; ~tr>apes" (o ~ marca distração). Utilitários: "S@ct F@rampa".
 */
export type TacticRow = [Site, TacticType, string, string, string, string, string[]];

export const tactics = (side: Side, rows: TacticRow[]): Tactic[] =>
  rows.map(([site, type, name, meta, routes, utils, steps]) => ({
    side,
    site,
    type,
    name,
    meta,
    steps,
    routes: routes.split(" ; ").map((r) => ({ fake: r.startsWith("~"), p: r.replace("~", "").split(">") })),
    utils: utils.split(" ").map((u) => {
      const [t, c] = u.split("@");
      return { t: t as UtilType, c };
    }),
  }));
