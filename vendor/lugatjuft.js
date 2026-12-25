// 🃏 Juftini top — so'z va uning tarjimasi (yoki rasmi) juft bo'ladi. Boshlang'ich ekran va lug'atlar LugatBil bilan umumiy.
// LugatJuft.open({ root, lang, langName, groups, say?, onExit }) — LugatBil.open bilan bir xil
(function (g) {
  "use strict";
  const CSS = `
.ljt{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:0 auto;padding:0 10px;perspective:900px}
.ljt button{border:0;background:none;padding:0;position:relative;transform-style:preserve-3d;transition:transform .3s;height:var(--ch)}.ljt button.o{transform:rotateY(180deg)}
.ljt span{position:absolute;inset:0;border-radius:11px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;text-align:center;padding:3px;line-height:1.12}
.ljt .f{background:repeating-linear-gradient(45deg,#0e4f54 0 9px,#125f65 9px 18px);border:3px solid #cfe9dd}.ljt .f::after{content:"?";color:#cfe9dd;font-size:22px;font-weight:700}
.ljt .b{transform:rotateY(180deg);background:#fff;color:#10292b;border:2.5px solid #16727a;font-weight:700}.ljt .b.m{border-color:#d08a00;background:#fff8e6}
.ljt .ok .b{border-color:#1f8a4c;background:#dff4e6}.ljt .no .b{border-color:#c0392b;background:#fbe1dd}.ljt .ok{opacity:.62}
.ljm{min-height:44px;text-align:center;padding:8px 12px;font-size:16px;font-weight:600}
@media(prefers-reduced-motion:reduce){.ljt button{transition:none}}`;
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
      B.innerHTML = cs.map((c) => { const tx = c.a.split(" ").map((x) => (len(x) < 11 ? x : x.replace(new RegExp("^(.{" + Math.floor(x.length / 2 - 2) + ",}?[aeiouy‘])(?=[^aeiouy‘’][aeiouy])"), "$1\u00ad"))).join(" "), long = Math.max(...tx.split(/[\s\u00ad-]/).map((x) => len(x) + .6)); return `<button aria-label="Yopiq karta"><span class="f"></span><span class="b${c.m ? " m" : ""}" style="font-size:${c.m && pic ? 34 : Math.max(9.5, Math.min(19, (cw - 12) / (long * .62)))}px">${esc(tx)}</span></button>`; }).join("");
      const el = [...B.children], show = (v) => el.forEach((e) => e.classList.toggle("o", v)); show(true); M.textContent = "Eslab qoling…";
      setTimeout(() => { if (!E.isConnected) return; show(false); lock = false; M.textContent = "Juftlarni toping"; }, 1600 + cs.length * 170); head();
      B.onclick = (e) => {
        const b = e.target.closest("button"); if (!b || lock || b.classList.contains("o")) return; const c = cs[el.indexOf(b)]; b.classList.add("o"); b.setAttribute("aria-label", c.a); if (!c.m) (LugatBil.speak)(c.w.t);
        if (!a) { a = b; M.textContent = c.m ? "Endi so‘zini toping" : `${c.w.t}${c.w.r ? ` [${c.w.r}]` : ""}`; return; }
        const p = a, d = cs[el.indexOf(p)]; a = null; tries++;
        if (d.w === c.w) { p.classList.add("ok"); b.classList.add("ok"); found++; M.textContent = `${c.w.t} — ${c.w.m}`; try { g.Telegram?.WebApp?.HapticFeedback?.notificationOccurred("success"); } catch { /* yo'q */ } if (++ok === ws.length) { lock = true; setTimeout(() => { if (E.isConnected) q.length ? round() : finish(); }, 1200); } }
        else { lock = true; [p, b].forEach((x) => x.classList.add("no")); for (const w of [d.w, c.w]) bad.set(w, (bad.get(w) || 0) + 1); M.textContent = "Juft emas"; setTimeout(() => { [p, b].forEach((x) => { x.classList.remove("o", "no"); x.setAttribute("aria-label", "Yopiq karta"); }); lock = false; }, 1100); }
        head();
      };
    };
    const finish = () => {
      const hard = [...bad.entries()].filter((x) => x[1] > 1).sort((x, y) => y[1] - x[1]).map((x) => x[0]), O2 = `<div class="h"><button class="ic" data-x aria-label="Orqaga">←</button><b>${esc(it.name)}</b></div><div class="st"><h3>${total} ta juft topildi 🎉</h3><p>${tries} ta urinish</p>${hard.length ? `<h3>Qayta ko‘ring</h3>` : ""}${(hard.length ? hard : []).map((w) => `<div class="er"><b>${esc(w.t)}</b> — ${esc(w.m)}</div>`).join("")}${hard.length >= 3 ? `<button class="bt" data-e>Shu so‘zlarni takrorlash</button>` : ""}<button class="bt" data-a>Yana o‘ynash</button><button class="bt g" data-x>Boshqa lug‘at</button></div>`;
      E.innerHTML = O2; E.querySelectorAll("[data-x]").forEach((b) => (b.onclick = () => LugatBil.back())); E.querySelector("[data-a]").onclick = () => play(it, words); if (hard.length >= 3) E.querySelector("[data-e]").onclick = () => play(it, hard); scrollTo(0, 0);
    };
    round();
  }
  g.LugatJuft = { open };
})(window);
