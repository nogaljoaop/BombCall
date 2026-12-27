// Registro do round: lado, estratégia usada, mortes marcadas no mapa e resultado.
import type { Counts, MapData, MarkTarget, RoundRecord, Side, UiState } from "../data/types";
import { sideOf } from "../lib/insight";
import { MAX_PER_TEAM, totalMarks } from "../lib/round";
import Segmented, { SIDES } from "./Segmented";

interface Props {
  map: MapData;
  ui: UiState;
  /** Estratégia do round, já resolvida ("" = nenhuma). */
  used: string;
  history: RoundRecord[];
  onSide: (s: Side) => void;
  onUsed: (name: string) => void;
  onTarget: (t: MarkTarget) => void;
  onUnmark: (t: MarkTarget, id: string) => void;
  onSave: (won: boolean) => void;
  onUndo: () => void;
}

export default function RoundPanel({ map, ui, used, history, onSide, onUsed, onTarget, onUnmark, onSave, onUndo }: Props) {
  const nameOf = (id: string) => map.callouts.find((c) => c.id === id)?.name ?? id;
  const foe = ui.side === "TR" ? "CT" : "TR";
  const teams: [MarkTarget, string, Counts, Side][] = [
    ["enemy", "Inimigos mortos", ui.curEnemy, foe],
    ["ally", "Aliados mortos", ui.curAlly, ui.side],
  ];
  const options = map.tactics.filter((t) => t.side === ui.side);
  return (
    <>
      <div className="row">
        <Segmented label="Lado" value={ui.side} options={SIDES} onChange={onSide} />
        <h2 className="grow round-number">Round {history.length + 1}</h2>
      </div>

      <label className="field">
        Estratégia usada
        <select value={used} onChange={(e) => onUsed(e.target.value)}>
          <option value="">Nenhuma</option>
          {(["A", "B"] as const).map((site) => (
            <optgroup key={site} label={`Bomb ${site}`}>
              {options.filter((t) => t.site === site).map((t) => (
                <option key={t.name}>{t.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <p className="hint">Escolha o time e toque no mapa onde cada jogador morreu.</p>
      <div className="teams">
        {teams.map(([key, title, counts, color]) => (
          <section key={key} className={`team team-${color}`}>
            <button type="button" aria-pressed={ui.markTarget === key} onClick={() => onTarget(key)}>
              <span>{title}</span>
              <strong>
                {totalMarks(counts)}/{MAX_PER_TEAM}
              </strong>
            </button>
            <ul>
              {Object.entries(counts).map(([id, n]) => (
                <li key={id}>
                  <button type="button" aria-label={`Tirar uma morte de ${nameOf(id)}`} onClick={(ev) => {
                      // A última morte some da lista junto com o botão: o foco vai para o botão do time.
                      if (n === 1) ev.currentTarget.closest("section")!.querySelector("button")!.focus();
                      onUnmark(key, id);
                    }}>
                    {nameOf(id)}
                    {n > 1 && ` ×${n}`} <span aria-hidden="true">−</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="row">
        <button type="button" className="button primary grow" onClick={() => onSave(true)}>
          Salvar vitória
        </button>
        <button type="button" className="button grow" onClick={() => onSave(false)}>
          Salvar derrota
        </button>
      </div>

      {history.length > 0 && (
        <section className="rounds">
          <header className="row">
            <h2 className="grow">Partida atual</h2>
            <button type="button" className="link" onClick={onUndo}>
              Desfazer último
            </button>
          </header>
          <ol reversed>
            {history
              .map((r, i) => (
                <li key={i}>
                  <span className={`tag side-${sideOf(r)}`}>{sideOf(r)}</span>
                  <span className="grow">{r.tactic ?? "Sem estratégia"}</span>
                  {r.won !== undefined && <span className={r.won ? "won" : "lost"}>{r.won ? "Vitória" : "Derrota"}</span>}
                </li>
              ))
              .reverse()}
          </ol>
        </section>
      )}
    </>
  );
}
