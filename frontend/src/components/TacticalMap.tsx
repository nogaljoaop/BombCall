// Mapa tático em SVG (coordenadas 0–100): geometria, rotas e utilitários da estratégia
// selecionada e os callouts com pontos duplos (vermelho = inimigo, azul = aliado morto).
// Na aba Fim do Round os pontos mostram o round atual e viram botões; nas demais, a soma dos
// últimos 3 rounds salvos.
import type { Counts, MapData, RoundRecord, Tactic } from "../data/types";

/** Cores dos utilitários: S = smoke, M = molotov, F = flash. */
const UTIL_COLOR = { S: "#cbd5e1", M: "#f97316", F: "#facc15" } as const;

interface Props {
  map: MapData;
  /** Estratégia cujas rotas e utilitários são desenhados; ausente na aba Fim do Round. */
  tactic?: Tactic;
  /** Aba Fim do Round: callouts clicáveis, com as marcações atuais. */
  isEnd?: boolean;
  /** Histórico do mapa (só os 3 últimos rounds entram fora da aba Fim do Round). */
  history?: RoundRecord[];
  curEnemy?: Counts;
  curAlly?: Counts;
  onMark?: (id: string) => void;
}

export default function TacticalMap({ map, tactic, isEnd = false, history = [], curEnemy = {}, curAlly = {}, onMark }: Props) {
  const last3 = history.slice(-3);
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

      {map.callouts.map(([id, name, x, y]) => {
        const enemy = isEnd ? (curEnemy[id] ?? 0) : last3.reduce((a, r) => a + (r.e?.[id] ?? 0), 0);
        const ally = isEnd ? (curAlly[id] ?? 0) : last3.reduce((a, r) => a + (r.d?.[id] ?? 0), 0);
        // Fora da aba Fim do Round o callout é só visual; nela vira botão (teclado e leitor de tela).
        const a11y = isEnd
          ? {
              role: "button",
              tabIndex: 0,
              "aria-label": `${name}: ${enemy} inimigo(s), ${ally} aliado(s) morto(s)`,
              onClick: () => onMark?.(id),
              onKeyDown: (e: React.KeyboardEvent) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onMark?.(id);
                }
              },
            }
          : {};
        return (
          <g key={id} data-callout={id} style={{ cursor: isEnd ? "pointer" : "default" }} {...a11y}>
            {/* Hitbox invisível grande para toque fácil no celular */}
            <circle cx={x} cy={y} r="6.8" fill="transparent" />
            <circle cx={x} cy={y} r="1.45" fill="#70879e" stroke="#0d141c" strokeWidth="0.4" />
            {(enemy > 0 || isEnd) && (
              <>
                <circle cx={x - 2.6} cy={y} r={enemy > 0 ? 2.45 : 1.7} fill={enemy > 0 ? "#ff4d4f" : "rgba(255,77,79,0.22)"} stroke="#0d141c" strokeWidth="0.4" />
                {enemy > 0 && <text x={x - 2.6} y={y} className="badge-num">{enemy}</text>}
              </>
            )}
            {(ally > 0 || isEnd) && (
              <>
                <circle cx={x + 2.6} cy={y} r={ally > 0 ? 2.45 : 1.7} fill={ally > 0 ? "#3b82f6" : "rgba(59,130,246,0.22)"} stroke="#0d141c" strokeWidth="0.4" />
                {ally > 0 && <text x={x + 2.6} y={y} className="badge-num">{ally}</text>}
              </>
            )}
            <text x={x} y={y + 5.2} className="callout-label">
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
