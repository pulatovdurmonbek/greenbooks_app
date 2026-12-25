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
.lbl .w{display:flex;align-items:center;gap:10px;margin:0 10px 6px;background:#fff;color:#16211f;border:1.5px solid #cfd9d6;border-radius:14px;padding:6px 8px 6px 12px;min-height:54px}
.lbl .w .o{width:30px;height:30px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#fff,#dfe3e2 70%,#b9c2bf);box-shadow:0 2px 5px #0004}
.lbl .w div{flex:1;min-width:0}.lbl .w b{display:block;font-size:21px;line-height:1.15;overflow-wrap:anywhere}.lbl .w small{color:#5f6f6b;font-size:13px}.lbl .w.ok{background:#d9f2e2;border-color:#1f8a4c}.lbl .w.no{background:#fbe1dd;border-color:#c0392b}
.lbl .w .ic{background:#eef4f2;border-color:#cfd9d6;color:#16211f}
.lbl .p{display:flex;gap:8px;justify-content:center;padding:0 8px}.lbl canvas{touch-action:none;display:block;border-radius:14px}
.lbl .s{width:64px;flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px}.lbl .s input{writing-mode:vertical-lr;direction:rtl;flex:1;min-height:80px;width:34px;accent-color:#c47b19;touch-action:none}
.lbl .go{width:64px;height:64px;border-radius:50%;border:0;background:#c0392b;color:#fff!important;font-weight:700;font-size:15px}.lbl .go:disabled{opacity:.45}
.lbl .c{display:flex;gap:6px;overflow-x:auto;padding:7px 10px;scrollbar-width:none}.lbl .c button{flex:none;border:1.5px solid var(--b-line);background:var(--b-pan);border-radius:999px;padding:7px 12px;font-size:14px;white-space:nowrap}.lbl .c .on{background:#1d6b5c;border-color:#1d6b5c;color:#fff}
.lbl .bt{display:block;width:100%;border:0;border-radius:12px;background:#1d6b5c;color:#fff!important;padding:13px;font-weight:700;margin-top:10px!important}.lbl .bt.g{background:var(--b-pan);color:var(--b-ink)!important;border:1.5px solid var(--b-line)}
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
    S = { it, words, q, total: q.length, dir: LS.get("lbil_dir", "tm"), balls: [], cur: null, ok: 0, shots: 0, bad: new Map(), a: -Math.PI / 2, p: .5, move: false, fly: [], miss: 0, done: false };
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
    S.cur = w; S.hint = null; S.miss = 0; const E = S.E, box = E.querySelector(".w");
    box.className = "w"; box.querySelector("b").textContent = ask(w); box.querySelector("small").textContent = S.dir === "tm" ? w.r : "";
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
    S.k = w / (W + 2 * M); S.cv.style.width = w + "px"; S.cv.style.height = w * (H + 2 * M) / (W + 2 * M) + "px"; S.cv.width = w * d; S.cv.height = w * (H + 2 * M) / (W + 2 * M) * d; S.d = d; draw();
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
    S.move = true; S.shots++; S.pot = []; S.E.querySelector(".go").disabled = true; S.E.querySelector(".w").className = "w";
    let last = performance.now(), acc = 0; const my = S;
    const f = (now) => { if (S !== my) return; if (!S.cv.isConnected) return stop(); acc += Math.min(50, now - last) / 1000; last = now; let mv = true; while (acc > 0 && mv) { mv = step(1 / 400); acc -= 1 / 400; } draw(); if (mv) raf = requestAnimationFrame(f); else settle(); };
    raf = requestAnimationFrame(f);
  }
  function step(dt) {
    let mv = false; const B = S.balls;
    for (const b of B) {
      if (b.in || (!b.vx && !b.vy)) continue; mv = true; b.x += b.vx * dt; b.y += b.vy * dt;
      const v = Math.hypot(b.vx, b.vy), n = v - FR * dt; if (n < .5) b.vx = b.vy = 0; else { b.vx *= n / v; b.vy *= n / v; }
      const p = PK.find((q) => Math.hypot(b.x - q[0], b.y - q[1]) < q[2]); if (p) { b.in = true; b.vx = b.vy = 0; S.pot.push(b); continue; }
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * .8; } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * .8; }
      if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy) * .8; } if (b.y > H - R) { b.y = H - R; b.vy = -Math.abs(b.vy) * .8; }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j]; if (p.in || q.in) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d >= 2 * R || !d) continue;
      const nx = dx / d, ny = dy / d, o = (2 * R - d) / 2; p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o;
      const rel = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny; if (rel <= 0) continue; const I = rel * .98; p.vx -= I * nx; p.vy -= I * ny; q.vx += I * nx; q.vy += I * ny;
    }
    return mv;
  }
  function settle() {
    S.move = false; S.E.querySelector(".go").disabled = false;
    const box = S.E.querySelector(".w"), sm = box.querySelector("small"), cue = S.balls[0], right = S.pot.find((b) => b.w === S.cur), wrong = S.pot.filter((b) => b.w && b.w !== S.cur);
    if (right) S.balls = S.balls.filter((b) => b !== right);
    wrong.forEach((b) => { b.in = false; place(b, 30, 14); });
    if (cue.in) { cue.in = false; place(cue, 30, 70); }
    if (right) {
      S.ok++; buzz("success"); const w = S.cur; box.className = "w ok"; sm.textContent = `To‘g‘ri: ${w.t} — ${w.m}`; S.cur = null; head(); draw(); const my = S;
      if (S.dir === "mt") speak(w.t);
      setTimeout(() => { if (S !== my) return; const rest = S.balls.filter((b) => b.w); if (rest.length) pick(shuf(rest)[0].w); else if (S.q.length) { S.balls[0].x = 30; round(); } else return finish(); draw(); }, 1100);
      return;
    }
    if (wrong.length) { S.bad.set(S.cur, (S.bad.get(S.cur) || 0) + 1); buzz("error"); box.className = "w no"; sm.textContent = `Xato: ${wrong.map((b) => `${b.w.t} — ${b.w.m}`).join(", ")}`; head(); }
    else if (S.pot.includes(cue)) sm.textContent = "Oq shar tushib ketdi, joyiga qaytdi.";
    draw();
  }
  function finish() {
    S.done = true; const bad = [...S.bad.entries()], it = S.it, ws = S.words, shots = S.shots, ok = S.ok, all = bad.map((x) => x[0]);
    O.onDone?.({ ok, bad: all.length, shots });
    S.E.innerHTML = `<div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(it.name)}</b></div><div class="st"><h3>${ok} ta so‘z yakunlandi 🎉</h3><p>${shots} ta zarba · ${all.length ? all.length + " ta so‘zda xato" : "xatosiz"}</p>
      ${bad.map(([w, n]) => `<div class="er"><b>${esc(w.t)}</b> — ${esc(w.m)} <small>(${n} xato)</small></div>`).join("")}
      ${all.length >= 3 ? `<button class="bt" data-e>Xato so‘zlarni takrorlash</button>` : ""}<button class="bt" data-a>Yana o‘ynash</button><button class="bt g" data-x>Boshqa lug‘at</button></div>`;
    S.E.querySelectorAll("[data-x]").forEach((b) => b.onclick = () => open(O)); const E = S.E; E.querySelector("[data-a]").onclick = () => start(it, ws); if (E.querySelector("[data-e]")) E.querySelector("[data-e]").onclick = () => start(it, all);
  }

  function draw() {
    if (!S || S.done) return; const c = S.cx, k = S.k * S.d, X = (v) => (v + M) * k;
    c.setTransform(1, 0, 0, 1, 0, 0); const cw = S.cv.width, ch = S.cv.height;
    c.fillStyle = "#5a3018"; c.fillRect(0, 0, cw, ch); c.fillStyle = "#1c5f3d"; c.fillRect(X(-1), X(-1), (W + 2) * k, (H + 2) * k);
    const gr = c.createRadialGradient(cw / 2, ch * .4, 0, cw / 2, ch / 2, ch * .65); gr.addColorStop(0, "#38916a"); gr.addColorStop(1, "#226b48"); c.fillStyle = gr; c.fillRect(X(0), X(0), W * k, H * k);
    for (const [x, y, r] of PK) { c.fillStyle = "#0b0b0b"; c.beginPath(); c.arc(X(x), X(y), r * .82 * k, 0, 7); c.fill(); }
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
      c.fillStyle = "rgba(0,0,0,.3)"; c.beginPath(); c.arc(x + r * .18, y + r * .25, r, 0, 7); c.fill(); c.fillStyle = b.cue ? "#f7f7f2" : b.c; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
      const s = c.createRadialGradient(x - r * .35, y - r * .4, 0, x, y, r); s.addColorStop(0, "rgba(255,255,255,.75)"); s.addColorStop(.3, "rgba(255,255,255,.1)"); s.addColorStop(1, "rgba(0,0,0,.28)"); c.fillStyle = s; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
      if (S.hint && b.w === S.hint) { c.strokeStyle = "#ffe27a"; c.lineWidth = .9 * k; c.beginPath(); c.arc(x, y, r * 1.25, 0, 7); c.stroke(); } }
    // yozuvlar — sharlar ustidan, bir-birini yopmasdan
    const px = Math.max(12.5, Math.min(15, S.k * 2.75)) * S.d, box = []; c.textAlign = "center"; c.textBaseline = "middle";
    for (const b of S.balls) { if (b.in || (b.cue && !S.cur)) continue; const s = b.cue ? ask(S.cur) : ans(b.w); let f = px; c.font = `700 ${f}px system-ui,sans-serif`; let w = c.measureText(s).width; const mx = cw * .46; if (w > mx) { f *= mx / w; c.font = `700 ${f}px system-ui,sans-serif`; w = mx; }
      const h = f * 1.45, wd = w + f * .8, x = Math.max(wd / 2 + 2, Math.min(cw - wd / 2 - 2, X(b.x))); let y = X(b.y);
      for (const o of [0, -1, 1, -1.8, 1.8]) { const t = Math.max(h / 2, Math.min(ch - h / 2, X(b.y) + o * h)); if (!box.some((q) => Math.abs(q[0] - x) < (q[2] + wd) / 2 && Math.abs(q[1] - t) < h)) { y = t; break; } }
      box.push([x, y, wd]); c.fillStyle = b.cue ? "#16211f" : "rgba(255,255,255,.95)"; c.strokeStyle = b.cue ? "#fff" : b.c; c.lineWidth = 1.6 * S.d; c.beginPath(); c.roundRect ? c.roundRect(x - wd / 2, y - h / 2, wd, h, h / 2) : c.rect(x - wd / 2, y - h / 2, wd, h); c.fill(); c.stroke(); c.fillStyle = b.cue ? "#fff" : "#16211f"; c.fillText(s, x, y + f * .05); }
  }

  /** Umumiy mavzular ro'yxati (vendor/lugat_oddiy.js): til + imtihon yo'nalishi */
  function oddiy(lang, to) {
    const D = g.LugatOddiy; if (!D || !D.has(lang)) return [];
    return [...D.exams.filter((x) => x.lang === lang).map((x) => ({ ic: x.ic, name: x.uz, sub: x.words.length + " ta so‘z", words: x.words })), ...D.topics.map((x) => ({ ic: x.ic, name: x.uz, sub: x.rows.length + " ta so‘z", words: D.words(x.id, lang, to) }))];
  }
  g.LugatBil = { open, stop, speak, back: () => open(O), oddiy, _s: () => S, _shoot: shoot };
})(window);
