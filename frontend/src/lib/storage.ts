// Leitura e escrita do estado persistido em localStorage.
// A chave é a mesma desde a primeira versão, para nenhum histórico salvo se perder.
import { MAPS } from "../data";
import type { MapName, Match, PersistedState, RoundRecord } from "../data/types";

export const STORAGE_KEY = "bombcall_cs2_pro_v2";

/** Cópia do valor que não deu para ler, feita antes que uma nova gravação o substitua. */
export const BACKUP_KEY = `${STORAGE_KEY}_backup`;

export const defaultState = (): PersistedState => ({ map: "Mirage", history: {}, matches: {} });

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Contagens válidas: ausentes, ou objeto com inteiros >= 0. */
const isCounts = (v: unknown) => v === undefined || (isObject(v) && Object.values(v).every((n) => Number.isInteger(n) && (n as number) >= 0));

/** Limpa uma lista de rounds: descarta os inválidos e os campos opcionais fora do formato. */
function readRounds(v: unknown): RoundRecord[] {
  if (!Array.isArray(v)) return [];
  return v.filter((r) => isObject(r) && isCounts(r.e) && isCounts(r.d)).map((r) => ({
    e: r.e ?? {},
    d: r.d ?? {},
    ...(r.side === "TR" || r.side === "CT" ? { side: r.side } : {}),
    ...(typeof r.tactic === "string" ? { tactic: r.tactic } : {}),
    ...(typeof r.won === "boolean" ? { won: r.won } : {}),
  }));
}

const readMatches = (v: unknown): Match[] =>
  Array.isArray(v) ? v.filter((m) => isObject(m) && typeof m.date === "string").map((m) => ({ date: m.date, rounds: readRounds(m.rounds) })) : [];

/** Aplica `read` a cada mapa conhecido de um objeto salvo. */
const perMap = <T>(v: unknown, read: (x: unknown) => T): Partial<Record<MapName, T>> =>
  isObject(v) ? Object.fromEntries(Object.entries(v).filter(([name, x]) => Object.hasOwn(MAPS, name) && Array.isArray(x)).map(([name, x]) => [name, read(x)])) : {};

/** Lê o estado salvo sem nunca lançar erro. Um campo inválido não derruba os outros. */
export function loadState(): PersistedState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return defaultState();
    const saved: unknown = JSON.parse(raw);
    if (isObject(saved)) {
      const map = typeof saved.map === "string" && Object.hasOwn(MAPS, saved.map) ? (saved.map as MapName) : defaultState().map;
      return { map, history: perMap(saved.history, readRounds), matches: perMap(saved.matches, readMatches) };
    }
  } catch {
    // JSON corrompido ou storage bloqueado
  }
  try {
    if (raw !== null) localStorage.setItem(BACKUP_KEY, raw);
  } catch {
    // sem espaço para a cópia: segue com o padrão
  }
  return defaultState();
}

/** Grava o estado; devolve false se o navegador recusar (cota cheia, modo privado). */
export function saveState(state: PersistedState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
