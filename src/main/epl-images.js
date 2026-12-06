/**
 * Sprite previews for the EPL .json Editor, read straight from the asset
 * bundle that sits next to each .json.
 *
 * EPL finds a .json's bundle the same way: same folder, the .json's file name
 * without its extension ("wotcpromos.json" → "wotcpromos").
 *
 * The work happens in a worker thread (epl-images-worker.js). Only the bundle
 * of the file open in the editor is loaded, it is held in memory only, and
 * nothing is written to disk. The worker is stopped when the editor closes the
 * file or after a few idle minutes, which frees the memory.
 */
const path = require('path');
const fs = require('fs');
const { Worker } = require('worker_threads');

const IDLE_MS = 3 * 60 * 1000;
const MAX_SIZE = 1024;

// An unpacked copy is used when the app is packaged: a worker cannot start
// from inside app.asar (see asarUnpack in package.json).
const WORKER_FILE = path.join(__dirname, 'epl-images-worker.js').replace(/app\.asar([\\/])/, 'app.asar.unpacked$1');

let worker = null, seq = 0, idleTimer = null;
const pending = new Map();
let openFor = null;           // json path whose bundle is loaded

function stop() {
  if (idleTimer) { clearTimeout(idleTimer); idleTimer = null; }
  if (worker) { try { worker.terminate(); } catch {} }
  worker = null; openFor = null;
  for (const [, p] of pending) p.reject(new Error('Image reader stopped'));
  pending.clear();
}

function touch() {
  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = setTimeout(stop, IDLE_MS);
}

function call(msg) {
  if (!worker) {
    worker = new Worker(WORKER_FILE);
    worker.on('message', m => { const p = pending.get(m.id); if (!p) return; pending.delete(m.id); m.ok ? p.resolve(m) : p.reject(new Error(m.error)); });
    worker.on('error', e => { console.warn('[epl-images] worker error:', e.message); stop(); });
    worker.on('exit', () => { if (worker) { worker = null; openFor = null; } });
  }
  touch();
  const id = ++seq;
  return new Promise((resolve, reject) => { pending.set(id, { resolve, reject }); worker.postMessage({ ...msg, id }); });
}

const bundleFor = jsonAbs => path.join(path.dirname(jsonAbs), path.basename(jsonAbs, path.extname(jsonAbs)));

/** Load the bundle that goes with this .json. `checked` is eplJson._check's answer. */
async function open(checked) {
  const bundlePath = bundleFor(checked.abs);
  let st = null;
  try { st = fs.statSync(bundlePath); } catch {}
  if (!st?.isFile()) { await close(); return { available: false, reason: 'no-bundle', bundle: path.basename(bundlePath) }; }
  try {
    const r = await call({ type: 'open', bundlePath });
    openFor = checked.abs;
    return { available: true, bundle: path.basename(bundlePath), count: r.count || 0 };
  } catch (e) {
    openFor = null;
    return { available: false, reason: 'unreadable', error: e.message, bundle: path.basename(bundlePath) };
  }
}

/** One sprite as a PNG data URL, scaled to fit max × max, or null. */
async function image(checked, name, max) {
  if (!worker || openFor !== checked.abs || !name) return null;
  const size = Math.max(16, Math.min(MAX_SIZE, Number(max) || 128));
  try {
    const r = await call({ type: 'image', name: String(name), max: size });
    if (!r.image) return null;
    return { url: `data:image/png;base64,${Buffer.from(r.image.png).toString('base64')}`, width: r.image.width, height: r.image.height };
  } catch (e) {
    console.warn(`[epl-images] ${name}:`, e.message);
    return null;
  }
}

async function close() {
  // Stopping the worker is what gives the memory back.
  stop();
  return { success: true };
}

module.exports = { open, image, close, bundleFor };
