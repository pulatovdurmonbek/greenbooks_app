// 🧩 Lug'at krossvordi — har qanday til uchun (koreys, ingliz, rus, arab, xitoy, yapon...).
// Savol: so'z / tarjima / rasm. Javob: tarjima yoki asl so'z. Rejimlar: til→o'zbek, o'zbek→til, aralash, rasmli.
// Kiritish: har bir so'z uchun o'z harflar paneli (hangul bo'g'ini, lotin, kirill — hammasi bitta katak).
// Ishlatish: LugatCW.open({ root, words:[{t, m, r?, pic?, img?}], lang:"ko", langName:"Koreyscha", mLang:"uz",
//   title, say?(text)→Promise, onExit(), onDone(stat) })
(function (g) {
  "use strict";
  const CSS = `
.lcw{--k-bg:var(--bg,#f4f6f5);--k-pan:var(--card,var(--panel,#fff));--k-ink:var(--ink,#16211f);--k-mute:var(--mute,#6b7a77);--k-line:var(--line,#d3dcda);
  --k-acc:#1d6b5c;--k-word:#dcefe8;--k-sel:#ffd75e;--k-ok:#1f8a4c;--k-bad:#c0392b;--k-blk:#22312e;color:var(--k-ink);font-family:inherit;max-width:640px;margin:0 auto;padding:0 0 12px}
.lcw *{box-sizing:border-box}.lcw button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lcw button:focus-visible{outline:3px solid var(--k-acc);outline-offset:2px}
.lcw .hd{display:flex;align-items:center;gap:8px;padding:10px 12px;position:sticky;top:0;z-index:5;background:var(--k-bg)}
.lcw .hd b{flex:1;font-size:16px;line-height:1.2;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lcw .hd .x{border:1.5px solid var(--k-line);background:var(--k-pan);border-radius:10px;width:38px;height:38px;font-size:18px}
.lcw .hd .tm{font-variant-numeric:tabular-nums;color:var(--k-mute);font-size:14px}
.lcw .in{padding:4px 14px}.lcw .in p{margin:6px 0;color:var(--k-mute);font-size:14px;line-height:1.45}
.lcw .modes{display:grid;gap:8px;margin:12px 0}
.lcw .mo{display:grid;grid-template-columns:46px 1fr;gap:10px;align-items:center;text-align:left;border:1.5px solid var(--k-line);background:var(--k-pan);border-radius:12px;padding:11px 12px}
.lcw .mo i{font-style:normal;font-size:26px;text-align:center}.lcw .mo b{display:block;font-size:15px}.lcw .mo small{color:var(--k-mute);font-size:12.5px}
.lcw .mo:disabled{opacity:.45}
.lcw .src{font-size:13px;color:var(--k-mute);border:1.5px dashed var(--k-line);border-radius:10px;padding:8px 10px;margin:8px 0}
.lcw .src label{display:flex;gap:8px;align-items:center;margin-top:6px;color:var(--k-ink)}
.lcw .clue{position:sticky;top:58px;z-index:4;display:flex;gap:10px;align-items:center;background:var(--k-acc);color:#fff;margin:0 8px;border-radius:12px;padding:8px 10px;min-height:62px}
.lcw .clue .pc{width:52px;height:52px;flex:none;border-radius:9px;background:rgba(255,255,255,.95);display:flex;align-items:center;justify-content:center;font-size:32px;overflow:hidden}
.lcw .clue .pc img{width:100%;height:100%;object-fit:cover}
.lcw .clue .tx{flex:1;min-width:0}.lcw .clue .tx b{font-size:18px;line-height:1.2;display:block;overflow-wrap:anywhere}
.lcw .clue .tx small{opacity:.85;font-size:12.5px}
.lcw .clue .sp{border:0;background:rgba(255,255,255,.18);color:#fff;border-radius:9px;width:40px;height:40px;font-size:18px;flex:none}
.lcw .board{overflow-x:auto;padding:12px 8px}
.lcw .grid{display:grid;margin:0 auto;width:max-content}
.lcw .c{position:relative;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid var(--k-blk);margin:-.5px;font-weight:700;color:#16211f;user-select:none}
.lcw .c.v{background:transparent;border-color:transparent}
.lcw .c .n{position:absolute;left:2px;top:1px;font-size:9px;font-weight:600;color:#6b7a77;line-height:1}
.lcw .c.w{background:var(--k-word)}.lcw .c.s{background:var(--k-sel)}
.lcw .c.ok{color:var(--k-ok)}.lcw .c.bad{color:var(--k-bad);background:#f8dcd8}.lcw .c.hint{color:#1f4fa3}
@media (prefers-reduced-motion:no-preference){.lcw .c.pop{animation:lcwpop .2s ease-out}@keyframes lcwpop{50%{transform:scale(1.14)}}}
.lcw .keys{position:sticky;bottom:0;z-index:5;background:var(--k-pan);border-top:1.5px solid var(--k-line);padding:8px 6px calc(8px + env(safe-area-inset-bottom,0px))}
.lcw .kr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.lcw .kr button{min-width:44px;height:46px;padding:0 8px;border:0;border-radius:9px;background:var(--k-bg);font-size:19px;font-weight:700;box-shadow:0 1.5px 0 var(--k-line)}
.lcw .kr button:active{background:var(--k-sel)}
.lcw .ka{display:flex;gap:6px;justify-content:center;margin-top:8px}
.lcw .ka button{border:1.5px solid var(--k-line);background:var(--k-bg);border-radius:9px;padding:7px 11px;font-size:13.5px}
.lcw .cl{padding:6px 14px;display:grid;gap:10px}.lcw .cl h4{margin:4px 0;font-size:13.5px;color:var(--k-mute)}
.lcw .cl p{margin:0;padding:6px 8px;border-radius:8px;display:flex;gap:8px;align-items:center;font-size:14.5px}
.lcw .cl p.on{background:var(--k-word)}.lcw .cl p.dn{color:var(--k-mute);text-decoration:line-through}
.lcw .cl p em{font-style:normal;font-size:20px}.lcw .cl p img{width:26px;height:26px;border-radius:5px;object-fit:cover}
.lcw .fin{text-align:center;padding:16px 14px}.lcw .fin .big{font-size:44px;margin:4px 0}
.lcw .fin .st{display:flex;justify-content:center;gap:18px;margin:10px 0;color:var(--k-mute);font-size:13px}.lcw .fin .st b{display:block;font-size:22px;color:var(--k-ink)}
.lcw table{width:100%;border-collapse:collapse;text-align:left;margin:8px 0}.lcw td{padding:7px 6px;border-bottom:1px solid var(--k-line);font-size:14.5px}
.lcw td small{display:block;color:var(--k-mute);font-size:12px}.lcw td.bd{color:var(--k-bad)}
.lcw .bt{display:block;width:100%;border:0;border-radius:11px;background:var(--k-acc);color:#fff;padding:12px;font-size:15px;font-weight:700;margin-top:8px}
.lcw .bt.g{background:transparent;color:var(--k-ink);border:1.5px solid var(--k-line)}
`;
  const VOICE = { ko: "ko-KR", en: "en-US", ru: "ru-RU", de: "de-DE", fr: "fr-FR", es: "es-ES", it: "it-IT", tr: "tr-TR", ar: "ar-SA", zh: "zh-CN", ja: "ja-JP", uz: "uz-UZ" };
  const UZD = ["O‘", "G‘", "SH", "CH"];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;

  /** So'zni kataklarga bo'lish. O'zbek lotinida O‘, G‘, SH, CH — bitta katak; hangul bo'g'ini — bitta katak. */
  function toks(word, lang) {
    let w = String(word || "").trim();
    if (lang === "uz") {
      w = w.toUpperCase().replace(/[ʻʼ`'’‘]/g, "‘").replace(/[^A-Z‘]/g, "");
      const o = [];
      for (let i = 0; i < w.length;) {
        const two = w.slice(i, i + 2);
        if (UZD.includes(two)) { o.push(two); i += 2; } else if (w[i] === "‘") i++; else { o.push(w[i]); i++; }
      }
      return o;
    }
    w = w.replace(/[\s\-.,!?;:'"“”«»()¿¡·・、。，！？\u200c\u200d]/g, "");
    try { w = w.toLocaleUpperCase(VOICE[lang] || undefined); } catch { w = w.toUpperCase(); }
    if (lang === "de") w = w.replace(/ẞ/g, "SS");
    return seg ? [...seg.segment(w)].map((x) => x.segment) : Array.from(w);
  }
  const shuf = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  /** Oddiy krossvord joylashtirgich: ko'p urinish, eng ko'p so'z va eng ixcham to'r tanlanadi. */
  function build(items, MAX = 12, tries = 70) {
    let best = null;
    for (let t = 0; t < tries; t++) {
      const order = t === 0 ? items.slice().sort((a, b) => b.a.length - a.a.length) : shuf(items).sort((a, b) => (b.a.length > 6) - (a.a.length > 6));
      const b = place(order, MAX);
      if (!b) continue;
      const sc = b.words.length * 100 - (b.w * b.h) / 3 + b.cross * 8;
      if (!best || sc > best.sc) best = { ...b, sc };
      if (best.words.length === items.length && t > 20) break;
    }
    return best;
  }
  function place(order, MAX) {
    const S = MAX * 2 + 4, G = new Map(), words = [], key = (r, c) => r * 1000 + c;
    const at = (r, c) => G.get(key(r, c));
    let cross = 0;
    function fits(a, r, c, d) {
      const dr = d ? 1 : 0, dc = d ? 0 : 1; let hit = 0;
      const br = r - dr, bc = c - dc, er = r + dr * a.length, ec = c + dc * a.length;
      if (at(br, bc) || at(er, ec)) return -1;
      for (let i = 0; i < a.length; i++) {
        const rr = r + dr * i, cc = c + dc * i, x = at(rr, cc);
        if (x) { if (x.ch !== a[i] || x[d ? "d" : "a"]) return -1; hit++; continue; }
        if (at(rr + dc, cc + dr) || at(rr - dc, cc - dr)) return -1;
      }
      return hit;
    }
    function bounds(extra) {
      let r0 = 1e9, r1 = -1e9, c0 = 1e9, c1 = -1e9;
      for (const k of G.keys()) { const r = Math.floor(k / 1000), c = k % 1000; r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
      if (extra) { r0 = Math.min(r0, extra[0]); r1 = Math.max(r1, extra[1]); c0 = Math.min(c0, extra[2]); c1 = Math.max(c1, extra[3]); }
      return [r0, r1, c0, c1];
    }
    function put(it, r, c, d) {
      const dr = d ? 1 : 0, dc = d ? 0 : 1;
      for (let i = 0; i < it.a.length; i++) {
        const k = key(r + dr * i, c + dc * i), x = G.get(k) || { ch: it.a[i] };
        x[d ? "d" : "a"] = true; G.set(k, x);
      }
      words.push({ ...it, r, c, d });
    }
    const first = order[0], left = [];
    put(first, S, S - Math.floor(first.a.length / 2), 0);
    for (const it of order.slice(1)) {
      const opts = [];
      for (const w of words) for (let i = 0; i < w.a.length; i++) for (let j = 0; j < it.a.length; j++) {
        if (w.a[i] !== it.a[j]) continue;
        const wr = w.r + (w.d ? i : 0), wc = w.c + (w.d ? 0 : i), d = w.d ? 0 : 1;
        const r = d ? wr - j : wr, c = d ? wc : wc - j;
        const h = fits(it.a, r, c, d);
        if (h <= 0) continue;
        const [r0, r1, c0, c1] = bounds([r, d ? r + it.a.length - 1 : r, c, d ? c : c + it.a.length - 1]);
        if (r1 - r0 + 1 > MAX || c1 - c0 + 1 > MAX) continue;
        opts.push({ r, c, d, s: h * 10 - (r1 - r0 + c1 - c0) + Math.random() * 3 });
      }
      if (!opts.length) { left.push(it); continue; }
      const o = opts.sort((a, b) => b.s - a.s)[0];
      cross += 1; put(it, o.r, o.c, o.d);
    }
    // kesishmagan so'zlar (masalan, hangul bo'g'inlari kam takrorlanadi) — bo'sh joyga alohida qo'yiladi
    for (const it of left) {
      const [r0, r1, c0, c1] = bounds(); let bestO = null;
      for (let d = 0; d < 2; d++) for (let r = r0 - 1 - (d ? it.a.length : 0); r <= r1 + 2; r++) for (let c = c0 - 1 - (d ? 0 : it.a.length); c <= c1 + 2; c++) {
        const h = fits(it.a, r, c, d); if (h < 0) continue;
        const B = bounds([r, d ? r + it.a.length - 1 : r, c, d ? c : c + it.a.length - 1]);
        const H = B[1] - B[0] + 1, W = B[3] - B[2] + 1; if (H > MAX + 2 || W > MAX) continue;
        const s = h * 50 - H * W + (W >= H ? 0 : -W) + Math.random();
        if (!bestO || s > bestO.s) bestO = { r, c, d, s, h };
      }
      if (bestO) { if (bestO.h) cross++; put(it, bestO.r, bestO.c, bestO.d); }
    }
    if (words.length < 2) return null;
    const [r0, r1, c0, c1] = bounds();
    const ws = words.map((w) => ({ ...w, r: w.r - r0, c: w.c - c0 }));
    // raqamlash: yuqoridan pastga, chapdan o'ngga
    const starts = [...new Set(ws.map((w) => w.r * 1000 + w.c))].sort((a, b) => a - b);
    ws.forEach((w) => (w.n = starts.indexOf(w.r * 1000 + w.c) + 1));
    return { w: c1 - c0 + 1, h: r1 - r0 + 1, words: ws.sort((a, b) => a.d - b.d || a.n - b.n), cross };
  }

  let K = null, CSSON = false;
  function open(o) {
    if (!CSSON) { const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); CSSON = true; }
    const words = dedupe(o.words || []);
    K = { o, words, root: typeof o.root === "string" ? document.querySelector(o.root) : o.root };
    menu();
  }
  function dedupe(ws) {
    const seen = new Set();
    return ws.map((w) => ({ t: String(w.t || "").trim(), m: String(w.m || "").trim().replace(/\s*[;,/(].*$/, ""), r: w.r || "", pic: w.pic || "", img: w.img || "" }))
      .filter((w) => { const k = w.t; if (!w.t || !w.m || seen.has(k)) return false; seen.add(k); return true; });
  }
  const V = () => K.root;
  function hdr(title, extra = "") { return `<div class="hd"><button class="x" data-k="exit" aria-label="Orqaga">←</button><b>${esc(title)}</b>${extra}</div>`; }
  function menu() {
    stopTimer();
    const o = K.o, ln = o.langName || o.lang, pics = K.words.filter((w) => w.pic || w.img).length, mL = o.mName || "O‘zbekcha";
    const enough = K.words.length >= 4;
    V().innerHTML = `<div class="lcw">${hdr(o.title || "Lug‘at krossvordi")}<div class="in">
      <p>${o.source ? esc(o.source) + " · " : ""}<b>${K.words.length}</b> ta so‘z. Savol katakda emas — tepada chiqadi, javobni pastdagi harflardan tering.</p>
      ${enough ? "" : `<p style="color:var(--k-bad)">Krossvord uchun kamida 4 ta so‘z kerak.</p>`}
      <div class="modes">
        <button class="mo" data-m="t2m" ${enough ? "" : "disabled"}><i>📖</i><span><b>${esc(ln)} → ${esc(mL)}</b><small>Savolda so‘z, javobga tarjimasini yozasiz</small></span></button>
        <button class="mo" data-m="m2t" ${enough ? "" : "disabled"}><i>✍️</i><span><b>${esc(mL)} → ${esc(ln)}</b><small>Savolda tarjima, javobga ${esc(ln.toLowerCase())} so‘zni yozasiz</small></span></button>
        <button class="mo" data-m="mix" ${enough ? "" : "disabled"}><i>🔀</i><span><b>Aralash</b><small>Ikkala yo‘nalish${pics ? " va rasmlar" : ""} bitta krossvordda</small></span></button>
        <button class="mo" data-m="pic" ${pics >= 4 ? "" : "disabled"}><i>🖼</i><span><b>Rasmli</b><small>${pics >= 4 ? `Rasmga qarab ${esc(ln.toLowerCase())} so‘zni yozasiz (${pics} ta rasm)` : "Bu darsda rasmli so‘zlar yetarli emas"}</small></span></button>
      </div>
      ${o.extra ? `<div class="src">${o.extra}</div>` : ""}
    </div></div>`;
    V().onclick = (e) => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.k === "exit") return exit();
      if (b.dataset.m) start(b.dataset.m);
    };
    o.onMenu?.(V());
  }
  function exit() { stopTimer(); try { speechSynthesis.cancel(); } catch {} const f = K.o.onExit; K = null; f?.(); }

  function start(mode) {
    const o = K.o, L = o.lang, M = o.mLang || "uz";
    let pool = K.words;
    if (mode === "pic") pool = pool.filter((w) => w.pic || w.img);
    const items = shuf(pool).slice(0, 26).map((w) => {
      let dir = mode === "mix" ? ((w.pic || w.img) && Math.random() < 0.34 ? "pic" : Math.random() < 0.5 ? "t2m" : "m2t") : mode;
      const ansT = dir !== "t2m";
      const a = toks(ansT ? w.t : w.m, ansT ? L : M);
      // juda uzun yoki bitta katakli javoblar — teskari yo'nalishga o'tkaziladi
      if ((a.length < 2 || a.length > 10) && mode === "mix") { dir = dir === "t2m" ? "m2t" : "t2m"; return mk(w, dir); }
      return { w, dir, a, ansLang: ansT ? L : M };
    }).filter(Boolean).filter((x) => x.a.length >= 2 && x.a.length <= 10);
    function mk(w, dir) { const ansT = dir !== "t2m"; const a = toks(ansT ? w.t : w.m, ansT ? L : M); return { w, dir, a, ansLang: ansT ? L : M }; }
    const pick = items.slice(0, 14);
    const b = build(pick);
    if (!b || b.words.length < 3) { V().querySelector(".in p").insertAdjacentHTML("afterend", `<p style="color:var(--k-bad)">So‘zlardan krossvord tuzib bo‘lmadi — boshqa rejimni tanlang.</p>`); return; }
    const grid = [...Array(b.h)].map(() => Array(b.w).fill(null));
    b.words.forEach((w, i) => w.a.forEach((ch, j) => { const r = w.r + (w.d ? j : 0), c = w.c + (w.d ? 0 : j); grid[r][c] = grid[r][c] || { ch, ws: [] }; grid[r][c].ws.push(i); }));
    K.g = { mode, b, grid, st: grid.map((row) => row.map((x) => (x ? "" : null))), ok: new Set(), hint: new Set(), bad: new Set(), wi: 0, pos: 0, t0: Date.now(), hints: 0, wrong: new Set() };
    K.g.pos = 0;
    play();
    startTimer();
  }
  let TM = 0;
  function startTimer() { stopTimer(); TM = setInterval(() => { const e = V()?.querySelector(".tm"); if (e && K?.g) e.textContent = fmt(Date.now() - K.g.t0); }, 1000); }
  function stopTimer() { clearInterval(TM); TM = 0; }
  const fmt = (ms) => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const cellsOf = (w) => w.a.map((_, j) => [w.r + (w.d ? j : 0), w.c + (w.d ? 0 : j)]);
  function picHTML(w, big) { return w.img ? `<img src="${esc(w.img)}" alt="" onerror="this.outerHTML='${esc(w.pic || "🖼")}'">` : esc(w.pic || (big ? "" : "")); }
  function clueOf(x) {
    const w = x.w, o = K.o;
    if (x.dir === "pic") return { pic: picHTML(w, true), txt: "Rasmda nima?", sub: `${o.langName || o.lang}da yozing`, sp: w.t };
    if (x.dir === "t2m") return { pic: w.img || w.pic ? picHTML(w, true) : "", txt: w.t, sub: (w.r ? w.r + " · " : "") + "tarjimasini yozing", sp: w.t };
    return { pic: w.img || w.pic ? picHTML(w, true) : "", txt: w.m, sub: `${o.langName || o.lang}da yozing`, sp: w.t };
  }
  function play() {
    const G = K.g, b = G.b, cur = b.words[G.wi], cl = clueOf(cur);
    const cs = Math.max(22, Math.min(44, Math.floor((Math.min(V().clientWidth || innerWidth, innerWidth) - 44) / b.w)));
    const curCells = new Set(cellsOf(cur).map(([r, c]) => r + ":" + c)), [sr, sc] = cellsOf(cur)[G.pos] || [];
    const nums = {}; b.words.forEach((w) => (nums[w.r + ":" + w.c] = w.n));
    let gh = "";
    for (let r = 0; r < b.h; r++) for (let c = 0; c < b.w; c++) {
      const x = G.grid[r][c];
      if (!x) { gh += `<div class="c v"></div>`; continue; }
      const k = r + ":" + c, v = G.st[r][c];
      const cls = ["c", curCells.has(k) ? "w" : "", r === sr && c === sc ? "s" : "", x.ws.every((i) => G.ok.has(i)) || x.ws.some((i) => G.ok.has(i)) ? "ok" : "", x.ws.some((i) => G.bad.has(i)) && !x.ws.some((i) => G.ok.has(i)) ? "bad" : "", G.hint.has(k) ? "hint" : ""].filter(Boolean).join(" ");
      gh += `<div class="${cls}" data-r="${r}" data-c="${c}" style="width:${cs}px;height:${cs}px;font-size:${Math.round(cs * (v.length > 1 ? 0.42 : 0.55))}px">${nums[k] ? `<span class="n">${nums[k]}</span>` : ""}${esc(v)}</div>`;
    }
    // shu so'z uchun harflar paneli: javob harflari + boshqa so'zlardan chalg'ituvchilar (bir xil yozuvda)
    const same = b.words.filter((w) => w.ansLang === cur.ansLang).flatMap((w) => w.a);
    const need = [...new Set(cur.a)], extra = shuf([...new Set(same)].filter((t) => !need.includes(t))).slice(0, Math.max(3, 10 - need.length));
    G.keys = G.keys?.wi === G.wi ? G.keys : { wi: G.wi, k: shuf([...need, ...extra]) };
    const list = (d) => b.words.map((w, i) => w.d === d ? `<p class="${i === G.wi ? "on" : ""} ${G.ok.has(i) ? "dn" : ""}" data-w="${i}"><b>${w.n}</b>${w.dir === "pic" ? (w.w.img ? `<img src="${esc(w.w.img)}" alt="" onerror="this.outerHTML='<em>${esc(w.w.pic || "🖼")}</em>'">` : `<em>${esc(w.w.pic)}</em>`) + " rasmda nima?" : esc(w.dir === "t2m" ? w.w.t : w.w.m)} <small style="color:var(--k-mute)">(${w.a.length})</small></p>` : "").join("");
    V().innerHTML = `<div class="lcw">${hdr(K.o.title || "Lug‘at krossvordi", `<span class="tm">${fmt(Date.now() - G.t0)}</span>`)}
      <div class="clue">${cl.pic ? `<div class="pc">${cl.pic}</div>` : ""}<div class="tx"><small>${cur.n} ${cur.d ? "▾ pastga" : "▸ o‘ngga"} · ${cur.a.length} katak</small><b>${esc(cl.txt)}</b><small>${esc(cl.sub)}</small></div><button class="sp" data-k="say" aria-label="Eshitish">🔊</button></div>
      <div class="board"><div class="grid" style="grid-template-columns:repeat(${b.w},${cs}px)">${gh}</div></div>
      <div class="cl"><section><h4>▸ O‘ngga</h4>${list(0)}</section><section><h4>▾ Pastga</h4>${list(1)}</section></div>
      <div class="keys"><div class="kr">${G.keys.k.map((t) => `<button data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
        <div class="ka"><button data-k="prev">‹ Oldingi</button><button data-k="del">⌫</button><button data-k="hint">💡 Harf</button><button data-k="show">👁 So‘z</button><button data-k="next">Keyingi ›</button></div></div></div>`;
    V().onclick = onTap;
  }
  function onTap(e) {
    const G = K.g, b = G.b, el = e.target.closest("[data-t],[data-k],[data-r],[data-w]"); if (!el) return;
    const cur = b.words[G.wi];
    if (el.dataset.k === "exit") return menu();
    if (el.dataset.k === "say") return say(clueOf(cur).sp);
    if (el.dataset.w) { G.wi = +el.dataset.w; G.pos = firstEmpty(b.words[G.wi]); return play(); }
    if (el.dataset.r) {
      const r = +el.dataset.r, c = +el.dataset.c, ws = G.grid[r][c].ws;
      const nw = ws.includes(G.wi) && ws.length > 1 && cellsOf(cur)[G.pos]?.join() === [r, c].join() ? ws.find((i) => i !== G.wi) : ws.includes(G.wi) ? G.wi : ws[0];
      G.wi = nw; G.pos = cellsOf(b.words[nw]).findIndex(([a, d]) => a === r && d === c); return play();
    }
    if (el.dataset.k === "prev" || el.dataset.k === "next") { G.wi = nextWord(el.dataset.k === "next" ? 1 : -1); G.pos = firstEmpty(b.words[G.wi]); return play(); }
    if (el.dataset.k === "del") {
      const cs = cellsOf(cur); let p = G.pos;
      if (!G.st[cs[p][0]][cs[p][1]] && p > 0) p--;
      const [r, c] = cs[p]; if (!lockedCell(r, c)) G.st[r][c] = "";
      G.pos = p; G.bad.delete(G.wi); return play();
    }
    if (el.dataset.k === "hint" || el.dataset.k === "show") {
      const cs = cellsOf(cur), idx = el.dataset.k === "show" ? cs.map((_, i) => i) : [cs.findIndex(([r, c], i) => G.st[r][c] !== cur.a[i]) ];
      idx.filter((i) => i >= 0).forEach((i) => { const [r, c] = cs[i]; G.st[r][c] = cur.a[i]; G.hint.add(r + ":" + c); });
      G.hints += el.dataset.k === "show" ? 3 : 1; G.wrong.add(cur.w.t);
      return after(cur);
    }
    if (el.dataset.t) {
      const cs = cellsOf(cur); let p = G.pos;
      // tayyor (yashil) katakdagi harfni bosgan bo'lsa — shunchaki keyingisiga o'tadi
      if (p < cs.length && lockedCell(...cs[p]) && G.st[cs[p][0]][cs[p][1]] === el.dataset.t) { G.pos = Math.min(p + 1, cs.length - 1); return play(); }
      while (p < cs.length && lockedCell(...cs[p])) p++;
      if (p >= cs.length) p = cs.findIndex(([r, c]) => !lockedCell(r, c));
      if (p < 0) return;
      const [r, c] = cs[p]; G.st[r][c] = el.dataset.t; G.pos = Math.min(p + 1, cs.length - 1);
      try { navigator.vibrate?.(8); } catch {}
      return after(cur);
    }
  }
  const lockedCell = (r, c) => K.g.grid[r][c].ws.some((i) => K.g.ok.has(i));
  const firstEmpty = (w) => { const i = cellsOf(w).findIndex(([r, c]) => !K.g.st[r][c]); return i < 0 ? 0 : i; };
  function nextWord(s) { const G = K.g, n = G.b.words.length; for (let k = 1; k <= n; k++) { const i = (G.wi + s * k + n * 2) % n; if (!G.ok.has(i)) return i; } return G.wi; }
  function after(cur) {
    const G = K.g, i = G.b.words.indexOf(cur), cs = cellsOf(cur), got = cs.map(([r, c]) => G.st[r][c]);
    // har bir to'lgan so'zni tekshiramiz (kesishgan so'zlar ham)
    G.b.words.forEach((w, j) => {
      if (G.ok.has(j)) return;
      const v = cellsOf(w).map(([r, c]) => G.st[r][c]);
      if (v.every(Boolean)) { if (v.join("|") === w.a.join("|")) { G.ok.add(j); G.bad.delete(j); if (j === i) say(w.w.t); } else { G.bad.add(j); G.wrong.add(w.w.t); } }
      else G.bad.delete(j);
    });
    if (G.ok.size === G.b.words.length) return finish();
    if (G.ok.has(i)) { G.wi = nextWord(1); G.pos = firstEmpty(G.b.words[G.wi]); }
    else if (got.every(Boolean)) { /* xato — o'sha so'zda qoladi */ }
    play();
  }
  function finish() {
    stopTimer();
    const G = K.g, ms = Date.now() - G.t0, used = G.b.words.map((w) => w.w), wrong = used.filter((w) => G.wrong.has(w.t));
    const stars = G.hints === 0 && !wrong.length ? "🏆" : G.hints <= 3 ? "🎉" : "👍";
    const stat = { words: used.length, ms, hints: G.hints, wrong: wrong.map((w) => w.t), mode: G.mode };
    try { navigator.vibrate?.([20, 40, 20]); } catch {}
    V().innerHTML = `<div class="lcw">${hdr("Tayyor!")}<div class="fin"><div class="big">${stars}</div><h2 style="margin:4px 0">Krossvord yechildi</h2>
      <div class="st"><div><b>${used.length}</b>so‘z</div><div><b>${fmt(ms)}</b>vaqt</div><div><b>${G.hints}</b>yordam</div></div>
      <table>${used.map((w) => `<tr><td${G.wrong.has(w.t) ? ' class="bd"' : ""}>${w.img ? `<img src="${esc(w.img)}" alt="" style="width:28px;height:28px;border-radius:5px;object-fit:cover;vertical-align:middle;margin-right:6px" onerror="this.outerHTML='${esc(w.pic)} '">` : w.pic ? esc(w.pic) + " " : ""}<b>${esc(w.t)}</b>${w.r ? `<small>${esc(w.r)}</small>` : ""}</td><td>${esc(w.m)}</td><td><button class="x" data-s="${esc(w.t)}" style="border:0;background:none;font-size:18px" aria-label="Eshitish">🔊</button></td></tr>`).join("")}</table>
      ${wrong.length ? `<p style="color:var(--k-bad);font-size:13.5px">Qizil so‘zlarda qiynaldingiz — ularni yana bir bor takrorlang.</p>` : ""}
      <button class="bt" data-k="again">🔁 Yangi krossvord (shu so‘zlar)</button>
      ${wrong.length >= 4 ? `<button class="bt g" data-k="wrong">🎯 Faqat qiyin so‘zlardan</button>` : ""}
      <button class="bt g" data-k="menu">Rejimni almashtirish</button><button class="bt g" data-k="exit">Chiqish</button></div></div>`;
    V().onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.s) return say(b.dataset.s);
      if (b.dataset.k === "again") return start(G.mode);
      if (b.dataset.k === "wrong") { K.words = K.words.filter((w) => G.wrong.has(w.t)); return start(G.mode === "pic" ? "mix" : G.mode); }
      if (b.dataset.k === "menu") return menu();
      if (b.dataset.k === "exit") return exit();
    };
    K.o.onDone?.(stat);
  }
  async function say(text) {
    if (!text) return;
    if (K.o.say) { try { if (await K.o.say(text)) return; } catch {} }
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = VOICE[K.o.lang] || K.o.lang; u.rate = 0.85; speechSynthesis.speak(u); } catch {}
  }
  g.LugatCW = { open, tokens: toks, build };
})(window);
