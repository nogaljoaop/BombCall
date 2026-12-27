// Ponto único de acesso aos mapas: junta o conteúdo escrito à mão com a geometria gerada.
import type { Geometry, MapData, MapName } from "./types";
import { mirage } from "./maps/mirage";
import { inferno } from "./maps/inferno";
import { dust2 } from "./maps/dust2";
import { nuke } from "./maps/nuke";
import { ancient } from "./maps/ancient";
import { anubis } from "./maps/anubis";
import { cache } from "./maps/cache";
import mirageGeo from "./geometry/mirage.json";
import infernoGeo from "./geometry/inferno.json";
import dust2Geo from "./geometry/dust2.json";
import nukeGeo from "./geometry/nuke.json";
import ancientGeo from "./geometry/ancient.json";
import anubisGeo from "./geometry/anubis.json";
import cacheGeo from "./geometry/cache.json";

const geo = (json: unknown) => json as Geometry;

export const MAPS: Record<MapName, MapData> = {
  Mirage: { ...mirage, geometry: geo(mirageGeo) },
  Inferno: { ...inferno, geometry: geo(infernoGeo) },
  "Dust II": { ...dust2, geometry: geo(dust2Geo) },
  Nuke: { ...nuke, geometry: geo(nukeGeo) },
  Ancient: { ...ancient, geometry: geo(ancientGeo) },
  Anubis: { ...anubis, geometry: geo(anubisGeo) },
  Cache: { ...cache, geometry: geo(cacheGeo) },
};

export const MAP_NAMES = Object.keys(MAPS) as MapName[];
