// Linha quebrada -> path SVG com cantos arredondados.
export function roundedPath(points: number[][], radius: number): string {
  if (points.length < 2) return "";
  const toward = (a: number[], b: number[], r: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const k = Math.min(r, l / 2) / l;
    return `${(a[0] + (b[0] - a[0]) * k).toFixed(1)},${(a[1] + (b[1] - a[1]) * k).toFixed(1)}`;
  };
  let d = `M${points[0]}`;
  for (let i = 1; i < points.length - 1; i++) d += `L${toward(points[i], points[i - 1], radius)}Q${points[i]} ${toward(points[i], points[i + 1], radius)}`;
  return `${d}L${points.at(-1)}`;
}

/** Junta os trechos de uma rota em linhas contínuas; quebra só onde muda de andar. */
export function joinSegments(segments: number[][][][]): number[][][] {
  const lines: number[][][] = [];
  for (const seg of segments)
    for (const line of seg) {
      const last = lines.at(-1)?.at(-1);
      if (last && last[0] === line[0][0] && last[1] === line[0][1]) lines.at(-1)!.push(...line.slice(1));
      else lines.push([...line]);
    }
  return lines;
}
