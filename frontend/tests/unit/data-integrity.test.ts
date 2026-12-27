// Integridade dos mapas: conteúdo coerente, tudo em cima do piso e rotas sem atravessar parede.
import { describe, expect, it } from "vitest";
import { MAPS, MAP_NAMES } from "../../src/data";
import { TYPES, getTactics } from "../../src/lib/tactics";

/** Converte o path do piso (só M/L/Z) em polígonos. */
const loops = (d: string) => d.split("Z").filter(Boolean).map((p) => p.slice(1).split("L").map((xy) => xy.split(",").map(Number)));

/** Dentro do piso pela regra evenodd, com tolerância `slack` em pixels do radar. */
function onFloor(floor: number[][][], x: number, y: number, slack: number): boolean {
  let inside = false;
  let near = Infinity;
  for (const loop of floor)
    loop.forEach(([x0, y0], i) => {
      const [x1, y1] = loop[(i + 1) % loop.length];
      if (y0 > y !== y1 > y && x < ((x1 - x0) * (y - y0)) / (y1 - y0) + x0) inside = !inside;
      const l2 = (x1 - x0) ** 2 + (y1 - y0) ** 2;
      const t = Math.max(0, Math.min(1, ((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / l2));
      near = Math.min(near, Math.hypot(x - x0 - t * (x1 - x0), y - y0 - t * (y1 - y0)));
    });
  return inside || near <= slack;
}

describe.each(MAP_NAMES)("%s", (name) => {
  const map = MAPS[name];
  const ids = new Set(map.callouts.map((c) => c.id));
  const floor = loops(map.geometry.floor);

  it("ids de callout e nomes de estratégia são únicos", () => {
    expect(ids.size).toBe(map.callouts.length);
    // O nome é a referência gravada no round.
    expect(new Set(map.tactics.map((t) => t.name)).size).toBe(map.tactics.length);
  });

  it("nenhum callout fica fora do mapa nem em cima de outro", () => {
    for (const c of map.callouts) {
      expect(onFloor(floor, c.x, c.y, 0), c.name).toBe(true);
      for (const o of map.callouts) if (o !== c) expect(Math.hypot(c.x - o.x, c.y - o.y), `${c.name} x ${o.name}`).toBeGreaterThan(30);
    }
  });

  it("cada bomb contém o próprio callout", () => {
    for (const [site, id] of [["A", "bomba"], ["B", "bombb"]] as const) {
      const c = map.callouts.find((x) => x.id === id)!;
      expect(onFloor([map.sites[site]], c.x, c.y, 8), id).toBe(true);
    }
  });

  it("rotas existem, são contínuas e não atravessam parede", () => {
    for (const t of map.tactics)
      for (const r of t.routes) {
        expect(r.p.length, t.name).toBeGreaterThan(1);
        for (let i = 0; i + 1 < r.p.length; i++) {
          const key = `${r.p[i]}>${r.p[i + 1]}`;
          const lines = map.geometry.routes[key];
          expect(lines, `${t.name}: rode scripts/map-gen/build.mjs (${key})`).toBeDefined();
          for (const [id, p] of [[r.p[i], lines[0][0]], [r.p[i + 1], lines.at(-1)!.at(-1)!]] as const) {
            const c = map.callouts.find((x) => x.id === id)!;
            expect(Math.hypot(c.x - p[0], c.y - p[1]), `${key} desatualizada`).toBeLessThan(2);
          }
          for (const line of lines)
            for (let k = 0; k + 1 < line.length; k++)
              for (let s = 0; s <= 1; s += 0.1) {
                const [x, y] = [0, 1].map((a) => line[k][a] + (line[k + 1][a] - line[k][a]) * s);
                expect(onFloor(floor, x, y, 5), `${key} em ${x.toFixed(0)},${y.toFixed(0)}`).toBe(true);
              }
        }
      }
  });

  it("nenhum trecho dá uma volta absurda (use `links` no mapa para portas, pulos e dutos)", () => {
    for (const [key, lines] of Object.entries(map.geometry.routes)) {
      const all = lines.flat();
      // Troca de andar: a distância entre as duas plantas não é caminho andado.
      const walked = lines.reduce((s, l) => s + l.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - l[i][0], p[1] - l[i][1]), 0), 0);
      expect(walked / Math.hypot(all.at(-1)![0] - all[0][0], all.at(-1)![1] - all[0][1]), key).toBeLessThan(2.5);
    }
  });

  it("utilitárias e tipos são válidos, e todo lado/bomb tem estratégia", () => {
    for (const t of map.tactics) {
      expect(TYPES[t.side], t.name).toContain(t.type);
      expect(t.steps.length, t.name).toBeGreaterThan(0);
      for (const u of t.utils) {
        expect(["S", "M", "F", "H"]).toContain(u.t);
        expect(ids.has(u.c), `${t.name}: ${u.c}`).toBe(true);
      }
    }
    for (const side of ["TR", "CT"] as const) for (const site of ["A", "B"] as const) expect(getTactics(map, side, site).length).toBeGreaterThan(1);
  });
});

describe("posições pedidas pelo usuário", () => {
  const at = (map: keyof typeof MAPS, id: string) => MAPS[map].callouts.find((c) => c.id === id)!;

  it("Cache: Squeaky em cima do Main A, com CT à esquerda e TR à direita", () => {
    expect(at("Cache", "squeaky").y).toBeLessThan(at("Cache", "maina").y - 80);
    expect(Math.abs(at("Cache", "squeaky").x - at("Cache", "maina").x)).toBeLessThan(40);
    expect(at("Cache", "ct").x).toBeLessThan(at("Cache", "tr").x);
  });

  it("Cache: Checkers fica no duto, entre o Meio e o Bomb B, com passagem direta do Meio", () => {
    const [meio, checkers, bomb] = ["meio", "checkers", "bombb"].map((id) => at("Cache", id));
    expect(checkers.y).toBeGreaterThan(meio.y);
    expect(checkers.y).toBeLessThan(bomb.y);
    const line = MAPS.Cache.geometry.routes["meio>checkers"].flat();
    const walked = line.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - line[i][0], p[1] - line[i][1]), 0);
    expect(walked).toBeLessThan(1.5 * Math.hypot(meio.x - checkers.x, meio.y - checkers.y));
  });

  it("Inferno: Xuxa e Nip são os dois corredores do Bomb A, um abaixo e outro acima", () => {
    const [xuxa, nip, bomb] = ["xuxa", "longo", "bomba"].map((id) => at("Inferno", id));
    expect(xuxa.y).toBeGreaterThan(bomb.y + 40);
    expect(nip.y).toBeLessThan(bomb.y - 40);
    for (const key of ["short>xuxa", "xuxa>bomba", "arco>longo", "longo>bomba"]) expect(MAPS.Inferno.geometry.routes[key], key).toBeDefined();
  });

  it("Inferno: Apês e Sacada são lugares separados", () => {
    expect(at("Inferno", "sacada").x - at("Inferno", "apes").x).toBeGreaterThan(80);
  });
});
