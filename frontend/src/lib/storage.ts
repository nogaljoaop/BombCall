// Leitura e escrita do estado persistido em localStorage.
// Mesma chave do app legado, para aproveitar dados já salvos (contracts/local-storage.schema.json).
import { MAPS } from "../data";
import type { MapName, PersistedState, RoundRecord } from "../data/types";

export const STORAGE_KEY = "bombcall_cs2_pro_v2";

/** Estado padrão: Mirage e histórico vazio. */
export const defaultState = (): PersistedState => ({ map: "Mirage", history: {} });

const isObject = (v: unknown): v is object => typeof v === "object" && v !== null && !Array.isArray(v);

/** Contagens válidas: ausentes, ou objeto com inteiros >= 0 (contracts/local-storage.schema.json). */
const isCounts = (v: unknown) => v === undefined || (isObject(v) && Object.values(v).every((n) => Number.isInteger(n) && n >= 0));

const isRound = (v: unknown): v is RoundRecord => isObject(v) && isCounts((v as RoundRecord).e) && isCounts((v as RoundRecord).d);

/**
 * Lê o estado salvo. Chave ausente, JSON inválido, mapa desconhecido ou
 * localStorage indisponível voltam ao padrão, sem lançar erro.
 */
export function loadState(): PersistedState {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved && typeof saved.map === "string" && Object.hasOwn(MAPS, saved.map)) {
      const raw = saved.history && typeof saved.history === "object" && !Array.isArray(saved.history) ? saved.history : {};
      // Dado corrompido: descarta mapas cujo histórico não seja lista e rounds inválidos, mantendo o resto.
      const history = Object.fromEntries(
        Object.entries(raw).flatMap(([name, rounds]) => (Array.isArray(rounds) ? [[name, rounds.filter(isRound)]] : [])),
      );
      return { map: saved.map as MapName, history };
    }
  } catch {
    // dado corrompido ou storage bloqueado: cai no padrão
  }
  return defaultState();
}

/** Grava o estado; falhas (cota cheia, modo privado) são ignoradas em silêncio, como no legado. */
export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignorado de propósito
  }
}
