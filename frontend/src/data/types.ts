// Tipos do modelo de dados (specs/002-novo-visual/spec.md).

/** Os 7 mapas suportados. */
export type MapName = "Mirage" | "Inferno" | "Dust II" | "Nuke" | "Ancient" | "Anubis" | "Cache";

/** Lado do time do jogador no round. */
export type Side = "TR" | "CT";
export type Site = "A" | "B";

/** Zona do callout: t = base TR, a = bomb A, b = bomb B, m = meio e áreas neutras. */
export type Zone = "t" | "a" | "b" | "m";

/** Ponto em pixels do radar (0 a 1024), a mesma escala da geometria. */
export type Point = [x: number, y: number];

export interface Callout {
  id: string;
  name: string;
  x: number;
  y: number;
  zone: Zone;
  /** Fica no andar de baixo (Nuke), desenhado abaixo do mapa principal. */
  lower?: boolean;
}

/** Tipos de estratégia: os cinco primeiros são de TR; os três últimos, de CT. */
export type TacticType = "Default" | "Execute" | "Split" | "Fake" | "Contact" | "Setup" | "Agressão" | "Retake";

/** Utilitária: S = smoke, M = molotov, F = flash, H = HE. */
export type UtilType = "S" | "M" | "F" | "H";

export interface Route {
  /** Ids de callouts do mesmo mapa, em ordem. */
  p: string[];
  /** Movimento de distração. */
  fake: boolean;
}

export interface Util {
  t: UtilType;
  /** Id do callout onde a utilitária é usada. */
  c: string;
}

export interface Tactic {
  side: Side;
  site: Site;
  type: TacticType;
  /** Nome, único dentro do mapa (é a referência gravada no round). */
  name: string;
  meta: string;
  routes: Route[];
  utils: Util[];
  steps: string[];
}

/** Parte do mapa escrita à mão (src/data/maps). */
export interface MapSource {
  name: MapName;
  desc: string;
  callouts: Callout[];
  sites: Record<Site, Point[]>;
  spawns: Record<Side, Point[]>;
  /** Trechos "origem>destino" desenhados à mão, para passagens que a malha do jogo não liga. */
  links?: Record<string, number[][][]>;
  tactics: Tactic[];
}

/** Parte gerada por scripts/map-gen/build.mjs (src/data/geometry). */
export interface Geometry {
  viewBox: number[];
  /** Contorno do piso (path SVG, fill-rule evenodd). */
  floor: string;
  /** Relevo: um path por nível de altura, do mais baixo ao mais alto. */
  relief: string[];
  /** Caixas, carros e outros obstáculos. */
  props: string;
  /** Trechos "origem>destino"; mais de uma linha quando a rota muda de andar. */
  routes: Record<string, number[][][]>;
}

export interface MapData extends MapSource {
  geometry: Geometry;
}

/** Contagens por id de callout. */
export type Counts = Record<string, number>;

/**
 * Um round salvo: e = inimigos mortos, d = aliados mortos, por callout.
 * Os campos opcionais não existem em rounds gravados por versões antigas.
 */
export interface RoundRecord {
  e: Counts;
  d: Counts;
  side?: Side;
  /** Nome da estratégia usada. */
  tactic?: string;
  won?: boolean;
}

/** Partida encerrada. */
export interface Match {
  /** Data ISO do encerramento. */
  date: string;
  rounds: RoundRecord[];
}

/** Estado gravado em localStorage (chave `bombcall_cs2_pro_v2`). */
export interface PersistedState {
  map: MapName;
  /** Rounds da partida atual, por mapa. */
  history: Partial<Record<MapName, RoundRecord[]>>;
  /** Partidas encerradas, por mapa. */
  matches: Partial<Record<MapName, Match[]>>;
}

export type Mode = "play" | "round" | "stats";
export type Filter = "Todas" | TacticType;
export type MarkTarget = "enemy" | "ally";

/** Estado de interface, não persistido. */
export interface UiState {
  mode: Mode;
  side: Side;
  site: Site;
  filter: Filter;
  /** Nome da estratégia aberta; null = a primeira da lista. */
  selected: string | null;
  markTarget: MarkTarget;
  curEnemy: Counts;
  curAlly: Counts;
  /** Estratégia do round em andamento; null = a que está aberta no playbook, "" = nenhuma. */
  usedTactic: string | null;
}
