// Posição dos nomes no mapa: abaixo do ponto e, se colidir, acima ou ao lado.
export interface LabelInput {
  id: string;
  name: string;
  x: number;
  y: number;
  /** Distância do ponto ao texto, em unidades do mapa. */
  gap: number;
}
export interface Label extends LabelInput {
  /** Âncora do texto (centro horizontal ou borda, conforme `anchor`) e linha de base. */
  tx: number;
  ty: number;
  anchor: "middle" | "start" | "end";
}

export type Box = [x0: number, y0: number, x1: number, y1: number];

/** `size` = tamanho da fonte em unidades do mapa; `avoid` = áreas já ocupadas (ícones); `left`/`right` = bordas do mapa. */
export function placeLabels(items: LabelInput[], size: number, avoid: Box[] = [], left = -Infinity, right = Infinity): Label[] {
  const dots: Box[] = items.map(({ x, y, gap }) => [x - gap * 0.6, y - gap * 0.6, x + gap * 0.6, y + gap * 0.6]);
  const placed: Box[] = [...avoid];
  const overlap = (a: Box, b: Box) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  return items.map((it, index) => {
    const { gap } = it;
    const w = it.name.length * size * 0.56;
    const options: [Label["anchor"], number, number][] = [
      ["middle", it.x, it.y + gap + size * 0.8],
      ["middle", it.x, it.y - gap],
      ["start", it.x + gap, it.y + size * 0.35],
      ["end", it.x - gap, it.y + size * 0.35],
    ];
    let best = options[0];
    let bestBox: Box = [0, 0, 0, 0];
    let bestCost = Infinity;
    for (const [anchor, tx, ty] of options) {
      const x0 = anchor === "middle" ? tx - w / 2 : anchor === "start" ? tx : tx - w;
      const box: Box = [x0, ty - size * 0.8, x0 + w, ty + size * 0.25];
      // Nome cortado na borda é pior que nome encostado em outro.
      const cut = 10 * size * (Math.max(0, left - x0) + Math.max(0, x0 + w - right));
      const cost = cut + placed.reduce((s, b) => s + overlap(box, b), 0) + dots.reduce((s, b, k) => s + (k === index ? 0 : overlap(box, b)), 0);
      if (cost < bestCost) [best, bestBox, bestCost] = [[anchor, tx, ty], box, cost];
      if (cost === 0) break;
    }
    placed.push(bestBox);
    return { ...it, anchor: best[0], tx: best[1], ty: best[2] };
  });
}
