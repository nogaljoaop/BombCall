// Rotas entre callouts pela malha de navegação do jogo: nenhuma linha atravessa parede.
import { simplify } from "./trace.mjs";

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Distância de um ponto a um segmento. */
export function toSegment(p, a, b) {
  const l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
  const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l)) : 0;
  return dist(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
}

/** Distância até o polígono (0 se dentro). */
function toPolygon(p, poly) {
  let inside = false;
  let best = Infinity;
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside;
    best = Math.min(best, toSegment(p, a, b));
  });
  return inside ? 0 : best;
}

/**
 * Calcula os trechos "origem>destino" usados pelas estratégias do mapa.
 * Cada trecho é uma lista de linhas; há mais de uma quando a rota muda de andar (Nuke).
 */
export function buildRoutes(areas, toPx, cfg, map) {
  const lower = (n) => cfg.floorZ !== undefined && n.z < cfg.floorZ && n.c[1] >= cfg.lowerTop;
  const nodes = new Map();
  for (const [id, { poly, links }] of areas) {
    const pts = poly.map(toPx);
    const c = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
    const z = poly.reduce((s, p) => s + p[2], 0) / poly.length;
    nodes.set(id, { id, pts, c, z, links });
  }
  // Só vale a parte da malha ligada à base TR (existem ilhas em telhados e enfeites).
  const callouts = new Map(map.callouts.map((c) => [c.id, c]));
  const nearest = (c, allowed) => {
    const isLower = Boolean(c.lower);
    const p = [c.x, c.y - (isLower ? cfg.lowerDy : 0)];
    let best;
    let bestD = Infinity;
    for (const n of nodes.values()) {
      if ((allowed && !allowed.has(n.id)) || lower(n) !== isLower) continue;
      const d = toPolygon(p, n.pts);
      if (d < bestD) [best, bestD] = [n, d];
    }
    return { node: best, p, off: bestD };
  };
  const reach = new Set();
  const stack = [nearest(callouts.get("tr")).node.id];
  while (stack.length) {
    const id = stack.pop();
    if (reach.has(id)) continue;
    reach.add(id);
    stack.push(...nodes.get(id).links.filter((l) => nodes.has(l)));
  }

  const find = (from, to) => {
    const g = new Map([[from.id, 0]]);
    const prev = new Map();
    const open = new Map([[from.id, dist(from.c, to.c)]]);
    const done = new Set();
    while (open.size) {
      let id;
      let f = Infinity;
      for (const [k, v] of open) if (v < f) [id, f] = [k, v];
      if (id === to.id) break;
      open.delete(id);
      done.add(id);
      const n = nodes.get(id);
      for (const l of n.links) {
        const m = nodes.get(l);
        if (!m || done.has(l)) continue;
        // Subir ou cair custa um pouco mais: prefere rampas e escadas a pulos.
        const cost = g.get(id) + dist(n.c, m.c) + Math.max(0, Math.abs(m.z - n.z) - 30) * 2;
        if (cost < (g.get(l) ?? Infinity)) {
          g.set(l, cost);
          prev.set(l, id);
          open.set(l, cost + dist(m.c, to.c));
        }
      }
    }
    if (!g.has(to.id)) return null;
    const path = [to.id];
    while (path[0] !== from.id) path.unshift(prev.get(path[0]));
    return path.map((id) => nodes.get(id));
  };

  /** Estica a linha: remove pontos enquanto o trecho reto continua dentro do corredor, com folga. */
  const pull = (path, start, end) => {
    const ids = new Set(path.flatMap((n) => [n.id, ...n.links]));
    const zone = [...ids].map((id) => nodes.get(id)).filter(Boolean);
    const free = (p) => zone.some((n) => toPolygon(p, n.pts) < 1.2);
    const clear = (a, b, margin) => {
      const l = dist(a, b);
      if (l < 1) return true;
      const nx = (-(b[1] - a[1]) / l) * margin;
      const ny = ((b[0] - a[0]) / l) * margin;
      for (let s = 0; s <= l; s += 2.5) {
        const p = [a[0] + ((b[0] - a[0]) * s) / l, a[1] + ((b[1] - a[1]) * s) / l];
        if (!free([p[0] + nx, p[1] + ny]) || !free([p[0] - nx, p[1] - ny])) return false;
      }
      return true;
    };
    const stretch = (pts) => {
      const out = [pts[0]];
      for (let i = 0; i < pts.length - 1; ) {
        let j = pts.length - 1;
        while (j > i + 1 && !clear(pts[i], pts[j], 4)) j--;
        if (j === i + 1) {
          j = Math.min(pts.length - 1, i + 4); // sem folga, avança pouco por vez
          while (j > i + 1 && !clear(pts[i], pts[j], 0)) j--;
        }
        out.push(pts[j]);
        i = j;
      }
      return out;
    };
    // Segunda passada de trás para a frente, com pontos intermediários, tira os ziguezagues que sobram.
    const first = stretch([start, ...path.map((n) => n.c), end]);
    const dense = first.flatMap((p, i) => {
      const q = first[i + 1];
      if (!q) return [p];
      const n = Math.max(1, Math.ceil(dist(p, q) / 10));
      return Array.from({ length: n }, (_, k) => [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n]);
    });
    return simplify(stretch(dense.reverse()).reverse(), 1.5);
  };

  const routes = {};
  for (const t of map.tactics)
    for (const r of t.routes)
      for (let i = 0; i + 1 < r.p.length; i++) {
        const key = `${r.p[i]}>${r.p[i + 1]}`;
        if (routes[key]) continue;
        // Ligação desenhada à mão (porta, pulo, duto) vale no lugar do caminho calculado.
        if (map.links?.[key]) {
          routes[key] = map.links[key];
          continue;
        }
        const [ca, cb] = [callouts.get(r.p[i]), callouts.get(r.p[i + 1])];
        if (!ca || !cb) throw new Error(`${map.name} / ${t.name}: callout desconhecido em ${key}`);
        const [a, b] = [nearest(ca, reach), nearest(cb, reach)];
        if (a.off > 12 || b.off > 12) console.warn(`  ${map.name} ${key}: callout longe do piso (${a.off.toFixed(0)}, ${b.off.toFixed(0)})`);
        const path = find(a.node, b.node);
        if (!path) throw new Error(`${map.name}: sem caminho para ${key}`);
        // Quebra por andar e aplica o deslocamento do andar de baixo.
        const parts = [];
        for (const n of path) {
          const low = lower(n);
          if (!parts.length || parts.at(-1).low !== low) parts.push({ low, nodes: [] });
          parts.at(-1).nodes.push(n);
        }
        routes[key] = parts.map(({ low, nodes: ns }, k) => {
          const s = k === 0 ? a.p : ns[0].c;
          const e = k === parts.length - 1 ? b.p : ns.at(-1).c;
          return pull(ns, s, e).map(([x, y]) => [Math.round(x), Math.round(y) + (low ? cfg.lowerDy : 0)]);
        });
      }
  return routes;
}
