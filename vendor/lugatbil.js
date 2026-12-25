// 🎱 Lug'at bilyardi — oq sharda so'z, rangli sharlarda tarjimalar. To'g'ri tarjimani cho'ntakka tushirsangiz so'z almashadi.
// LugatBil.open({ root, title, lang, langName, say?(text), onExit(), groups:[{ name, note?, items:[{ ic, name, sub?, words? | load():Promise<words> }] }] })
//   words: [{ t: so'z, m: tarjima, r?: o'qilishi }]
(function (g) {
  "use strict";
  const CSS = `
.lbl{--b-ink:var(--ink,#16211f);--b-mute:var(--mute,#5f6f6b);--b-line:var(--line,#d3dcda);--b-pan:var(--card,var(--panel,#fff));color:var(--b-ink);max-width:560px;margin:0 auto;font-family:inherit;-webkit-user-select:none;user-select:none}
.lbl *{box-sizing:border-box}.lbl button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;margin:0}.lbl button:focus-visible{outline:3px solid #1d6b5c;outline-offset:2px}
.lbl .h{display:flex;align-items:center;gap:8px;padding:8px 10px}.lbl .h b{flex:1;min-width:0;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lbl .ic{border:1.5px solid var(--b-line);background:var(--b-pan);border-radius:10px;min-width:40px;height:40px;padding:0 9px;font-size:16px}
.lbl .sc{font-variant-numeric:tabular-nums;font-size:14px;color:var(--b-mute)}
.lbl .st{padding:0 14px 16px}.lbl .st h3{margin:16px 0 4px;font-size:17px}.lbl .st p{margin:4px 0 8px;font-size:14px;line-height:1.45;color:var(--b-mute)}
.lbl .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px}
.lbl .it{display:flex;gap:9px;align-items:center;text-align:left;border:1.5px solid var(--b-line);background:var(--b-pan);border-radius:12px;padding:10px;min-height:54px}.lbl .it i{font-style:normal;font-size:23px}.lbl .it b{display:block;font-size:14.5px;line-height:1.2}.lbl .it small{color:var(--b-mute);font-size:12px}
.lbl .sg{display:flex;border:1.5px solid var(--b-line);border-radius:12px;overflow:hidden;margin:8px 0}.lbl .sg button{flex:1;border:0;background:var(--b-pan);padding:10px 6px;font-size:14px}.lbl .sg .on{background:#1d6b5c;color:#fff}
.lbl .w{display:flex;align-items:center;gap:10px;margin:0 10px 6px;background:#fff;color:#16211f;border:1.5px solid #cfd9d6;border-radius:14px;padding:4px 8px 4px 12px;height:auto;min-height:62px}
.lbl .w .o{width:30px;height:30px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#fff,#dfe3e2 70%,#b9c2bf);box-shadow:0 2px 5px #0004}
.lbl .w div{flex:1;min-width:0}.lbl .w b{display:block;font-size:21px;line-height:1.15;overflow-wrap:anywhere}.lbl .w small{color:#5f6f6b;font-size:13px}.lbl .w.ok{background:#d9f2e2;border-color:#1f8a4c}.lbl .w.no{background:#fbe1dd;border-color:#c0392b}
.lbl .w .ic{background:#eef4f2;border-color:#cfd9d6;color:#16211f}
.lbl .p{display:flex;gap:8px;justify-content:center;padding:0 8px}.lbl canvas{touch-action:none;display:block;border-radius:14px}
.lbl .s{width:64px;flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px}.lbl .s input{writing-mode:vertical-lr;direction:rtl;flex:1;min-height:80px;width:34px;accent-color:#c47b19;touch-action:none}
.lbl .go{width:64px;height:64px;border-radius:50%;border:0;background:#c0392b;color:#fff!important;font-weight:700;font-size:15px}.lbl .go:disabled{opacity:.45}
.lbl .c{display:flex;gap:6px;overflow-x:auto;padding:7px 10px;scrollbar-width:none}.lbl .c button{flex:none;border:1.5px solid var(--b-line);background:var(--b-pan);border-radius:999px;padding:7px 12px;font-size:14px;white-space:nowrap}.lbl .c .on{background:#1d6b5c;border-color:#1d6b5c;color:#fff}
.lbl .bt{display:block;width:100%;border:0;border-radius:12px;background:#1d6b5c;color:#fff!important;padding:13px;font-weight:700;margin-top:10px!important}.lbl .bt.g{background:var(--b-pan);color:var(--b-ink)!important;border:1.5px solid var(--b-line)}
.lbl canvas{box-shadow:0 10px 26px #0005,0 0 0 1px #0003}.lbl .go{background:radial-gradient(circle at 35% 28%,#ff8a72,#d23a2a 55%,#8f1d12);box-shadow:0 5px 14px #a3261a77,inset 0 -3px 6px #0004;transition:transform .1s}.lbl .go:active{transform:scale(.92)}.lbl .w{transition:background .25s,border-color .25s}.lbl .w.ok{animation:lok .45s cubic-bezier(.2,1.7,.4,1)}.lbl .w.no{animation:lno .35s}@keyframes lok{from{transform:scale(.93)}}@keyframes lno{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}.lbl .w.nw b{animation:lnw .35s}@keyframes lnw{from{transform:translateY(12px);opacity:0}}.lbl .it{transition:transform .12s}.lbl .it:active{transform:scale(.96)}@media(prefers-reduced-motion:reduce){.lbl *{animation:none!important;transition:none!important}}
.lbl .er{border-bottom:1px solid var(--b-line);padding:8px 0;font-size:15px}`;
  const COL = ["#d0261e", "#1d4fb8", "#e08a00", "#5b2a86", "#0f8a8a", "#a3195b", "#6b4a1e", "#33691e"];
  const W = 60, H = 88, R = 3.5, M = 4.5, PK = [[0, 0, 6.2], [W, 0, 6.2], [-.8, H / 2, 5.1], [W + .8, H / 2, 5.1], [0, H, 6.2], [W, H, 6.2]];
  const MAXV = 165, FR = 46, N = 8;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LS = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* yo'q */ } } };
  const buzz = (t) => { try { g.Telegram?.WebApp?.HapticFeedback?.notificationOccurred(t); } catch { /* yo'q */ } };
  /** Bir xil so'z yoki bir xil tarjima ikki sharda chiqmasin */
  function uniq(ws) {
    const a = new Set(), b = new Set(), out = [];
    for (const w of ws || []) { const t = String(w.t || "").trim(), m = String(w.m || "").trim().replace(/'/g, "‘"), k1 = t.toLowerCase(), k2 = m.toLowerCase(); if (!t || !m || a.has(k1) || b.has(k2)) continue; a.add(k1); b.add(k2); out.push({ t, m, r: w.r || "", pic: w.pic || "" }); }
    return out;
  }
  let raf = 0, S = null, O = null, tk = 0;

  function speak(text) {
    if (O.say) return void O.say(text);
    try { const u = new SpeechSynthesisUtterance(text); u.lang = { en: "en-US", ko: "ko-KR", ru: "ru-RU", de: "de-DE", es: "es-ES", fr: "fr-FR", it: "it-IT", tr: "tr-TR", ar: "ar-SA", zh: "zh-CN", ja: "ja-JP" }[O.lang] || O.lang; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* ovoz yo'q */ }
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; tk++; removeEventListener("resize", size); S = null; }

  function open(o) {
    stop(); O = o;
    if (!document.getElementById("lblcss")) { const s = document.createElement("style"); s.id = "lblcss"; s.textContent = CSS; document.head.append(s); }
    const segs = o.segs || [{ key: "lbil_dir", opts: [["tm", `${o.langName} → tarjima`], ["mt", `Tarjima → ${o.langName}`]] }];
    o.root.innerHTML = `<div class="lbl"><div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(o.title || "🎱 Lug‘at bilyardi")}</b></div><div class="st">
      <p>${o.intro || "Oq sharda so‘z yozilgan. Uning tarjimasi yozilgan sharni cho‘ntakka tushiring — so‘z almashadi. Pastdagi ro‘yxatdan istagan so‘zni o‘zingiz ham tanlaysiz."}</p>
      ${segs.map((s, i) => `<div class="sg">${s.opts.map((x) => `<button data-d="${i}:${x[0]}">${esc(x[1])}</button>`).join("")}</div>`).join("")}
      ${o.groups.map((gr, i) => `<h3>${esc(gr.name)}</h3>${gr.note ? `<p>${esc(gr.note)}</p>` : ""}<div class="gr">${gr.items.map((x, j) => `<button class="it" data-i="${i}:${j}"><i>${x.ic}</i><span><b>${esc(x.name)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span></button>`).join("")}</div>`).join("")}</div></div>`;
    const E = o.root.firstElementChild, seg = () => E.querySelectorAll("[data-d]").forEach((b) => { const [i, v] = b.dataset.d.split(":"), s = segs[i]; b.classList.toggle("on", LS.get(s.key, s.opts[0][0]) === v); }); seg();
    E.querySelector("[data-x]").onclick = () => { stop(); o.onExit(); };
    E.querySelectorAll("[data-d]").forEach((b) => b.onclick = () => { const [i, v] = b.dataset.d.split(":"); LS.set(segs[i].key, v); seg(); });
    E.querySelectorAll("[data-i]").forEach((b) => b.onclick = async () => {
      const [i, j] = b.dataset.i.split(":"), it = o.groups[i].items[j], my = ++tk, nm = b.querySelector("b"), old = nm.textContent;
      let ws = it.words;
      if (!ws) { nm.textContent = "Yuklanmoqda…"; b.disabled = true; try { ws = await it.load(); } catch { ws = null; } if (my !== tk || !b.isConnected) return; b.disabled = false; nm.textContent = old; }
      ws = uniq(ws);
      if (ws.length < 3) { const sm = b.querySelector("small") || nm.parentNode.appendChild(document.createElement("small")); sm.textContent = "So‘zlar yuklanmadi yoki hali kam. Boshqasini tanlang."; return; }
      o.play ? o.play(it, ws) : start(it, ws);
    });
    scrollTo(0, 0);
  }

  function start(it, words) {
    cancelAnimationFrame(raf); raf = 0; removeEventListener("resize", size);
    const q = shuf(words).slice(0, 24);
    S = { it, words, q, total: q.length, dir: LS.get("lbil_dir", "tm"), balls: [], cur: null, ok: 0, shots: 0, bad: new Map(), a: -Math.PI / 2, p: .5, move: false, fx: [], tr: [], miss: 0, done: false };
    O.root.innerHTML = `<div class="lbl"><div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(it.name)}</b><span class="sc"></span></div>
      <div class="w"><span class="o"></span><div><b></b><small></small></div><button class="ic" data-s aria-label="Eshitish">🔊</button></div>
      <div class="p"><canvas></canvas><div class="s"><b class="pv">50%</b><input type="range" aria-label="Zarba kuchi" min="5" max="100" value="50"><small>Kuch</small><button class="ic" data-h style="width:64px;font-size:13px">Yordam</button><button class="go">Zarba</button></div></div>
      <div class="c"></div></div>`;
    const E = S.E = O.root.firstElementChild; S.cv = E.querySelector("canvas"); S.cx = S.cv.getContext("2d");
    E.querySelector("[data-x]").onclick = () => open(O);
    E.querySelector("[data-s]").onclick = () => S.cur && speak(S.cur.t);
    E.querySelector("[data-h]").onclick = () => { if (S.cur) { S.hint = S.cur; draw(); } };
    const rg = E.querySelector("input"); rg.oninput = () => { S.p = rg.value / 100; E.querySelector(".pv").textContent = rg.value + "%"; draw(); };
    E.querySelector(".go").onclick = shoot; pointer(rg);
    addEventListener("resize", size); round(); size(); scrollTo(0, 0);
  }
  const SPOT = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (r !== 1 || c !== 1) SPOT.push([11 + c * 19, 11 + r * 16]); SPOT.push([30, 27]);
  function free(x, y, me) { return S.balls.every((b) => b === me || Math.hypot(b.x - x, b.y - y) > 2 * R + .4); }
  function place(b, x, y) { for (let k = 0; k < 60 && !free(x, y, b); k++) { x = R + 3 + Math.random() * (W - 2 * R - 6); y = R + 3 + Math.random() * (H - 2 * R - 6); } b.x = x; b.y = y; b.vx = b.vy = 0; }
  function round() { // yangi to'plam: 8 tagacha shar
    const ws = S.q.splice(0, S.q.length - N < 3 && S.q.length > N ? Math.ceil(S.q.length / 2) : N), sp = shuf(SPOT.slice(0, 8));
    S.balls = [{ cue: true, x: 30, y: 70, vx: 0, vy: 0 }];
    ws.forEach((w, i) => { const b = { w, c: COL[i % 8] }; place(b, sp[i][0] + Math.random() * 3 - 1.5, sp[i][1] + Math.random() * 3 - 1.5); S.balls.push(b); });
    pick(shuf(ws)[0]);
  }
  const ask = (w) => (S.dir === "tm" ? w.t : w.m), ans = (w) => (S.dir === "tm" ? w.m : w.t);
  function pick(w, quiet) {
    S.cur = w; S.hint = null; S.miss = 0; S.wt = performance.now(); const E = S.E, box = E.querySelector(".w");
    box.className = "w"; void box.offsetWidth; box.classList.add("nw"); box.querySelector("b").textContent = ask(w); box.querySelector("small").textContent = S.dir === "tm" ? w.r : "";
    E.querySelector("[data-s]").style.visibility = S.dir === "tm" ? "" : "hidden";
    head(); const c = E.querySelector(".c"); c.innerHTML = S.balls.filter((b) => b.w).map((b) => `<button class="${b.w === w ? "on" : ""}">${esc(ask(b.w))}</button>`).join("");
    const ws = S.balls.filter((b) => b.w).map((b) => b.w); [...c.children].forEach((b, i) => b.onclick = () => { if (!S.move) { pick(ws[i]); draw(); } });
    const on = c.querySelector(".on"); if (on) c.scrollLeft = on.offsetLeft - c.clientWidth / 2 + on.offsetWidth / 2;
    if (!quiet && S.dir === "tm") speak(w.t);
  }
  function head() { S.E.querySelector(".sc").textContent = `✅ ${S.ok}/${S.total}  ❌ ${[...S.bad.values()].reduce((a, b) => a + b, 0)}`; }
  function size() {
    if (!S?.cv || S.done) return; if (!S.cv.isConnected) return stop();
    const top = S.cv.getBoundingClientRect().top + scrollY; let nav = 0;
    document.querySelectorAll("nav,.tabs,.nav").forEach((n) => { const s = getComputedStyle(n), r = n.getBoundingClientRect(); if (s.position === "fixed" && r.height && r.bottom > innerHeight - 4 && r.top > innerHeight / 2) nav = Math.max(nav, r.height); });
    const w = Math.max(180, Math.min(S.E.clientWidth - 90, 400, (innerHeight - top - 54 - nav) * (W + 2 * M) / (H + 2 * M))), d = Math.min(3, devicePixelRatio || 1);
    S.k = w / (W + 2 * M); S.cv.style.width = w + "px"; S.cv.style.height = w * (H + 2 * M) / (W + 2 * M) + "px"; S.cv.width = w * d; S.cv.height = w * (H + 2 * M) / (W + 2 * M) * d; S.d = d; S.bg = null; draw();
  }

  function pointer(rg) {
    const at = (e) => { const r = S.cv.getBoundingClientRect(); return [(e.clientX - r.left) / S.k - M, (e.clientY - r.top) / S.k - M]; };
    let pull = null;
    const aim = (x, y) => { const c = S.balls[0]; if (Math.hypot(x - c.x, y - c.y) > 1) S.a = Math.atan2(y - c.y, x - c.x); draw(); };
    S.cv.onpointerdown = (e) => { if (S.move || S.done) return; S.cv.setPointerCapture(e.pointerId); const [x, y] = at(e), c = S.balls[0]; pull = Math.hypot(x - c.x, y - c.y) < R * 1.8 ? { on: false } : false; if (!pull) aim(x, y); };
    S.cv.onpointermove = (e) => { if (pull === null || S.move) return; const [x, y] = at(e), c = S.balls[0]; if (!pull) return aim(x, y); const l = Math.hypot(x - c.x, y - c.y); pull.on = l > R * 1.6; if (pull.on) { S.a = Math.atan2(c.y - y, c.x - x); S.p = Math.max(.08, Math.min(1, (l - R) / 24)); rg.value = S.p * 100; S.E.querySelector(".pv").textContent = Math.round(S.p * 100) + "%"; draw(); } };
    S.cv.onpointerup = () => { const go = pull && pull.on; pull = null; if (go) shoot(); }; S.cv.onpointercancel = () => { pull = null; };
  }

  function shoot() {
    if (!S || S.move || S.done || !S.cur) return;
    const c = S.balls[0], v = (.12 + .88 * S.p) * MAXV; c.vx = Math.cos(S.a) * v; c.vy = Math.sin(S.a) * v;
    S.move = true; S.shots++; S.pot = []; S.tr = []; cancelAnimationFrame(raf); fx(c.x - Math.cos(S.a) * R, c.y - Math.sin(S.a) * R, 6, "#bfe9ff"); g.FX?.tone(190, .09, "triangle", .05 + S.p * .12, 70); g.FX?.noise(.05, .1 + S.p * .15, 3500, 700); S.E.querySelector(".go").disabled = true; S.E.querySelector(".w").className = "w";
    let last = performance.now(), acc = 0, fin = false; const my = S;
    const f = (now) => { if (S !== my) return; if (!S.cv.isConnected) return stop(); const dt = Math.max(0, Math.min(50, now - last)) / 1000; acc += dt; last = now; let mv = !fin; while (acc > 0 && mv) { mv = step(1 / 400); acc -= 1 / 400; } if (mv) { const q = S.balls[0]; if (!q.in) S.tr.push([q.x, q.y]); if (S.tr.length > 16) S.tr.shift(); } else S.tr.shift(); for (const e of S.fx) { e.l -= dt; if (e.vx != null) { e.x += e.vx * dt; e.y += e.vy * dt; e.vx *= .94; e.vy *= .94; } } S.fx = S.fx.filter((e) => e.l > 0); if (!mv && !fin) { fin = true; settle(); } if (S !== my) return; draw(); if (mv || S.fx.length || S.tr.length) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
  }
  function step(dt) {
    let mv = false; const B = S.balls;
    for (const b of B) {
      if (b.in || (!b.vx && !b.vy)) continue; mv = true; b.x += b.vx * dt; b.y += b.vy * dt;
      const v = Math.hypot(b.vx, b.vy), n = v - FR * dt; if (n < .5) b.vx = b.vy = 0; else { b.vx *= n / v; b.vy *= n / v; }
      const p = PK.find((q) => Math.hypot(b.x - q[0], b.y - q[1]) < q[2]); if (p) { b.in = true; S.pot.push(b); S.fx.push({ k: "p", x: b.x, y: b.y, px: p[0], py: p[1], l: .32, m: .32, c: b.cue ? "#f7f7f2" : b.c }); fx(p[0] < 5 ? 2 : p[0] > W - 5 ? W - 2 : p[0], Math.max(2, Math.min(H - 2, p[1])), 10, "#ffd257"); b.vx = b.vy = 0; g.FX?.tone(150, .22, "sine", .13, 60); g.FX?.noise(.18, .16, 900, 150); continue; }
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * .8; } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * .8; }
      if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy) * .8; } if (b.y > H - R) { b.y = H - R; b.vy = -Math.abs(b.vy) * .8; }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.in || q.in) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d >= 2 * R || !d) continue;
      const nx = dx / d, ny = dy / d, o = (2 * R - d) / 2; p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o;
      const rel = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny; if (rel <= 0) continue; if (rel > 12) { fx((p.x + q.x) / 2, (p.y + q.y) / 2, Math.min(9, 2 + rel / 14 | 0), "#fff3cf", rel); g.FX?.tone(1500 + Math.random() * 500, .045, "triangle", Math.min(.16, rel / 700), 700); } const I = rel * .98; p.vx -= I * nx; p.vy -= I * ny; q.vx += I * nx; q.vy += I * ny;
    }
    return mv;
  }
  /** uchqun va to'lqin */
  function fx(x, y, n, c, v = 40) { if (!g.FX || g.FX.calm) return; S.fx.push({ k: "r", x, y, l: .28, m: .28, c }); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = 8 + Math.random() * Math.min(60, v * .6), l = .2 + Math.random() * .3; S.fx.push({ k: "s", x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, l, m: l, c }); } }
  function settle() {
    S.move = false; S.E.querySelector(".go").disabled = false;
    const box = S.E.querySelector(".w"), sm = box.querySelector("small"), cue = S.balls[0], right = S.pot.find((b) => b.w === S.cur), wrong = S.pot.filter((b) => b.w && b.w !== S.cur);
    if (right) S.balls = S.balls.filter((b) => b !== right);
    wrong.forEach((b) => { b.in = false; place(b, 30, 14); });
    if (cue.in) { cue.in = false; place(cue, 30, 70); }
    if (right) {
      S.ok++; buzz("success"); const w = S.cur; box.className = "w ok"; sm.textContent = `To‘g‘ri: ${w.t} — ${w.m}`; S.cur = null; head(); draw(); const my = S; { const r = S.cv.getBoundingClientRect(), p = PK.reduce((a, q) => (Math.hypot(q[0] - right.x, q[1] - right.y) < Math.hypot(a[0] - right.x, a[1] - right.y) ? q : a)); g.FX?.burst(r.x + (p[0] + M) * S.k, r.y + (p[1] + M) * S.k, ["#ffd257", "#7bffc0", "#ffffff"], 30); [660, 880, 1175].forEach((f, i) => g.FX?.tone(f, .22, "sine", .05, 0, i * .07)); }
      if (S.dir === "mt") speak(w.t);
      setTimeout(() => { if (S !== my) return; const rest = S.balls.filter((b) => b.w); if (rest.length) pick(shuf(rest)[0].w); else if (S.q.length) { S.balls[0].x = 30; round(); } else return finish(); draw(); }, 1100);
      return;
    }
    if (wrong.length) { S.bad.set(S.cur, (S.bad.get(S.cur) || 0) + 1); buzz("error"); g.FX?.tone(200, .3, "sawtooth", .04, 90); box.className = "w no"; sm.textContent = `Xato: ${wrong.map((b) => `${b.w.t} — ${b.w.m}`).join(", ")}`; head(); }
    else if (S.pot.includes(cue)) sm.textContent = "Oq shar tushib ketdi, joyiga qaytdi.";
    draw();
  }
  function finish() {
    S.done = true; g.FX?.confetti(); g.FX?.chime(); const bad = [...S.bad.entries()], it = S.it, ws = S.words, shots = S.shots, ok = S.ok, all = bad.map((x) => x[0]);
    O.onDone?.({ ok, bad: all.length, shots });
    S.E.innerHTML = `<div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(it.name)}</b></div><div class="st"><h3>${ok} ta so‘z yakunlandi 🎉</h3><p>${shots} ta zarba · ${all.length ? all.length + " ta so‘zda xato" : "xatosiz"}</p>
      ${bad.map(([w, n]) => `<div class="er"><b>${esc(w.t)}</b> — ${esc(w.m)} <small>(${n} xato)</small></div>`).join("")}
      ${all.length >= 3 ? `<button class="bt" data-e>Xato so‘zlarni takrorlash</button>` : ""}<button class="bt" data-a>Yana o‘ynash</button><button class="bt g" data-x>Boshqa lug‘at</button></div>`;
    S.E.querySelectorAll("[data-x]").forEach((b) => b.onclick = () => open(O)); const E = S.E; E.querySelector("[data-a]").onclick = () => start(it, ws); if (E.querySelector("[data-e]")) E.querySelector("[data-e]").onclick = () => start(it, all);
  }

  function draw() {
    if (!S || S.done) return; const c = S.cx, k = S.k * S.d, X = (v) => (v + M) * k;
    c.setTransform(1, 0, 0, 1, 0, 0); const cw = S.cv.width, ch = S.cv.height; if (!S.bg) S.bg = table(cw, ch, k); c.drawImage(S.bg, 0, 0);
    if (S.tr.length > 1) { c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round"; for (let i = 1; i < S.tr.length; i++) { const q = i / S.tr.length; c.strokeStyle = `rgba(190,235,255,${q * .35})`; c.lineWidth = R * 1.5 * q * k; c.beginPath(); c.moveTo(X(S.tr[i - 1][0]), X(S.tr[i - 1][1])); c.lineTo(X(S.tr[i][0]), X(S.tr[i][1])); c.stroke(); } c.restore(); }
    for (const e of S.fx) if (e.k === "p") { const q = 1 - e.l / e.m, r = R * k * (1 - q * .6), x = X(e.x + (e.px - e.x) * Math.min(1, q * 1.8)), y = X(e.y + (e.py - e.y) * Math.min(1, q * 1.8)); c.globalAlpha = 1 - q * q; c.fillStyle = e.c; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = `rgba(0,0,0,${q * .75})`; c.fill(); c.globalAlpha = 1; }
    const cue = S.balls[0], still = !S.move && S.cur;
    if (still) { // nishon chizig'i
      const dx = Math.cos(S.a), dy = Math.sin(S.a); let best = 1e9, hit = null;
      for (const b of S.balls) { if (b.cue || b.in) continue; const rx = b.x - cue.x, ry = b.y - cue.y, t = rx * dx + ry * dy, d2 = rx * rx + ry * ry - t * t; if (t > 0 && d2 < 4 * R * R) { const q = t - Math.sqrt(4 * R * R - d2); if (q < best) { best = q; hit = b; } } }
      const wl = Math.min(dx > 0 ? (W - R - cue.x) / dx : dx < 0 ? (R - cue.x) / dx : 1e9, dy > 0 ? (H - R - cue.y) / dy : dy < 0 ? (R - cue.y) / dy : 1e9); if (wl < best) { best = wl; hit = null; }
      const ex = cue.x + dx * best, ey = cue.y + dy * best; c.lineWidth = .45 * k; c.strokeStyle = "rgba(255,255,255,.85)"; c.setLineDash([1.6 * k, 1.3 * k]); c.beginPath(); c.moveTo(X(cue.x), X(cue.y)); c.lineTo(X(ex), X(ey)); c.stroke(); c.setLineDash([]); c.beginPath(); c.arc(X(ex), X(ey), R * k, 0, 7); c.stroke();
      if (hit) { const nx = (hit.x - ex) / (2 * R), ny = (hit.y - ey) / (2 * R); c.strokeStyle = "#ffe27a"; c.lineWidth = .6 * k; c.beginPath(); c.moveTo(X(hit.x), X(hit.y)); c.lineTo(X(hit.x + nx * 17), X(hit.y + ny * 17)); c.stroke(); }
      const b0 = R + 1 + S.p * 7; c.save(); c.translate(X(cue.x), X(cue.y)); c.rotate(S.a + Math.PI); const cg = c.createLinearGradient(b0 * k, 0, (b0 + 46) * k, 0); cg.addColorStop(0, "#2a62a8"); cg.addColorStop(.03, "#f1d9a6"); cg.addColorStop(.7, "#a8662b"); cg.addColorStop(1, "#2b160a"); c.fillStyle = cg; c.beginPath(); c.moveTo(b0 * k, -.45 * k); c.lineTo((b0 + 46) * k, -1.1 * k); c.lineTo((b0 + 46) * k, 1.1 * k); c.lineTo(b0 * k, .45 * k); c.fill(); c.restore();
    }
    for (const b of S.balls) { if (b.in) continue; const x = X(b.x), y = X(b.y), r = R * k;
      const sh = c.createRadialGradient(x + r * .3, y + r * .42, r * .4, x + r * .3, y + r * .42, r * 1.35); sh.addColorStop(0, "rgba(0,0,0,.55)"); sh.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = sh; c.beginPath(); c.arc(x + r * .3, y + r * .42, r * 1.35, 0, 7); c.fill();
      c.fillStyle = b.cue ? "#f4f2ea" : b.c; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); const s = c.createRadialGradient(x - r * .38, y - r * .42, r * .05, x, y, r); s.addColorStop(0, "rgba(255,255,255,.55)"); s.addColorStop(.35, "rgba(255,255,255,.08)"); s.addColorStop(.75, "rgba(0,0,0,.12)"); s.addColorStop(1, "rgba(0,0,0,.5)"); c.fillStyle = s; c.fill();
      c.strokeStyle = "rgba(150,255,205,.35)"; c.lineWidth = r * .1; c.beginPath(); c.arc(x, y, r * .9, .5, 2.3); c.stroke(); c.save(); c.translate(x - r * .36, y - r * .46); c.rotate(-.7); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.ellipse(0, 0, r * .24, r * .13, 0, 0, 7); c.fill(); c.restore();
      if (S.hint && b.w === S.hint) { c.save(); c.shadowColor = "#ffd257"; c.shadowBlur = 14 * S.d; c.strokeStyle = "#ffe27a"; c.lineWidth = .9 * k; c.beginPath(); c.arc(x, y, r * 1.25, 0, 7); c.stroke(); c.restore(); } }
    if (S.fx.length && g.FX) { c.save(); c.globalCompositeOperation = "lighter"; for (const e of S.fx) { const q = e.l / e.m; if (e.k === "s") { const z = (.8 + q) * k; c.globalAlpha = q; c.drawImage(g.FX.glow(e.c), X(e.x) - z, X(e.y) - z, z * 2, z * 2); } else if (e.k === "r") { c.globalAlpha = q * .7; c.strokeStyle = e.c; c.lineWidth = q * .9 * k; c.beginPath(); c.arc(X(e.x), X(e.y), (1 - q) * 7 * k, 0, 7); c.stroke(); } } c.restore(); }
    // yozuvlar — sharlar ustidan, bir-birini yopmasdan
    const px = Math.max(12.5, Math.min(15, S.k * 2.75)) * S.d, box = []; c.textAlign = "center"; c.textBaseline = "middle";
    for (const b of S.balls) { if (b.in || (b.cue && !S.cur)) continue; const s = b.cue ? ask(S.cur) : ans(b.w); let f = px; c.font = `700 ${f}px system-ui,sans-serif`; let w = c.measureText(s).width; const mx = cw * .46; if (w > mx) { f *= mx / w; c.font = `700 ${f}px system-ui,sans-serif`; w = mx; }
      const h = f * 1.45, wd = w + f * .8, x = Math.max(wd / 2 + 2, Math.min(cw - wd / 2 - 2, X(b.x))); let y = X(b.y);
      for (const o of [0, -1, 1, -1.8, 1.8]) { const t = Math.max(h / 2, Math.min(ch - h / 2, X(b.y) + o * h)); if (!box.some((q) => Math.abs(q[0] - x) < (q[2] + wd) / 2 && Math.abs(q[1] - t) < h)) { y = t; break; } }
      box.push([x, y, wd]); c.fillStyle = b.cue ? "#16211f" : "rgba(255,255,255,.95)"; c.strokeStyle = b.cue ? "#fff" : b.c; c.lineWidth = 1.6 * S.d; c.beginPath(); c.roundRect ? c.roundRect(x - wd / 2, y - h / 2, wd, h, h / 2) : c.rect(x - wd / 2, y - h / 2, wd, h); c.fill(); c.stroke(); c.fillStyle = b.cue ? "#fff" : "#16211f"; c.fillText(s, x, y + f * .05); }
  }

  /** stol bir marta chiziladi: yog'och ramka, movut, bortlar, cho'ntaklar */
  function table(cw, ch, k) {
    const b = document.createElement("canvas"); b.width = cw; b.height = ch; const c = b.getContext("2d"), X = (v) => (v + M) * k; const wd = c.createLinearGradient(0, 0, cw, ch); ["#8a4b22", "#5a2c12", "#93542a", "#4d240e", "#7d431e"].forEach((q, i) => wd.addColorStop(i / 4, q)); c.fillStyle = wd; c.fillRect(0, 0, cw, ch);
    c.lineWidth = Math.max(1, k * .16); for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(${i % 2 ? "30,12,2" : "255,190,120"},${.05 + Math.random() * .1})`; const y = Math.random() * ch, v = i % 3 === 0; c.beginPath(); if (v) { c.moveTo(0, y); c.bezierCurveTo(cw * .3, y + 5 * k * (Math.random() - .5), cw * .6, y, cw, y); } else { const x = Math.random() < .5 ? Math.random() * M * k : cw - Math.random() * M * k; c.moveTo(x, 0); c.lineTo(x + 2, ch); } c.stroke(); }
    c.strokeStyle = "rgba(255,215,160,.35)"; c.lineWidth = k * .3; c.strokeRect(k * .3, k * .3, cw - k * .6, ch - k * .6);
    const gr = c.createRadialGradient(cw / 2, ch * .38, 0, cw / 2, ch / 2, ch * .62); gr.addColorStop(0, "#46b083"); gr.addColorStop(.55, "#2a7d57"); gr.addColorStop(1, "#154a32"); c.fillStyle = gr; c.fillRect(X(0), X(0), W * k, H * k);
    for (let i = 0; i < 5200; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.035)" : "rgba(0,20,10,.06)"; c.fillRect(X(Math.random() * W), X(Math.random() * H), 1.5 * S.d, .8 * S.d); }
    c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = k * .25; c.beginPath(); c.moveTo(X(0), X(66)); c.lineTo(X(W), X(66)); c.stroke(); c.beginPath(); c.arc(X(W / 2), X(66), 9 * k, 0, Math.PI); c.stroke();
    const e = 1.5; [[0, 0, W, 0, 0, 1], [0, H, W, H, 0, -1], [0, 0, 0, H, 1, 0], [W, 0, W, H, -1, 0]].forEach(([x1, y1, x2, y2, nx, ny]) => { const q = c.createLinearGradient(X(x1 - nx), X(y1 - ny), X(x1 + nx * e * 2), X(y1 + ny * e * 2)); q.addColorStop(0, "#5fd0a0"); q.addColorStop(.35, "#1c5c3f"); q.addColorStop(.5, "rgba(0,0,0,.42)"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(Math.min(X(x1 - nx), X(x2 + nx * e * 2)), Math.min(X(y1 - ny), X(y2 + ny * e * 2)), nx ? (1 + e * 2) * k : W * k, ny ? (1 + e * 2) * k : H * k); });
    c.fillStyle = "#ffe9c4"; for (let i = 1; i < 8; i++) for (const x of [-M / 2 - .4, W + M / 2 + .4]) if (i !== 4) { c.save(); c.translate(X(x), X(H * i / 8)); c.rotate(.785); c.fillRect(-.5 * k, -.5 * k, k, k); c.restore(); } for (let i = 1; i < 4; i++) for (const y of [-M / 2 - .4, H + M / 2 + .4]) { c.save(); c.translate(X(W * i / 4), X(y)); c.rotate(.785); c.fillRect(-.5 * k, -.5 * k, k, k); c.restore(); }
    for (const [x, y, r] of PK) { const q = r * .82 * k; c.fillStyle = "#c79a4e"; c.beginPath(); c.arc(X(x), X(y), q * 1.16, 0, 7); c.fill(); c.fillStyle = "#6d4a1c"; c.beginPath(); c.arc(X(x), X(y), q * 1.07, 0, 7); c.fill(); const h = c.createRadialGradient(X(x), X(y) + q * .25, q * .2, X(x), X(y), q); h.addColorStop(0, "#000"); h.addColorStop(.8, "#0a0a0c"); h.addColorStop(1, "#2b2622"); c.fillStyle = h; c.beginPath(); c.arc(X(x), X(y), q, 0, 7); c.fill(); }
    return b;
  }

  /** Umumiy mavzular ro'yxati (vendor/lugat_oddiy.js): til + imtihon yo'nalishi */
  function oddiy(lang, to) {
    const D = g.LugatOddiy; if (!D || !D.has(lang)) return [];
    return [...D.exams.filter((x) => x.lang === lang).map((x) => ({ ic: x.ic, name: x.uz, sub: x.words.length + " ta so‘z", words: x.words })), ...D.topics.map((x) => ({ ic: x.ic, name: x.uz, sub: x.rows.length + " ta so‘z", words: D.words(x.id, lang, to) }))];
  }
  g.LugatBil = { open, stop, speak, back: () => open(O), oddiy, _s: () => S, _shoot: shoot };
})(window);
