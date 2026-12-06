/**
 * Reads sprites out of an Enhanced Prefab Loader asset bundle for the EPL .json
 * Editor. Runs in a worker thread so opening a large bundle and decoding its
 * textures never freezes the manager's window.
 *
 * Nothing is written to disk. The bundle is held in memory only while its
 * .json is open in the editor, and decoded images are kept in a small memory
 * cache that is dropped with it.
 *
 * Uses unity-asset-reader and unity-asset-reader-texture (MIT; the texture
 * decoder texture2ddecoder-wasm is MIT/Apache-2.0).
 */
const { parentPort } = require('worker_threads');
const fs = require('fs');
const { load } = require('unity-asset-reader');
const zlib = require('zlib');
const { decodeImage } = require('unity-asset-reader-texture');

const CACHE_MAX = 300;          // decoded thumbnails kept for the open bundle

let cur = null;                 // { bundlePath, mtimeMs, byName: Map, cache: Map }

const key = s => String(s || '').trim().toLowerCase();

function open(bundlePath) {
  const st = fs.statSync(bundlePath);
  if (cur && cur.bundlePath === bundlePath && cur.mtimeMs === st.mtimeMs) return { count: cur.spriteCount };
  cur = null;
  const env = load({ name: bundlePath.split(/[\\/]/).pop(), data: fs.readFileSync(bundlePath) });
  const byName = new Map();
  let spriteCount = 0;
  // Sprites first; a Texture2D of the same name is the fallback, for a field
  // that names a texture that has no sprite.
  for (const a of env.assets('Sprite')) { spriteCount++; if (!byName.has(key(a.name))) byName.set(key(a.name), a); }
  for (const a of env.assets('Texture2D')) if (!byName.has(key(a.name))) byName.set(key(a.name), a);
  cur = { bundlePath, mtimeMs: st.mtimeMs, byName, cache: new Map(), spriteCount };
  return { count: spriteCount };
}

/** A compressed RGBA PNG (the library's own encoder stores pixels uncompressed). */
const CRC = (() => { const t = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; } return t; })();
function crc32(buf) { let c = -1; for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ -1) >>> 0; }
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function encodePng({ data, width, height }) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) Buffer.from(data.buffer, data.byteOffset + y * width * 4, width * 4).copy(raw, y * (width * 4 + 1) + 1);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 6 })), chunk('IEND', Buffer.alloc(0))]);
}

/** Shrink RGBA pixels to fit inside max × max, averaging each source area. */
function shrink(rgba, w, h, max) {
  const scale = Math.min(1, max / Math.max(w, h));
  if (scale >= 1) return { data: rgba, width: w, height: h };
  const nw = Math.max(1, Math.round(w * scale)), nh = Math.max(1, Math.round(h * scale));
  const out = new Uint8Array(nw * nh * 4);
  for (let y = 0; y < nh; y++) {
    const y0 = Math.floor(y * h / nh), y1 = Math.max(y0 + 1, Math.floor((y + 1) * h / nh));
    for (let x = 0; x < nw; x++) {
      const x0 = Math.floor(x * w / nw), x1 = Math.max(x0 + 1, Math.floor((x + 1) * w / nw));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let yy = y0; yy < y1; yy++) {
        let p = (yy * w + x0) * 4;
        for (let xx = x0; xx < x1; xx++, p += 4) {
          const al = rgba[p + 3];
          r += rgba[p] * al; g += rgba[p + 1] * al; b += rgba[p + 2] * al; a += al; n++;
        }
      }
      const o = (y * nw + x) * 4;
      if (a) { out[o] = r / a; out[o + 1] = g / a; out[o + 2] = b / a; }
      out[o + 3] = a / n;
    }
  }
  return { data: out, width: nw, height: nh };
}

async function image(name, max) {
  if (!cur) return null;
  const k = `${key(name)}@${max}`;
  if (cur.cache.has(k)) {
    const hit = cur.cache.get(k);
    cur.cache.delete(k); cur.cache.set(k, hit);            // most recently used last
    return hit;
  }
  const asset = cur.byName.get(key(name));
  if (!asset) return null;
  const forBundle = cur;
  const img = await decodeImage(asset);
  if (cur !== forBundle) return null;                      // another file was opened meanwhile
  if (!img?.width || !img?.height) return null;
  const small = shrink(img.rgba, img.width, img.height, max);
  const png = encodePng(small);
  const out = { png, width: img.width, height: img.height };
  cur.cache.set(k, out);
  while (cur.cache.size > CACHE_MAX) cur.cache.delete(cur.cache.keys().next().value);
  return out;
}

// Requests are handled one at a time, in order.
let chain = Promise.resolve();
parentPort.on('message', msg => {
  chain = chain.then(async () => {
    try {
      if (msg.type === 'open') parentPort.postMessage({ id: msg.id, ok: true, ...open(msg.bundlePath) });
      else if (msg.type === 'image') parentPort.postMessage({ id: msg.id, ok: true, image: await image(msg.name, msg.max) });
      else if (msg.type === 'close') { cur = null; parentPort.postMessage({ id: msg.id, ok: true }); }
    } catch (e) {
      parentPort.postMessage({ id: msg.id, ok: false, error: e?.message || String(e) });
    }
  });
});
