// Tipos do modelo de dados (specs/001-migrate-vite-react/data-model.md).
// Os nomes seguem o app legado para manter compatibilidade com dados já salvos.

/** Os 7 mapas suportados, na mesma ordem do legado. */
export type MapName = "Mirage" | "Inferno" | "Dust II" | "Nuke" | "Ancient" | "Anubis" | "Cache";

/** Zona do callout: t = base TR, a = site A, b = site B, m = meio. */
export type Zone = "t" | "a" | "b" | "m";

/** Ponto nomeado do mapa: [id, nome, x (0–100), y (0–100), zona]. */
export type Callout = [id: string, name: string, x: number, y: number, zone: Zone];

/** Tipos de estratégia, usados nos filtros. */
export type TacticType = "Default" | "Execute" | "Split" | "Fake" | "Contact";

/** Tipo de utilitário: S = smoke, M = molotov, F = flash. */
export type UtilType = "S" | "M" | "F";

export interface Route {
  /** Ids de callouts do mesmo mapa, em ordem. */
  p: string[];
  fake: boolean;
}

export interface Util {
  t: UtilType;
  /** Id do callout onde o utilitário é usado. */
  c: string;
}

export interface Tactic {
  name: string;
  type: TacticType;
  meta: string;
  routes: Route[];
  utils: Util[];
  steps: string[];
}

export interface MapData {
  accent: string;
  bgGrad: string;
  desc: string;
  /** Markup SVG estático (coordenadas 0–100), igual ao legado. */
  geometry: string;
  callouts: Callout[];
  tactics: { A: Tactic[]; B: Tactic[] };
}

/** Contagens por id de callout. */
export type Counts = Record<string, number>;

/** Um round salvo: e = inimigos vistos, d = mortes de aliados. */
export interface RoundRecord {
  e: Counts;
  d: Counts;
}

/** Estado gravado em localStorage (chave `bombcall_cs2_pro_v2`). */
export interface PersistedState {
  map: MapName;
  history: Partial<Record<MapName, RoundRecord[]>>;
}

export type Screen = "home" | "app";
export type Tab = "A" | "B" | "E";
export type Filter = "Todas" | TacticType;
export type MarkTarget = "enemy" | "ally";
export type MarkAction = "add" | "del";

/** Estado de interface, não persistido. */
export interface UiState {
  screen: Screen;
  tab: Tab;
  filter: Filter;
  selectedTactic: number;
  markTarget: MarkTarget;
  markAction: MarkAction;
  curEnemy: Counts;
  curAlly: Counts;
  armedReset: boolean;
  slideIdx: number;
}
