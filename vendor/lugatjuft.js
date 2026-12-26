// 🃏 Juftini top — so'z va uning tarjimasi (yoki rasmi) juft bo'ladi. Boshlang'ich ekran va lug'atlar LugatBil bilan umumiy.
// LugatJuft.open({ root, lang, langName, groups, say?, onExit }) — LugatBil.open bilan bir xil
(function (g) {
  "use strict";
  const CSS = `
.ljt{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:0 auto;padding:0 10px;perspective:900px}
.ljt button{border:0;background:none;padding:0;position:relative;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.3,1.35,.5,1);height:var(--ch);animation:lde .4s cubic-bezier(.2,1.3,.4,1) backwards}@keyframes lde{from{translate:0 -60px;scale:.4;opacity:0}}.ljt button.o{transform:rotateY(180deg)}
.ljt span{position:absolute;inset:0;border-radius:11px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;text-align:center;padding:3px;line-height:1.12}
.ljt .f{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Cg fill='none' stroke='%23ffd98a' stroke-opacity='.55' stroke-width='1.3'%3E%3Cpath d='M22 4 27 17 40 22 27 27 22 40 17 27 4 22 17 17Z'/%3E%3Crect x='10' y='10' width='24' height='24'/%3E%3Cpath d='M0 0 10 10M44 0 34 10M0 44 10 34M44 44 34 34M22 0V4M22 40V44M0 22H4M40 22H44'/%3E%3C/g%3E%3C/svg%3E") center/44px,linear-gradient(145deg,#17848a,#0b4146);border:3px solid #ffe2a6;box-shadow:0 5px 12px #0004,inset 0 0 14px #0006}
.ljt .b{transform:rotateY(180deg);background:#fff;color:#10292b;border:2.5px solid #16727a;font-weight:700;box-shadow:0 5px 12px #0003;background-image:linear-gradient(160deg,#fff,#e9f4f2)}.ljt .b.m{border-color:#d08a00;background:linear-gradient(160deg,#fffdf4,#ffedc4)}
.ljt .ok .b{border-color:#1f8a4c;background:linear-gradient(160deg,#eefff4,#c4efd3)}.ljt .no .b{border-color:#c0392b;background:linear-gradient(160deg,#fff0ed,#f8c9c1)}.ljt .ok{scale:.97;transition:transform .45s,scale .3s;animation:lok2 .5s}.ljt .ok .b{flex-direction:column;gap:2px}.ljt .b small{font-size:10.5px;font-weight:700;line-height:1.1;max-width:100%;overflow-wrap:anywhere}.ljt .b i{position:absolute;top:3px;left:3px;min-width:17px;height:17px;border-radius:9px;background:#1b7540;color:#fff;font:700 11px/17px system-ui,sans-serif;text-align:center}@keyframes lok2{40%{scale:1.14}}.ljt .no{animation:lno2 .4s}@keyframes lno2{20%,60%{translate:-6px 0}40%,80%{translate:6px 0}}
.ljm{min-height:44px;text-align:center;padding:8px 12px;font-size:16px;font-weight:600}
@media(prefers-reduced-motion:reduce){.ljt button{transition:none;animation:none!important}}`;
  const LS = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const len = (s) => [...s].reduce((n, c) => n + (/[\u1100-\uffff]/.test(c) ? 1.7 : 1), 0);
  let O = null;
  function open(o) {
    O = o; if (!document.getElementById("ljtcss")) { const s = document.createElement("style"); s.id = "ljtcss"; s.textContent = CSS; document.head.append(s); }
    LugatBil.open({ ...o, title: "🃏 Juftini top", intro: "Kartalarni oching va so‘zni tarjimasi bilan juftlang. Avval hammasi bir zum ko‘rinadi, eslab qoling.", play,
      segs: [{ key: "ljt_mode", opts: [["m", "So‘z va tarjima"], ["p", "So‘z va rasm"]] }, { key: "ljt_n", opts: [["6", "12 karta"], ["8", "16 karta"], ["10", "20 karta"]] }] });
  }
  function play(it, words) {
    const pics = new Set(), wp = words.filter((w) => w.pic && !pics.has(w.pic) && pics.add(w.pic)), pic = LS("ljt_mode", "m") === "p" && wp.length >= 3, all = pic ? wp : words, per = +LS("ljt_n", "6");
    let q = shuf(all).slice(0, 30), total = q.length, found = 0, tries = 0, bad = new Map();
    O.root.innerHTML = `<div class="lbl"><div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(it.name)}</b><span class="sc"></span></div><div class="ljt"></div><div class="ljm" aria-live="polite"></div></div>`;
    const E = O.root.firstElementChild, B = E.querySelector(".ljt"), M = E.querySelector(".ljm"); E.querySelector("[data-x]").onclick = () => LugatBil.back();
    const head = () => { E.querySelector(".sc").textContent = `✅ ${found}/${total}  Urinish ${tries}`; };
    const round = () => {
      const ws = q.splice(0, q.length - per < 3 && q.length > per ? Math.ceil(q.length / 2) : per), cs = shuf(ws.flatMap((w) => [{ w, a: w.t }, { w, a: pic ? w.pic : w.m, m: 1 }])); let a = null, lock = true, ok = 0;
      const rows = Math.ceil(cs.length / 4); let nav = 0; document.querySelectorAll("nav").forEach((n) => { const r = n.getBoundingClientRect(); if (getComputedStyle(n).position === "fixed" && r.height) nav = r.height; });
      scrollTo(0, 0); const top = B.getBoundingClientRect().top + scrollY, cw = (B.clientWidth - 41) / 4; B.style.setProperty("--ch", Math.max(56, Math.min(cw * 1.3, (innerHeight - top - nav - 56) / rows - 7)) + "px");
      B.innerHTML = cs.map((c, i) => { const tx = c.a.split(" ").map((x) => (len(x) < 11 ? x : x.replace(new RegExp("^(.{" + Math.floor(x.length / 2 - 2) + ",}?[aeiouy‘])(?=[^aeiouy‘’][aeiouy])"), "$1\u00ad"))).join(" "), long = Math.max(...tx.split(/[\s\u00ad-]/).map((x) => len(x) + .6)); return `<button aria-label="Yopiq karta" style="animation-delay:${i * 35}ms"><span class="f"></span><span class="b${c.m ? " m" : ""}" style="font-size:${c.m && pic ? 34 : Math.max(9.5, Math.min(19, (cw - 12) / (long * .62)))}px">${esc(tx)}</span></button>`; }).join("");
      const el = [...B.children], show = (v) => el.forEach((e) => e.classList.toggle("o", v)); show(true); M.textContent = "Eslab qoling…";
      setTimeout(() => { if (!E.isConnected) return; show(false); lock = false; M.textContent = "Juftlarni toping"; }, 1600 + cs.length * 170); head();
      B.onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return; const c = cs[el.indexOf(b)];
        // topilgan karta ochiq turadi; bosilsa — so'z yana aytiladi
        if (b.classList.contains("ok")) { LugatBil.speak(c.w.t); if (!a) M.textContent = `${c.w.t}${c.w.r ? ` [${c.w.r}]` : ""} — ${c.w.m}`; return; }
        if (lock || b.classList.contains("o")) return; b.classList.add("o"); g.FX?.tone(420, .07, "triangle", .04, 640); b.setAttribute("aria-label", c.a); if (!c.m) (LugatBil.speak)(c.w.t);
        if (!a) { a = b; M.textContent = c.m ? "Endi so‘zini toping" : `${c.w.t}${c.w.r ? ` [${c.w.r}]` : ""}`; return; }
        const p = a, d = cs[el.indexOf(p)]; a = null; tries++;
        if (d.w === c.w) { p.classList.add("ok"); b.classList.add("ok"); found++; for (const x of [p, b]) { const k = cs[el.indexOf(x)], s = x.querySelector(".b"), n = document.createElement("i"); n.textContent = ok + 1; s.append(n); if (pic && k.m) { s.style.fontSize = "26px"; const t = document.createElement("small"); t.textContent = k.w.m; s.append(t); } x.setAttribute("aria-label", `${k.a}, topildi: ${k.w.t} — ${k.w.m}`); } [p, b].forEach((x) => g.FX?.burstAt(x, ["#ffd257", "#7bffc0", "#ffffff"], 18)); [660, 880, 1175].forEach((f, i) => g.FX?.tone(f, .2, "sine", .045, 0, i * .07)); M.textContent = `${c.w.t} — ${c.w.m}`; try { g.Telegram?.WebApp?.HapticFeedback?.notificationOccurred("success"); } catch { /* yo'q */ } if (++ok === ws.length) { lock = true; setTimeout(() => { if (E.isConnected) q.length ? round() : finish(); }, 2600); } }
        else { lock = true; [p, b].forEach((x) => x.classList.add("no")); g.FX?.tone(200, .28, "sawtooth", .035, 95); for (const w of [d.w, c.w]) bad.set(w, (bad.get(w) || 0) + 1); M.textContent = "Juft emas"; setTimeout(() => { [p, b].forEach((x) => { x.classList.remove("o", "no"); x.setAttribute("aria-label", "Yopiq karta"); }); lock = false; }, 1100); }
        head();
      };
    };
    const finish = () => { g.FX?.confetti(); g.FX?.chime();
      const hard = [...bad.entries()].filter((x) => x[1] > 1).sort((x, y) => y[1] - x[1]).map((x) => x[0]), O2 = `<div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(it.name)}</b></div><div class="st"><h3>${total} ta juft topildi 🎉</h3><p>${tries} ta urinish</p>${hard.length ? `<h3>Qayta ko‘ring</h3>` : ""}${(hard.length ? hard : []).map((w) => `<div class="er"><b>${esc(w.t)}</b> — ${esc(w.m)}</div>`).join("")}${hard.length >= 3 ? `<button class="bt" data-e>Shu so‘zlarni takrorlash</button>` : ""}<button class="bt" data-a>Yana o‘ynash</button><button class="bt g" data-x>Boshqa lug‘at</button></div>`;
      E.innerHTML = O2; E.querySelectorAll("[data-x]").forEach((b) => (b.onclick = () => LugatBil.back())); E.querySelector("[data-a]").onclick = () => play(it, words); if (hard.length >= 3) E.querySelector("[data-e]").onclick = () => play(it, hard); scrollTo(0, 0);
    };
    round();
  }
  g.LugatJuft = { open };
})(window);
