// Extrai o objeto MAPS do HTML legado e gera um módulo TypeScript por mapa.
// Uso único (mantido no repositório para reprodutibilidade): node scripts/extract-legacy-data.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const LEGACY = resolve(here, "../../BombCall CS2 - Pro Edition.html");
const OUT_DIR = resolve(here, "../src/data/maps");

const html = readFileSync(LEGACY, "utf8");

// Isola "const MAPS = { ... };" contando chaves, ignorando as que estão em strings/templates.
// Limitação: não trata comentários /* */ nem regex literais (o HTML atual não os usa; o teste de paridade confirma).
const start = html.indexOf("const MAPS = ");
if (start < 0) throw new Error("const MAPS não encontrado no HTML legado");
const objStart = html.indexOf("{", start);
let depth = 0;
let i = objStart;
let quote = null;
for (; i < html.length; i++) {
  const ch = html[i];
  if (quote) {
    if (ch === "\\") i++;
    else if (ch === quote) quote = null;
  } else if (ch === '"' || ch === "'" || ch === "`") {
    quote = ch;
  } else if (ch === "/" && html[i + 1] === "/") {
    // comentário de linha: pula até o fim da linha
    while (html[i] !== "\n") i++;
  } else if (ch === "{") depth++;
  else if (ch === "}") {
    depth--;
    if (depth === 0) break;
  }
}
const source = html.slice(objStart, i + 1);

// O literal é código nosso e versionado; avaliar num contexto isolado é suficiente.
const MAPS = vm.runInNewContext("(" + source + ")");

mkdirSync(OUT_DIR, { recursive: true });
for (const [name, data] of Object.entries(MAPS)) {
  const id = name.toLowerCase().replace(/ ii$/, "2").replace(/\s+/g, ""); // "Dust II" -> "dust2"
  const file = resolve(OUT_DIR, id + ".ts");
  // geometry vai como template literal (texto SVG preservado); o resto como JSON.
  const { geometry, ...rest } = data;
  const body = JSON.stringify(rest, null, 2).slice(0, -1).trimEnd();
  const escaped = geometry.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  const ts =
    `// GERADO por scripts/extract-legacy-data.mjs a partir do app legado. Não editar à mão.\n` +
    `import type { MapData } from "../types";\n\n` +
    `export const ${id}: MapData = {\n` +
    `  geometry: \`${escaped}\`,\n` +
    body.slice(1).replace(/^\n/, "\n") +
    `\n};\n`;
  writeFileSync(file, ts);
  console.log("gerado", file);
}
