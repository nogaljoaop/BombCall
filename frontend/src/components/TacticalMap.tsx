// Mapa tático em SVG (coordenadas 0–100): geometria, rotas e utilitários da estratégia
// selecionada e os callouts. As marcações de round entram na US2 (T030).
import type { MapData, Tactic } from "../data/types";

/** Cores dos utilitários: S = smoke, M = molotov, F = flash. */
const UTIL_COLOR = { S: "#cbd5e1", M: "#f97316", F: "#facc15" } as const;

interface Props {
  map: MapData;
  /** Estratégia cujas rotas e utilitários são desenhados; ausente na aba Fim do Round. */
  tactic?: Tactic;
}

export default function TacticalMap({ map, tactic }: Props) {
  const byId = new Map(map.callouts.map((c) => [c[0], c]));

  return (
    <svg className="map-svg" viewBox="-2 -2 104 104">
      <defs>
        <marker id="arrow-solid" viewBox="0 0 6 6" refX="4.8" refY="3" markerWidth="3.6" markerHeight="3.6" orient="auto">
          <path d="M0 0L6 3L0 6z" fill="#f0b638" />
        </marker>
        <marker id="arrow-fake" viewBox="0 0 6 6" refX="4.8" refY="3" markerWidth="3.4" markerHeight="3.4" orient="auto">
          <path d="M0 0L6 3L0 6z" fill="#93c5fd" />
        </marker>
      </defs>

      {/* Geometria estática empacotada no build (sem entrada de usuário): ver research.md, item 3. */}
      <g dangerouslySetInnerHTML={{ __html: map.geometry }} />

      {tactic?.routes.map((r, i) => {
        // Ids desconhecidos são ignorados, como no legado.
        const points = r.p
          .map((id) => byId.get(id))
          .filter((c) => c !== undefined)
          .map((c) => `${c[2]},${c[3]}`)
          .join(" ");
        return r.fake ? (
          <polyline
            key={i}
            points={points}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1.25"
            strokeDasharray="2.4 1.8"
            className="route-dash"
            opacity="0.85"
            markerEnd="url(#arrow-fake)"
          />
        ) : (
          <polyline
            key={i}
            points={points}
            fill="none"
            stroke="#f0b638"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
            markerEnd="url(#arrow-solid)"
          />
        );
      })}

      {tactic?.utils.map((u, i) => {
        const c = byId.get(u.c);
        if (!c) return null;
        const ux = c[2] + (u.t === "S" ? -3.8 : u.t === "M" ? 3.8 : 0);
        const uy = c[3] - 4.2;
        return (
          <g key={i}>
            <circle cx={ux} cy={uy} r="2.2" fill={UTIL_COLOR[u.t]} stroke="#0d141c" strokeWidth="0.45" />
            <text x={ux} y={uy} className="util-label">
              {u.t}
            </text>
          </g>
        );
      })}

      {map.callouts.map(([id, name, x, y]) => (
        <g key={id} data-callout={id} style={{ cursor: "default" }}>
          {/* Hitbox invisível grande para toque fácil no celular */}
          <circle cx={x} cy={y} r="6.8" fill="transparent" />
          <circle cx={x} cy={y} r="1.45" fill="#70879e" stroke="#0d141c" strokeWidth="0.4" />
          <text x={x} y={y + 5.2} className="callout-label">
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
