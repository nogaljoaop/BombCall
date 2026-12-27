// Leitura (somente leitura) dos arquivos do CS2 instalado: pacotes VPK, textura do radar e malha .nav.
import fs from "node:fs";

/** Abre um pacote VPK pelo índice e devolve um leitor de arquivos internos. */
export function openVpk(path) {
  const b = fs.readFileSync(path);
  const header = b.readUInt32LE(4) === 2 ? 28 : 12;
  const treeSize = b.readUInt32LE(8);
  const entries = new Map();
  let p = header;
  const str = () => {
    const end = b.indexOf(0, p);
    const s = b.toString("utf8", p, end);
    p = end + 1;
    return s;
  };
  // A árvore é extensão > pasta > nome, cada nível terminado por string vazia.
  for (let ext; (ext = str()); )
    for (let dir; (dir = str()); )
      for (let name; (name = str()); ) {
        const preload = b.readUInt16LE(p + 4);
        const e = { archive: b.readUInt16LE(p + 6), offset: b.readUInt32LE(p + 8), length: b.readUInt32LE(p + 12) };
        p += 18;
        e.preload = b.subarray(p, p + preload);
        p += preload;
        entries.set(`${dir === " " ? "" : dir + "/"}${name}.${ext}`, e);
      }
  return (name) => {
    const e = entries.get(name);
    if (!e) throw new Error(`${name} não existe em ${path}`);
    if (e.archive === 0x7fff) return Buffer.concat([e.preload, b.subarray(header + treeSize + e.offset, header + treeSize + e.offset + e.length)]);
    const fd = fs.openSync(path.replace("_dir.vpk", `_${String(e.archive).padStart(3, "0")}.vpk`), "r");
    const data = Buffer.alloc(e.length);
    fs.readSync(fd, data, 0, e.length, e.offset);
    fs.closeSync(fd);
    return Buffer.concat([e.preload, data]);
  };
}

/**
 * Descompacta um bloco LZ4 de tamanho final conhecido.
 * Laços simples de propósito: uma versão com closure dava bytes diferentes na primeira chamada do processo (Node 26).
 */
function lz4(src, size) {
  const out = new Uint8Array(size);
  let i = 0;
  let j = 0;
  while (i < src.length) {
    const token = src[i++];
    let literals = token >> 4;
    if (literals === 15) {
      let c = 255;
      while (c === 255) {
        c = src[i++];
        literals += c;
      }
    }
    for (let k = 0; k < literals; k++) out[j++] = src[i++];
    if (i >= src.length) break; // o último bloco só tem literais
    const offset = src[i] + src[i + 1] * 256;
    i += 2;
    let match = (token & 15) + 4;
    if (match === 19) {
      let c = 255;
      while (c === 255) {
        c = src[i++];
        match += c;
      }
    }
    for (let k = 0; k < match; k++) {
      out[j] = out[j - offset];
      j++;
    }
  }
  if (j !== size) throw new Error(`LZ4: esperava ${size} bytes, saíram ${j}`);
  return out;
}

export const SIZE = 1024;

/** Radar do jogo (textura BGRA8888 1024x1024 em LZ4), devolvido como pixels BGRA. */
export function readRadar(vtex) {
  return lz4(vtex.subarray(vtex.readUInt32LE(0)), SIZE * SIZE * 4);
}

/** Malha de navegação (.nav v36): Map de id -> { poly: [x,y,z][], links: id[] }, em coordenadas do jogo. */
export function readNav(b) {
  const KV3_END = Buffer.from("00ddeeff", "hex");
  if (b.readUInt32LE(0) !== 0xfeedface || b.readUInt32LE(4) !== 36) throw new Error("versão de .nav não suportada");
  let p = b.indexOf(KV3_END, 12) + 4;
  const u32 = () => ((p += 4), b.readUInt32LE(p - 4));
  const f32 = () => ((p += 4), b.readFloatLE(p - 4));
  const corners = Array.from({ length: u32() }, () => [f32(), f32(), f32()]);
  const polys = Array.from({ length: u32() }, () => {
    const poly = Array.from({ length: b[p++] }, () => corners[u32()]);
    u32();
    return poly;
  });
  p = b.indexOf(KV3_END, p) + 4;
  const areas = new Map();
  for (let n = u32(); n > 0; n--) {
    const id = u32();
    p += 9; // atributos (8) e tipo de corpo (1)
    const poly = polys[u32()];
    u32();
    const links = [];
    for (let k = 0; k < poly.length; k++)
      for (let c = u32(); c > 0; c--) {
        links.push(u32());
        u32();
      }
    p += 5; // contadores antigos, sempre vazios
    for (let k = 0; k < 2; k++) for (let c = u32(); c > 0; c--) u32(); // escadas de mão
    areas.set(id, { poly, links });
  }
  return areas;
}
