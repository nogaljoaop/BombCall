// Ponto único de acesso aos dados dos mapas (gerados a partir do app legado).
import type { MapData, MapName } from "./types";
import { mirage } from "./maps/mirage";
import { inferno } from "./maps/inferno";
import { dust2 } from "./maps/dust2";
import { nuke } from "./maps/nuke";
import { ancient } from "./maps/ancient";
import { anubis } from "./maps/anubis";
import { cache } from "./maps/cache";

/** Mapas indexados pelo nome; a ordem das chaves é a mesma do legado. */
export const MAPS: Record<MapName, MapData> = {
  Mirage: mirage,
  Inferno: inferno,
  "Dust II": dust2,
  Nuke: nuke,
  Ancient: ancient,
  Anubis: anubis,
  Cache: cache,
};

/** Nomes dos mapas, na ordem do legado. */
export const MAP_NAMES = Object.keys(MAPS) as MapName[];
