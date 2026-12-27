// Estatísticas do mapa: partida atual ou todas, com encerramento da partida.
import type { Counts, MapData, Match, Side } from "../data/types";
import { winRate, type Stats, type Tally } from "../lib/stats";
import ConfirmButton from "./ConfirmButton";
import Segmented from "./Segmented";

export type Scope = "current" | "all";

interface Props {
  map: MapData;
  stats: Stats;
  scope: Scope;
  matches: Match[];
  roundsNow: number;
  onScope: (s: Scope) => void;
  onEnd: () => void;
  onWipe: () => void;
  onRecord: () => void;
}

/** Barra de aproveitamento: vitórias sobre rounds com resultado. */
function Rate({ tally, side }: { tally: Tally; side?: Side }) {
  const rate = winRate(tally);
  return (
    <li>
      <div className="row">
        <span className="grow">{tally.name}</span>
        <span className="num">{rate === null ? `${tally.played} jogados` : `${tally.won} de ${tally.decided}`}</span>
        <strong className="num rate">{rate === null ? "–" : `${rate}%`}</strong>
      </div>
      <div className="bar">
        <div className={side ? `bg-${side}` : ""} style={{ width: `${rate ?? 0}%` }} />
      </div>
    </li>
  );
}

export default function StatsPanel({ map, stats, scope, matches, roundsNow, onScope, onEnd, onWipe, onRecord }: Props) {
  const nameOf = (id: string) => map.callouts.find((c) => c.id === id)?.name ?? id;
  const top = (counts: Counts) => Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const { total, sides } = stats;
  const games = matches.length + (roundsNow ? 1 : 0);
  const played = (["TR", "CT"] as const).filter((s) => sides[s].played);
  // A classe é a cor dos círculos no mapa.
  const deaths: [string, Counts, string][] = [
    ["Onde vocês morrem", stats.ally, "loss"],
    ["Onde vocês matam", stats.enemy, "kill"],
  ];
  return (
    <>
      <Segmented
        label="Período"
        value={scope}
        options={[
          { value: "current", text: "Partida atual" },
          { value: "all", text: "Todas as partidas" },
        ]}
        onChange={onScope}
      />

      {total.played === 0 ? (
        <div className="empty">
          <p>{scope === "current" ? "Nenhum round nesta partida ainda." : `Nenhum round salvo em ${map.name} ainda.`}</p>
          <button type="button" className="button primary" onClick={onRecord}>
            Registrar round
          </button>
        </div>
      ) : (
        <>
          <p className="score">
            <strong>
              {total.won} <span>a</span> {total.decided - total.won}
            </strong>
            {total.played} {total.played === 1 ? "round" : "rounds"}
            {scope === "all" && matches.length > 0 && ` em ${games} ${games === 1 ? "partida" : "partidas"}`}
          </p>
          <h2>Por lado</h2>
          <ul className="rates">
            {played.map((s) => (
              <Rate key={s} tally={sides[s]} side={s} />
            ))}
          </ul>
          {stats.tactics.length > 0 && (
            <>
              <h2>Por estratégia</h2>
              <ul className="rates">
                {stats.tactics.map((t) => (
                  <Rate key={t.name} tally={t} />
                ))}
              </ul>
            </>
          )}
          <div className="deaths">
            {deaths.map(([title, counts, color]) => (
              <section key={title}>
                <h2 className={`key-${color}`}>{title}</h2>
                {top(counts).length ? (
                  <ol>
                    {top(counts).map(([id, n]) => (
                      <li key={id} className="row">
                        <span className="grow">{nameOf(id)}</span>
                        <span className="num">{n}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="hint">Nada marcado.</p>
                )}
              </section>
            ))}
          </div>
        </>
      )}

      <div className="danger-zone">
        {roundsNow > 0 && (
          <ConfirmButton key={`end-${map.name}`} label="Encerrar partida" question="Encerrar e guardar a partida?" confirm="Encerrar" className="button" confirmClass="button primary" onConfirm={onEnd} />
        )}
        {roundsNow + matches.length > 0 && (
          <ConfirmButton
            key={map.name}
            label={`Apagar dados de ${map.name}`}
            question={`Apagar todos os rounds e partidas de ${map.name}?`}
            confirm="Apagar tudo"
            className="link"
            confirmClass="button danger"
            onConfirm={onWipe}
          />
        )}
      </div>
    </>
  );
}
