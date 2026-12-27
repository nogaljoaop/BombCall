// Mapa tático em SVG: piso com relevo, obstáculos, bombs e bases; por cima, a estratégia aberta
// (modo play), as marcações do round (modo round) ou o acumulado de mortes (modo stats).
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Counts, MapData, MarkTarget, Mode, Point, Side, Tactic, UtilType } from "../data/types";
import { placeLabels, type Box } from "../lib/labels";
import { joinSegments, roundedPath } from "../lib/path";
import { UtilShape } from "./UtilIcon";

interface Props {
  map: MapData;
  mode: Mode;
  side: Side;
  tactic?: Tactic;
  /** Mortes por callout (marcações do round ou estatísticas). */
  enemy: Counts;
  ally: Counts;
  markTarget: MarkTarget;
  onMark: (id: string) => void;
}

const poly = (pts: Point[]) => pts.map((p) => p.join(",")).join(" ");
const center = (pts: Point[]): Point => {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};
/** Pontos cujo nome já aparece na própria área (bombs e bases). */
const NAMED_AREAS = new Set(["bomba", "bombb", "tr", "ct"]);

export default function TacticalMap({ map, mode, side, tactic, enemy, ally, markTarget, onMark }: Props) {
  const { geometry, callouts } = map;
  const [vx, vy, vw, vh] = geometry.viewBox;
  const svg = useRef<SVGSVGElement>(null);
  // Unidades do mapa por pixel de tela: mantém texto e ícones legíveis em qualquer tamanho.
  const [unit, setUnit] = useState(1);
  useLayoutEffect(() => {
    const el = svg.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width && height) setUnit(Math.max(vw / width, vh / height));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [vw, vh]);

  const byId = useMemo(() => new Map(callouts.map((c) => [c.id, c])), [callouts]);
  const marking = mode === "round";
  const play = mode === "play" ? tactic : undefined;

  // Utilitárias no mesmo callout ficam lado a lado, acima do ponto.
  const utils = useMemo(() => {
    const at = new Map<string, UtilType[]>();
    for (const u of play?.utils ?? []) at.set(u.c, [...(at.get(u.c) ?? []), u.t]);
    return [...at].flatMap(([id, types]) => {
      const c = byId.get(id);
      return c ? types.map((t, i) => ({ t, x: c.x, y: c.y, dx: (i - (types.length - 1) / 2) * 25 })) : [];
    });
  }, [play, byId]);

  // Marcação: raio fixo no round; proporcional às mortes nas estatísticas.
  const maxDeaths = Math.max(1, ...Object.values(enemy), ...Object.values(ally));
  const radiusOf = (n: number) => (n ? (mode === "stats" ? 8 + 12 * Math.sqrt(n / maxDeaths) : 9) * unit : 0);

  // Em tela pequena só entram os nomes que importam para a estratégia aberta.
  const crowded = unit > 1.7;
  const font = (crowded ? 10 : 12) * unit;
  const dot = 3.2 * unit;
  const labels = useMemo(() => {
    const used = play && new Set([...play.routes.flatMap((r) => r.p), ...play.utils.map((u) => u.c)]);
    const shown = callouts.filter((c) => (marking || !NAMED_AREAS.has(c.id)) && (!crowded || marking || !used || used.has(c.id)));
    return placeLabels(
      shown.map((c) => ({ ...c, gap: mode === "stats" ? Math.max(6 * unit, radiusOf(Math.max(enemy[c.id] ?? 0, ally[c.id] ?? 0)) + unit) : (marking ? 9 : 6) * unit })),
      font,
      utils.map((u): Box => [u.x + (u.dx - 12) * unit, u.y - 31 * unit, u.x + (u.dx + 12) * unit, u.y - 7 * unit]),
      vx,
      vx + vw,
    );
  }, [callouts, play, crowded, marking, mode, font, unit, utils, enemy, ally, vx, vw]);

  const routes = useMemo(
    () => play?.routes.map((r) => ({ fake: r.fake, lines: joinSegments(r.p.slice(1).map((to, i) => geometry.routes[`${r.p[i]}>${to}`] ?? [])) })) ?? [],
    [play, geometry],
  );
  const foe: Side = side === "TR" ? "CT" : "TR";
  // No round a cor é a do lado que morreu; nas estatísticas os lados se misturam, então é baixa (verde) e perda (vermelho).
  const [foeFill, allyFill] = mode === "stats" ? ["fill-kill", "fill-loss"] : [`fill-${foe}`, `fill-${side}`];

  return (
    <svg ref={svg} className="map" data-mode={mode} viewBox={geometry.viewBox.join(" ")} role="group" aria-label={`Mapa ${map.name}`}>
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="3.4" markerHeight="3.4" orient="auto">
          <path d="M0,0L8,4L0,8L2,4Z" className={`fill-${side}`} />
        </marker>
        <marker id="arrow-fake" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="3.8" markerHeight="3.8" orient="auto">
          <path d="M0,0L8,4L0,8L2,4Z" className="fill-fake" />
        </marker>
        <clipPath id="floor-clip">
          <path d={geometry.floor} clipRule="evenodd" />
        </clipPath>
      </defs>

      {/* Piso, relevo (cada nível clareia um pouco) e obstáculos. */}
      <path d={geometry.floor} className="floor" />
      <g clipPath="url(#floor-clip)">
        {geometry.relief.map((d, i) => (
          <path key={i} d={d} className="relief" />
        ))}
        {(["TR", "CT"] as const).map((s) => (
          <polygon key={s} points={poly(map.spawns[s])} className={`spawn spawn-${s}`} />
        ))}
        {(["A", "B"] as const).map((s) => (
          <polygon key={s} points={poly(map.sites[s])} className="site" />
        ))}
      </g>
      <path d={geometry.props} className="props" />
      <path d={geometry.floor} className="walls" />

      {(["A", "B"] as const).map((s) => {
        const [x, y] = center(map.sites[s]);
        return (
          <text key={s} x={x} y={y} className="site-letter" fontSize={Math.max(44, 24 * unit)}>
            {s}
          </text>
        );
      })}
      {!marking &&
        (["TR", "CT"] as const).map((s) => {
          const [x, y] = center(map.spawns[s]);
          return (
            <text key={s} x={x} y={y} className={`spawn-name fill-${s}`} fontSize={15 * unit}>
              {s}
            </text>
          );
        })}

      {routes.map((r, i) =>
        r.lines.map((line, k) => {
          const d = roundedPath(line, 14);
          const last = k === r.lines.length - 1;
          const next = r.lines[k + 1]?.[0];
          return (
            <g key={`${tactic!.name}-${i}-${k}`} className={r.fake ? "route route-fake" : `route stroke-${side}`} data-route={k === 0 ? "" : undefined}>
              <path d={d} className="route-casing" strokeWidth={7 * unit} />
              <path d={d} className="route-line" pathLength={r.fake ? undefined : 1} strokeWidth={3.2 * unit} markerEnd={last ? `url(#${r.fake ? "arrow-fake" : "arrow"})` : undefined} />
              {/* Troca de andar: liga as duas plantas com uma linha pontilhada. */}
              {next && <path d={`M${line.at(-1)}L${next}`} className="route-floor-change" strokeWidth={1.6 * unit} />}
            </g>
          );
        }),
      )}

      {/* Área coberta por smoke e molotov, por baixo dos nomes. */}
      {utils.map((u, i) => (u.t === "S" || u.t === "M" ? <circle key={i} cx={u.x} cy={u.y} r={u.t === "S" ? 27 : 21} className={`cover cover-${u.t}`} /> : null))}

      {callouts.map((c) => {
        const [e, a] = [enemy[c.id] ?? 0, ally[c.id] ?? 0];
        // Só no modo round o callout é um botão (mouse, toque, teclado e leitor de tela).
        const button = marking
          ? {
              role: "button",
              tabIndex: 0,
              "aria-label": `${c.name}: ${e} inimigo(s), ${a} aliado(s)`,
              onClick: () => onMark(c.id),
              onKeyDown: (ev: React.KeyboardEvent) => {
                if (ev.key !== "Enter" && ev.key !== " ") return;
                ev.preventDefault();
                onMark(c.id);
              },
            }
          : {};
        const spread = e && a ? 1 : 0;
        return (
          <g key={c.id} data-callout={c.id} className={marking ? "callout callout-button" : "callout"} {...button}>
            {marking && <circle cx={c.x} cy={c.y} r={Math.max(19, 17 * unit)} fill="transparent" />}
            {(marking || !NAMED_AREAS.has(c.id)) && <circle cx={c.x} cy={c.y} r={marking ? 5.5 * unit : dot} className={marking ? `dot target-${markTarget === "enemy" ? foe : side}` : "dot"} />}
            {mode !== "play" && e > 0 && (
              <g transform={`translate(${c.x - spread * radiusOf(e)} ${c.y})`} className={`death ${foeFill}`}>
                <circle r={radiusOf(e)} />
                <text fontSize={11 * unit}>{e}</text>
              </g>
            )}
            {mode !== "play" && a > 0 && (
              <g transform={`translate(${c.x + spread * radiusOf(a)} ${c.y})`} className={`death ${allyFill}`}>
                <circle r={radiusOf(a)} />
                <text fontSize={11 * unit}>{a}</text>
              </g>
            )}
            {/* Por cima das mortes, para o foco do teclado nunca sumir. */}
            {marking && <circle cx={c.x} cy={c.y} r={(e && a ? 21 : 13) * unit} strokeWidth={2.5 * unit} className="focus-ring" />}
          </g>
        );
      })}

      {labels.map((l) => (
        <text key={l.id} x={l.tx} y={l.ty} textAnchor={l.anchor} fontSize={font} strokeWidth={3 * unit} className="label">
          {l.name}
        </text>
      ))}

      {utils.map((u, i) => (
        <g key={i} data-util={u.t} transform={`translate(${u.x + u.dx * unit} ${u.y - 19 * unit}) scale(${unit})`}>
          <circle r="11.5" className="util-chip" />
          <g transform="scale(0.82)">
            <UtilShape type={u.t} />
          </g>
        </g>
      ))}
    </svg>
  );
}
