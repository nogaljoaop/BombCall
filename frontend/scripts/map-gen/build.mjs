// Gera src/data/geometry/<mapa>.json: contorno, relevo, obstáculos e rotas de cada mapa.
// A fonte são os arquivos do CS2 instalado (só leitura). Nenhuma textura do jogo é copiada: o que vai
// para o repositório são contornos vetoriais simplificados e caminhos calculados na malha de navegação.
// Rodar em frontend/ depois de mudar callouts ou rotas em src/data/maps/:
//   node scripts/map-gen/build.mjs [mapa] ["C:/caminho/do/game/csgo"]
import fs from "node:fs";
import { SIZE, openVpk, readNav, readRadar } from "./cs2-files.mjs";
import { components, contours, fillPolygon, morph, toPath } from "./trace.mjs";
import { buildRoutes, toSegment } from "./routes.mjs";

const CSGO = process.argv[3] ?? "C:/Program Files (x86)/Steam/steamapps/common/Counter-Strike Global Offensive/game/csgo";
const ONLY = process.argv[2];
const N = SIZE * SIZE;

// Origem e escala de cada radar: resource/overviews/de_<mapa>.txt.
const MAPS = {
  mirage: { pos: [-3230, 1713], scale: 5 },
  inferno: { pos: [-2087, 3870], scale: 4.9 },
  dust2: { pos: [-2476, 3239], scale: 4.4 },
  // Nuke tem dois andares: o de baixo é desenhado abaixo do principal, deslocado `lowerDy` pixels. Acima de
  // `lowerTop` (sala da Rampa) os dois radares mostram o mesmo lugar, então só o principal vale.
  nuke: { pos: [-3453, 2887], scale: 7, floorZ: -495, lowerDy: 425, lowerTop: 393 },
  ancient: { pos: [-2953, 2164], scale: 5 },
  anubis: { pos: [-2796, 3328], scale: 5.22 },
  cache: { pos: [-2000, 3250], scale: 5.5 },
};
const RELIEF_LEVELS = 6;

/** Relevo: máscaras "altura >= nível" a partir da malha, suavizadas e recortadas no contorno. */
function relief(mask, areas, toPx, keep) {
  const z = new Float32Array(N).fill(NaN);
  for (const { poly } of areas.values()) {
    const h = poly.reduce((s, c) => s + c[2], 0) / poly.length;
    if (keep(h)) fillPolygon(z, poly.map(toPx), h);
  }
  // Espalha a altura até as paredes (a malha não encosta nelas).
  let frontier = [];
  for (let i = 0; i < N; i++) if (!Number.isNaN(z[i])) frontier.push(i);
  while (frontier.length) {
    const grown = [];
    for (const i of frontier)
      for (const j of [i - 1, i + 1, i - SIZE, i + SIZE])
        if (j >= 0 && j < N && mask[j] && Number.isNaN(z[j])) {
          z[j] = z[i];
          grown.push(j);
        }
    frontier = grown;
  }
  for (let i = 0; i < N; i++) if (!mask[i]) z[i] = NaN;
  // Média em caixa só com pixels do piso, para o relevo não ter dentes.
  const blur = (src, step) => {
    const out = src.slice();
    for (let i = 0; i < N; i++) {
      if (Number.isNaN(src[i])) continue;
      let sum = 0;
      let n = 0;
      for (let k = -4; k <= 4; k++) {
        const v = src[i + k * step];
        if (v === v && v !== undefined) (sum += v), n++;
      }
      out[i] = sum / n;
    }
    return out;
  };
  let smooth = z;
  for (let k = 0; k < 2; k++) smooth = blur(blur(smooth, 1), SIZE);
  const sorted = smooth.filter((v) => !Number.isNaN(v)).sort();
  const [lo, hi] = [sorted[Math.floor(sorted.length * 0.02)], sorted[Math.floor(sorted.length * 0.98)]];
  return Array.from({ length: RELIEF_LEVELS - 1 }, (_, l) => {
    const t = lo + ((hi - lo) * (l + 1)) / RELIEF_LEVELS;
    return contours(Uint8Array.from(smooth, (v) => (v >= t ? 1 : 0)), { eps: 1.6, minArea: 160 });
  });
}

