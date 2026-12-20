// Krossvord to'r generatori (Deno va brauzer/Node uchun umumiy).
// O'zbek alifbosi: O‘, G‘, SH, CH, NG — bitta katak.
export const DIGRAPHS = ["O‘", "G‘", "SH", "CH", "NG"];

export function normWord(w) {
  return String(w || "").toUpperCase().trim()
    .replace(/[ʻʼ`'’‘]/g, "‘").replace(/[^A-Z‘]/g, "");
}

/** So'zni kataklarga bo'lish: ["SH","O","X"] */
export function tokens(word) {
  const w = normWord(word), out = [];
  for (let i = 0; i < w.length;) {
    const two = w.slice(i, i + 2);
    if (two === "NG" && w[i + 2] === "‘") { out.push("N"); i += 1; }
    else if (DIGRAPHS.includes(two)) { out.push(two); i += 2; }
    else if (w[i] === "‘") { i++; }
    else { out.push(w[i]); i++; }
  }
  return out;
}

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/**
 * items: [{answer, clue}] -> {w,h,grid,words}
 * opts: {max: maksimal o'lcham (15), tries: 60, seed, scan: skanvord uchun savol kataklari}
 */
export function buildCrossword(items, opts = {}) {
  const MAX = opts.max || 15, tries = opts.tries || 60, rand = rng(opts.seed || Date.now());
  const pool = items.map((x) => ({ clue: String(x.clue || "").trim(), ans: tokens(x.answer), raw: x.answer }))
    .filter((x) => x.ans.length >= 2 && x.ans.length <= MAX && x.clue);
  // takror javoblarni olib tashlash
  const seen = new Set();
  const uniq = pool.filter((x) => { const k = x.ans.join(""); if (seen.has(k)) return false; seen.add(k); return true; });
  let best = null;
  for (let t = 0; t < tries; t++) {
    const order = uniq.slice().sort((a, b) => (b.ans.length - a.ans.length) + (rand() - 0.5) * 6);
    const res = place(order, MAX, rand, !!opts.scan);
    const score = res.words.length * 100 + res.cross * 8 - (res.w * res.h) / 10;
    if (!best || score > best.score) best = { ...res, score };
  }
  return finalize(best, !!opts.scan);
}

function place(order, MAX, rand, scan) {
  const G = new Map(); // "r,c" -> letter
  const Q = new Set(); // skanvord: savol kataklari
  const key = (r, c) => r + "," + c;
  const words = [];
  let minR = 0, maxR = 0, minC = 0, maxC = 0, cross = 0;
  const get = (r, c) => G.get(key(r, c));
  function fits(w, r, c, dir) {
    const dr = dir === "d" ? 1 : 0, dc = dir === "a" ? 1 : 0, L = w.length;
    const r2 = r + dr * (L - 1), c2 = c + dc * (L - 1);
    const nMinR = Math.min(minR, r - (scan ? dr : 0)), nMaxR = Math.max(maxR, r2), nMinC = Math.min(minC, c - (scan ? dc : 0)), nMaxC = Math.max(maxC, c2);
    if (words.length && (nMaxR - nMinR + 1 > MAX || nMaxC - nMinC + 1 > MAX)) return -1;
    if (get(r - dr, c - dc) !== undefined || get(r2 + dr, c2 + dc) !== undefined) return -1;
    let x = 0;
    for (let i = 0; i < L; i++) {
      const rr = r + dr * i, cc = c + dc * i, cur = get(rr, cc);
      if (scan && Q.has(key(rr, cc))) return -1;
      if (cur !== undefined) {
        if (cur !== w[i]) return -1;
        x++;
      } else {
        // yon qo'shnilar bo'sh bo'lishi kerak
        if (get(rr + dc, cc + dr) !== undefined || get(rr - dc, cc - dr) !== undefined) return -1;
      }
    }
    if (words.length && x === 0) return -1;
    if (x === L) return -1;
    return x;
  }
  function put(w, r, c, dir, item) {
    const dr = dir === "d" ? 1 : 0, dc = dir === "a" ? 1 : 0;
    for (let i = 0; i < w.length; i++) G.set(key(r + dr * i, c + dc * i), w[i]);
    if (scan) Q.add(key(r - dr, c - dc));
    minR = Math.min(minR, r - (scan ? dr : 0)); minC = Math.min(minC, c - (scan ? dc : 0));
    maxR = Math.max(maxR, r + dr * (w.length - 1)); maxC = Math.max(maxC, c + dc * (w.length - 1));
    words.push({ r, c, dir, ans: w, clue: item.clue });
  }
  const skipped = [];
  for (const item of order) {
    const w = item.ans;
    if (!words.length) { put(w, 0, 0, "a", item); continue; }
    let cand = [];
    for (const pw of words) {
      const pdr = pw.dir === "d" ? 1 : 0, pdc = pw.dir === "a" ? 1 : 0;
      for (let i = 0; i < pw.ans.length; i++) for (let j = 0; j < w.length; j++) {
        if (pw.ans[i] !== w[j]) continue;
        const rr = pw.r + pdr * i, cc = pw.c + pdc * i, dir = pw.dir === "a" ? "d" : "a";
        const r = dir === "d" ? rr - j : rr, c = dir === "a" ? cc - j : cc;
        const x = fits(w, r, c, dir);
        if (x > 0) cand.push({ r, c, dir, x: x + rand() * 0.9 });
      }
    }
    if (!cand.length) { skipped.push(item); continue; }
    cand.sort((a, b) => b.x - a.x);
    const ch = cand[0];
    cross += Math.floor(ch.x);
    put(w, ch.r, ch.c, ch.dir, item);
  }
  return { G, words, minR, maxR, minC, maxC, cross, w: maxC - minC + 1, h: maxR - minR + 1 };
}

function finalize(b, scan) {
  const w = b.maxC - b.minC + 1, h = b.maxR - b.minR + 1;
  const grid = Array.from({ length: h }, () => Array(w).fill(null));
  for (const [k, v] of b.G) {
    const [r, c] = k.split(",").map(Number);
    grid[r - b.minR][c - b.minC] = v;
  }
  const words = b.words.map((x) => ({ ...x, r: x.r - b.minR, c: x.c - b.minC }));
  // klassik raqamlash: chapdan o'ngga, yuqoridan pastga
  const starts = new Map();
  let n = 0;
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
    const here = words.filter((x) => x.r === r && x.c === c);
    if (here.length) { n++; starts.set(r + "," + c, n); }
  }
  for (const x of words) { x.n = starts.get(x.r + "," + x.c); x.len = x.ans.length; }
  words.sort((a, b) => (a.dir === b.dir ? a.n - b.n : a.dir === "a" ? -1 : 1));
  const out = { w, h, grid, words: words.map(({ n, dir, r, c, len, clue, ans }) => ({ n, dir, r, c, len, clue, ans })) };
  if (scan) {
    // savol kataklari: so'z boshidan oldingi katak
    const clues = {};
    for (const x of out.words) {
      const qr = x.dir === "d" ? x.r - 1 : x.r, qc = x.dir === "a" ? x.c - 1 : x.c;
      const k = qr + "," + qc;
      (clues[k] = clues[k] || []).push({ dir: x.dir, n: x.n, clue: x.clue });
    }
    out.clueCells = clues;
  }
  return out;
}
