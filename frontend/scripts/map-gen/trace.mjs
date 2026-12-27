// Raster -> vetor: contornos de máscaras binárias, simplificação e filtros auxiliares.
import { SIZE } from "./cs2-files.mjs";

const N = SIZE * SIZE;

/** Simplificação de Ramer–Douglas–Peucker. */
export function simplify(points, eps) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let best = 0;
  let at = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const d = len ? Math.abs((b[0] - a[0]) * (a[1] - y) - (a[0] - x) * (b[1] - a[1])) / len : Math.hypot(x - a[0], y - a[1]);
    if (d > best) [best, at] = [d, i];
  }
  if (best <= eps) return [a, b];
  return [...simplify(points.slice(0, at + 1), eps).slice(0, -1), ...simplify(points.slice(at), eps)];
}

const area = (pts) => Math.abs(pts.reduce((s, [x, y], i) => s + x * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * y, 0) / 2);

/** Contornos fechados de uma máscara, simplificados. Furos saem como contornos próprios (usar fill-rule evenodd). */
export function contours(mask, { eps, minArea }) {
  const on = (x, y) => x >= 0 && y >= 0 && x < SIZE && y < SIZE && mask[y * SIZE + x];
  const W = SIZE + 1;
  // Arestas de borda, orientadas com o lado cheio à direita, indexadas pelo ponto inicial.
  const next = new Map();
  const add = (x0, y0, x1, y1) => {
    const k = y0 * W + x0;
    if (!next.has(k)) next.set(k, []);
    next.get(k).push([x1, y1]);
  };
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      if (!on(x, y)) continue;
      if (!on(x, y - 1)) add(x, y, x + 1, y);
      if (!on(x + 1, y)) add(x + 1, y, x + 1, y + 1);
      if (!on(x, y + 1)) add(x + 1, y + 1, x, y + 1);
      if (!on(x - 1, y)) add(x, y + 1, x, y);
    }
  const loops = [];
  for (const [k, outs] of next)
    while (outs.length) {
      const start = [k % W, Math.floor(k / W)];
      const loop = [start];
      let cur = outs.pop();
      while (cur[0] !== start[0] || cur[1] !== start[1]) {
        loop.push(cur);
        cur = next.get(cur[1] * W + cur[0]).pop();
      }
      if (area(loop) < minArea) continue;
      // Divide no ponto mais distante para o RDP funcionar em curva fechada.
      let far = 0;
      loop.forEach(([x, y], i) => {
        if (Math.hypot(x - start[0], y - start[1]) > Math.hypot(loop[far][0] - start[0], loop[far][1] - start[1])) far = i;
      });
      const half = simplify(loop.slice(0, far + 1), eps).slice(0, -1);
      const pts = [...half, ...simplify([...loop.slice(far), start], eps).slice(0, -1)];
      if (pts.length > 2) loops.push(pts);
    }
  return loops;
}

/** Contornos -> atributo `d` do SVG, com deslocamento vertical opcional. */
export const toPath = (loops, dy = 0) => loops.map((l) => "M" + l.map(([x, y]) => `${x},${y + dy}`).join("L") + "Z").join("");

/** Dilata (grow > 0) ou erode (grow < 0) uma máscara com um quadrado de raio |grow|. */
export function morph(mask, grow) {
  const r = Math.abs(grow);
  const want = grow > 0 ? 1 : 0;
  const pass = (src, step) => {
    const out = src.slice();
    for (let i = 0; i < N; i++) if (src[i] === want) for (let k = -r; k <= r; k++) if (i + k * step >= 0 && i + k * step < N) out[i + k * step] = want;
    return out;
  };
  return pass(pass(mask, 1), SIZE);
}

/** Componentes conectados: lista de índices de pixel por componente. */
export function components(mask) {
  const seen = new Uint8Array(N);
  const out = [];
  for (let i = 0; i < N; i++) {
    if (!mask[i] || seen[i]) continue;
    const comp = [i];
    seen[i] = 1;
    for (let q = 0; q < comp.length; q++)
      for (const j of [comp[q] - 1, comp[q] + 1, comp[q] - SIZE, comp[q] + SIZE])
        if (j >= 0 && j < N && mask[j] && !seen[j]) {
          seen[j] = 1;
          comp.push(j);
        }
    out.push(comp);
  }
  return out;
}

/** Preenche polígonos (em pixels) num raster, guardando o maior valor `z` por pixel. */
export function fillPolygon(raster, pts, z) {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(SIZE - 1, Math.ceil(Math.max(...ys))); y++) {
    const xs = [];
    pts.forEach(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % pts.length];
      if (y0 <= y + 0.5 !== y1 <= y + 0.5) xs.push(x0 + ((y + 0.5 - y0) / (y1 - y0)) * (x1 - x0));
    });
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2)
      for (let x = Math.max(0, Math.round(xs[k])); x < Math.min(SIZE, xs[k + 1]); x++) {
        const i = y * SIZE + x;
        if (!(raster[i] >= z)) raster[i] = z;
      }
  }
}