/** Obstáculos (caixas, carros, muros): manchas compactas que destoam da cor mediana em volta. */
function props(px, mask, lines) {
  const R = 18;
  const diff = new Uint8Array(N);
  // As bordas coloridas dos bombs e das bases no radar não são obstáculos.
  const nearLine = (x, y) => lines.some((poly) => poly.some((a, k) => toSegment([x, y], a, poly[(k + 1) % poly.length]) < 3.5));
  const hist = new Uint16Array(256);
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const i = y * SIZE + x;
      if (!mask[i]) continue;
      let most = 0;
      for (let c = 0; c < 3; c++) {
        hist.fill(0);
        let n = 0;
        for (let v = Math.max(0, y - R); v <= Math.min(SIZE - 1, y + R); v += 3)
          for (let u = Math.max(0, x - R); u <= Math.min(SIZE - 1, x + R); u += 3) {
            const j = v * SIZE + u;
            if (mask[j]) hist[px[j * 4 + c]]++, n++;
          }
        let acc = 0;
        let median = 0;
        while ((acc += hist[median]) * 2 < n) median++;
        most = Math.max(most, Math.abs(px[i * 4 + c] - median));
      }
      if (most > 26 && !nearLine(x, y)) diff[i] = 1;
    }
  const solid = morph(morph(diff, -2), 2);
  const out = new Uint8Array(N);
  for (const comp of components(solid)) {
    let [x0, x1, y0, y1] = [SIZE, 0, SIZE, 0];
    for (const i of comp) {
      const [x, y] = [i % SIZE, Math.floor(i / SIZE)];
      [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x), Math.min(y0, y), Math.max(y1, y)];
    }
    const [w, h] = [x1 - x0 + 1, y1 - y0 + 1];
    // Fora: ruído pequeno, regiões grandes (outro piso) e linhas finas de contorno.
    if (comp.length < 45 || comp.length > 2600 || Math.max(w, h) > 90 || comp.length / (w * h) < 0.42) continue;
    for (const i of comp) out[i] = 1;
  }
  return contours(out, { eps: 1.3, minArea: 24 });
}

const pak = openVpk(`${CSGO}/pak01_dir.vpk`);
for (const [id, cfg] of Object.entries(MAPS)) {
  if (ONLY && ONLY !== id) continue;
  const areas = readNav(openVpk(`${CSGO}/maps/de_${id}.vpk`)(`maps/de_${id}.nav`));
  const toPx = ([x, y]) => [(x - cfg.pos[0]) / cfg.scale, (cfg.pos[1] - y) / cfg.scale];
  const floors = [{ file: id, dy: 0, alpha: 45, keep: (z) => !cfg.floorZ || z >= cfg.floorZ }];
  if (cfg.floorZ) floors.push({ file: `${id}_lower`, dy: cfg.lowerDy, alpha: 200, keep: (z) => z < cfg.floorZ });

  const mod = await import(`../../src/data/maps/${id}.ts`);
  const out = { viewBox: [], floor: "", relief: Array(RELIEF_LEVELS - 1).fill(""), props: "" };
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const f of floors) {
    const px = readRadar(pak(`panorama/images/overheadmaps/de_${f.file}_radar_psd.vtex_c`));
    const raw = new Uint8Array(N);
    for (let i = 0; i < N; i++) raw[i] = px[i * 4 + 3] > f.alpha && (!f.dy || i >= cfg.lowerTop * SIZE) ? 1 : 0;
    // Descarta sujeira solta na textura, longe do mapa.
    const mask = new Uint8Array(N);
    const atEdge = (i) => i % SIZE === 0 || i % SIZE === SIZE - 1;
    for (const comp of components(raw)) if (comp.length > 400 && !comp.some(atEdge)) for (const i of comp) mask[i] = 1;
    // Tapa buracos pequenos (objetos semitransparentes) sem apagar pilares, e fecha frestas de 1 pixel.
    const holes = mask.map((v) => 1 - v);
    for (const comp of components(holes)) if (comp.length < 220) for (const i of comp) mask[i] = 1;
    mask.set(morph(morph(mask, 1), -1));
    const lines = [mod[id].sites, mod[id].spawns].flatMap((s) => Object.values(s)).map((poly) => poly.map(([x, y]) => [x, y - f.dy]));
    const outline = contours(mask, { eps: 1.1, minArea: 30 });
    for (const loop of outline)
      for (const [x, y] of loop) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y + f.dy), Math.max(x1, x), Math.max(y1, y + f.dy)];
    out.floor += toPath(outline, f.dy);
    relief(mask, areas, toPx, f.keep).forEach((loops, l) => (out.relief[l] += toPath(loops, f.dy)));
    out.props += toPath(props(px, mask, lines), f.dy);
  }
  const pad = 26;
  out.viewBox = [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad];
  out.routes = buildRoutes(areas, toPx, cfg, mod[id]);
  const json = JSON.stringify(out);
  fs.writeFileSync(`src/data/geometry/${id}.json`, json + "\n");
  console.log(id, out.viewBox.join(" "), `${(json.length / 1024).toFixed(0)} KB`, `${Object.keys(out.routes).length} trechos`);
}
