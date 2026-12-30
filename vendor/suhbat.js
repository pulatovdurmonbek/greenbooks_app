/* GreenBooks: ustoz bilan suhbat. 1) jonli ovozli dars (Gemini Live); 2) u band bo'lsa navbatma-navbat suhbat: bepul modellar zanjiri + ovoz. Til va Fan maktabi birga ishlatadi. */
(() => {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), tg = window.Telegram?.WebApp;
  const st = document.createElement("style"); st.textContent = `.sbq{height:100vh;height:100dvh;min-height:0!important;overflow:hidden}.sb.nv .ujon{width:min(48vw,230px,28vh)}.sb.nv .dk{max-height:16vh}.sb{flex:1;display:flex;flex-direction:column;min-height:0}.sb .ujon{width:min(78vw,360px,44vh);margin:0 auto 8px;border-radius:26px}.sb .hl{text-align:center;font-weight:800;color:var(--acc);min-height:24px;margin-bottom:8px}.sb .dk{background:#173a30;color:#f3f8f2;border:6px solid #7a5836;border-radius:12px;padding:10px 14px;margin-bottom:10px;font-size:18px;line-height:1.4;max-height:24vh;overflow:auto}.sb .dk b{display:block;color:#f4d98a}.sb .dk p{margin:2px 0}.sb .mt{flex:1;min-height:84px;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:2px 0 8px}.sb .mt div{max-width:90%;border-radius:18px;padding:9px 14px;line-height:1.35}.sb .mt .u{align-self:flex-end;background:var(--acc);color:var(--acc-t);border-bottom-right-radius:4px}.sb .mt .a{align-self:flex-start;background:var(--card);border:1px solid var(--line);border-bottom-left-radius:4px}.sb .mt small{display:block;color:var(--hint);font-size:15px;margin-top:3px}.sb .mt em{display:block;font-style:normal;margin-top:6px;padding:6px 10px;border-radius:10px;background:var(--nob);color:var(--tx);font-size:15px}.sb .tg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}.sb .tg button{min-height:52px;border-radius:16px;font-weight:800;text-align:center;background:var(--soft);padding:6px 10px;line-height:1.15}.sb .tg .q{background:var(--no);color:#fff}.sb .tg .on{background:var(--no);color:#fff}.sb select{width:100%;min-height:46px;font:inherit;font-size:16px;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 12px;margin-bottom:8px}`; document.head.append(st);
  const WK = "class M extends AudioWorkletProcessor{process(i){const c=i[0]&&i[0][0];if(c)this.port.postMessage(c.slice(0));return true}}registerProcessor('mik',M)";
  const past16 = (b, r) => { if (r === 16000) return b; const k = r / 16000, n = Math.floor(b.length / k), o = new Float32Array(n); for (let i = 0; i < n; i++) { const a = Math.floor(i * k), z = Math.max(a + 1, Math.floor((i + 1) * k)); let s = 0; for (let j = a; j < z; j++) s += b[j]; o[i] = s / (z - a); } return o; };
  const b64f = (f) => { const q = new Int16Array(f.length); for (let i = 0; i < f.length; i++) { const v = Math.max(-1, Math.min(1, f[i])); q[i] = v < 0 ? v * 32768 : v * 32767; } const u = new Uint8Array(q.buffer); let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  const pcmf = (b) => { const s = atob(b), n = s.length >> 1, o = new Float32Array(n); for (let i = 0; i < n; i++) { let v = s.charCodeAt(2 * i) | (s.charCodeAt(2 * i + 1) << 8); if (v >= 32768) v -= 65536; o[i] = v / 32768; } return o; };
  const LC = { ko: "ko-KR", en: "en-US", es: "es-ES", fr: "fr-FR", de: "de-DE", it: "it-IT", tr: "tr-TR", ru: "ru-RU", ar: "ar-SA", zh: "zh-CN", ja: "ja-JP", uz: "uz-UZ" };
  let H = null; // joriy suhbat
  const $ = (s) => H?.el?.querySelector(s), yuz = () => $(".ujon");
  function holat(h, m) { if (!H) return; const e = yuz(); if (e) { e.classList.toggle("talk", h === "gap"); e.classList.toggle("listen", h === "tin"); } const t = $(".hl"); if (t) t.textContent = m ?? { gap: `${H.o.nom} gapiryapti`, tin: H.ovozsiz ? "Mikrofon o‘chiq" : "Sizni tinglayapman, gapiring", ul: "Ulanmoqda…", oy: "O‘ylayapman…", kut: "" }[h] ?? ""; }
  function kay(m, ms = 6500) { const e = yuz(); if (!e) return; e.className = e.className.replace(/\bm-\w+/g, "").trim(); clearTimeout(H.kt); if (m && m !== "neutral") { e.classList.add("m-" + m); H.kt = setTimeout(() => H && kay(""), ms); } }
  function doska(t, l, toza) { if (!H) return; if (toza || !H.dk) H.dk = { t: "", l: [] }; if (t) H.dk.t = String(t).slice(0, 80); H.dk.l = [...H.dk.l, ...l.map(String).filter((x) => x.trim() && !H.dk.l.includes(x))].slice(-10); const d = $(".dk"); if (!d) return; d.hidden = !(H.dk.t || H.dk.l.length); d.innerHTML = (H.dk.t ? `<b>${esc(H.dk.t)}</b>` : "") + H.dk.l.map((x) => `<p dir="auto">${esc(x.replace(/\$/g, ""))}</p>`).join(""); d.scrollTop = 1e6; }
  function matn() { const m = $(".mt"); if (!m) return; m.innerHTML = H.log.slice(-14).map((x) => `<div class="${x.r}" dir="auto">${esc(x.t)}${x.tr ? `<small>${esc(x.tr)}</small>` : ""}${x.uz ? `<small>${esc(x.uz)}</small>` : ""}${x.fix ? `<em>${esc(x.fix)}</em>` : ""}</div>`).join(""); m.scrollTop = 1e6; }
  const yoz = (r, t) => { if (!t) return; if (!H.cur || H.cur.r !== r) { H.cur = { r, t: "" }; H.log.push(H.cur); } H.cur.t += t; matn(); };

  // ---------------------------------------------------------------- umumiy ovoz chiqarish
  function chal(f, rate) { const c = H.out; if (!c || !f.length) return 0; if (c.state === "suspended") c.resume().catch(() => {}); const b = c.createBuffer(1, f.length, rate); b.getChannelData(0).set(f); const s = c.createBufferSource(); s.buffer = b; s.connect(Ustoz.tahlil(c)); const at = (H.pt || 0) > c.currentTime + 0.01 ? H.pt : c.currentTime + 0.22; s.start(at); H.pt = at + b.duration; Ustoz.pcm(c, f, rate, at); H.src.push(s); holat("gap"); s.onended = () => { if (!H) return; H.src = H.src.filter((x) => x !== s); if (!H.src.length) H.tugadi?.(); }; return b.duration; }
  function jim() { if (!H) return; H.src.forEach((s) => { try { s.onended = null; s.stop(); } catch {} }); H.src = []; H.pt = 0; if (H.out) Ustoz.toxta(H.out); try { speechSynthesis.cancel(); } catch {} Ustoz.yol(null, null); }

  // ---------------------------------------------------------------- 1) jonli dars
  const yub = (o) => { if (H?.ws?.readyState === 1) H.ws.send(JSON.stringify(o)); }, turt = (t) => yub({ clientContent: { turns: [{ role: "user", parts: [{ text: t }] }], turnComplete: true } });
  async function mik() {
    const h = H, s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); if (H !== h) { s.getTracks().forEach((x) => x.stop()); return; } h.st = s; h.inn = new (window.AudioContext || window.webkitAudioContext)(); await h.inn.resume(); const src = h.inn.createMediaStreamSource(s); let a = [], n = 0;
    const q = (f) => { if (H !== h || h.ovozsiz || !h.tayyor) return; const d = past16(f, h.inn.sampleRate); a.push(d); n += d.length; if (n >= 1600) { const z = new Float32Array(n); let o = 0; for (const x of a) { z.set(x, o); o += x.length; } a = []; n = 0; yub({ realtimeInput: { audio: { data: b64f(z), mimeType: "audio/pcm;rate=16000" } } }); } };
    let ok = false; if (h.inn.audioWorklet) try { await h.inn.audioWorklet.addModule(URL.createObjectURL(new Blob([WK], { type: "application/javascript" }))); const w = new AudioWorkletNode(h.inn, "mik"); w.port.onmessage = (e) => q(e.data); src.connect(w); ok = true; } catch {}
    if (!ok) { const w = h.inn.createScriptProcessor(4096, 1, 1); w.onaudioprocess = (e) => q(e.inputBuffer.getChannelData(0).slice(0)); src.connect(w); w.connect(h.inn.destination); }
  }
  function ulan(info, h) {
    return new Promise((ok) => {
      let t = 0; const ws = new WebSocket(info.ws), tm = setTimeout(() => { if (!t) { try { ws.close(); } catch {} ok(false); } }, 12000); h.ws = ws;
      ws.onopen = () => ws.send(JSON.stringify({ setup: info.setup }));
      ws.onmessage = async (ev) => {
        if (H !== h || h.ws !== ws) return; let m; try { m = JSON.parse(typeof ev.data === "string" ? ev.data : await ev.data.text()); } catch { return; }
        if (m.setupComplete) { t = 1; clearTimeout(tm); h.tayyor = true; ok(true); return; }
        if (m.toolCall) { const r = []; for (const f of m.toolCall.functionCalls || []) { const a = f.args || {}; if (f.name === "write_board") { h.mdk = 1; doska(a.title, Array.isArray(a.lines) ? a.lines : [a.lines || ""], a.clear); } else if (f.name === "set_mood") { h.km = Date.now(); kay(String(a.mood || ""), 9000); } else if (f.name === "end_call") { const z = setInterval(() => { if (H !== h) return clearInterval(z); if (!h.src.length) { clearInterval(z); tamom(); } }, 700); } r.push({ id: f.id, name: f.name, response: { result: "ok" } }); } yub({ toolResponse: { functionResponses: r } }); return; }
        const c = m.serverContent; if (!c) { if (m.goAway) qayta(h); return; }
        if (c.interrupted) { jim(); holat("tin"); }
        for (const p of c.modelTurn?.parts ?? []) if (p.inlineData?.data) { h.bor = 1; chal(pcmf(p.inlineData.data), 24000); }
        if (c.inputTranscription?.text) h.oxg = Date.now(), h.jims = 0, yoz("u", c.inputTranscription.text);
        if (c.outputTranscription?.text) { yoz("a", c.outputTranscription.text); if (Date.now() - (h.km || 0) > 7000) { const k = Ustoz.hol(h.cur?.t); if (k) kay(k); } }
        if (c.turnComplete) h.cur = null;
      };
      ws.onclose = () => { clearTimeout(tm); if (!t) return ok(false); if (H === h && h.ws === ws && !h.tam) qayta(h); }; ws.onerror = () => {};
    });
  }
  const sorov = (h, act, x = {}) => h.o.srv({ act, lang: h.o.lang, fan: h.o.fan, nom: h.o.nom, erkak: !!h.o.erkak, dars: h.o.dars, mat: h.o.mat, dar: h.o.dar, tur: h.o.tur, ...x });
  async function jonli(h) { for (let alt = h.alt || 0; alt < 3; alt++) { const i = await sorov(h, "jonli", { alt }); if (H !== h) return null; if (i.e === "limit" || i.e === "auth" || i.e === "net") return i.e; if (!i.ok) continue; h.alt = alt; if (await ulan(i, h)) return "ok"; if (H !== h) return null; } return "band"; }
  async function qayta(h) { if (H !== h || h.qy || h.tam) return; h.qy = 1; h.tayyor = false; jim(); holat("ul", "Aloqa tiklanmoqda…"); try { h.ws?.close(); } catch {} const r = (h.rc = (h.rc || 0) + 1) > 4 ? "band" : await jonli(h); h.qy = 0; if (H !== h) return; if (r !== "ok") return navbat(h, "Jonli aloqa uzildi. Suhbatni shu yerda davom ettiramiz."); turt(`(Connection restored. Continue the lesson from where it stopped, do not greet again. Last lines:\n${h.log.slice(-8).map((x) => (x.r === "u" ? "STUDENT: " : "TEACHER: ") + x.t.slice(0, 200)).join("\n")})`); holat("tin"); }
  function yopish(h) { if (!h) return; h.el?.parentElement?.classList.remove("sbq"); document.querySelector(".sbq")?.classList.remove("sbq"); h.tam = 1; Ustoz.sess("auto"); clearInterval(h.tm); clearTimeout(h.kt); clearTimeout(h.wd); jim(); try { h.rec?.state === "recording" && h.rec.stop(); } catch {} try { h.ws?.close(); } catch {} try { h.st?.getTracks().forEach((x) => x.stop()); } catch {} try { h.inn?.close(); } catch {} try { h.out?.close(); } catch {} try { tg?.disableClosingConfirmation?.(); } catch {} if (H === h) H = null; }
  function tamom() { const h = H; if (!h) return; const m = h.log.filter((x) => x.r === "u").length; yopish(h); h.o.tugadi ? h.o.tugadi(m) : h.o.orqa(); }

  function chiz(h, ich) { h.o.ekr(`<div class="h"><button class="x" onclick="orqaga()" aria-label="Orqaga">‹</button><h1 style="font-size:19px">${esc(h.o.dars)}</h1></div><div class="sb">${Ustoz.html(h.o.u)}<div class="hl" role="status"></div><div class="dk" hidden></div><div class="mt" aria-live="polite"></div>${ich}</div>`, () => { yopish(h); h.o.orqa(); }); h.el = document.querySelector(".sb"); h.el.parentElement.classList.add("sbq"); h.el.classList.toggle("nv", h.rej === "n"); if (h.dk) doska("", []); matn(); }
  const yozuv = (f) => { const t = $("textarea"), b = $(".yz button"); if (!t) return; b.onclick = () => { const q = t.value.trim(); if (!q) return; t.value = ""; f(q); }; t.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); b.click(); } }; };
  const YZ = `<div class="yz"><textarea placeholder="Yoki shu yerga yozing" maxlength="400" aria-label="Ustozga yozish"></textarea><button aria-label="Yuborish">➤</button></div>`;

  async function och(o) {
    yopish(H); const h = (H = { o, log: [], src: [], alt: 0 }); h.out = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 }); h.out.resume().catch(() => {}); Ustoz.uygot(h.out); Ustoz.sess("play-and-record"); h.tugadi = () => holat(h.tayyor && h.rej === "j" ? "tin" : "kut"); h.rej = "j";
    chiz(h, `<div class="tg"><button data-m>Mikrofonni o‘chirish</button><button class="q" data-t>Tugatish</button></div>${YZ}`); holat("ul"); kay("happy"); try { tg?.enableClosingConfirmation?.(); } catch {}
    $("[data-t]").onclick = tamom; $("[data-m]").onclick = (e) => { h.ovozsiz = !h.ovozsiz; e.target.textContent = h.ovozsiz ? "Mikrofonni yoqish" : "Mikrofonni o‘chirish"; e.target.classList.toggle("on", h.ovozsiz); if (!h.src.length) holat("tin"); }; yozuv((q) => { jim(); h.cur = null; yoz("u", q); h.cur = null; turt(q); holat("oy"); });
    try { await mik(); } catch { return navbat(h, "Mikrofonga ruxsat yo‘q. Yozib suhbatlashsangiz ham bo‘ladi."); }
    const r = await jonli(h); if (H !== h || r === null) return;
    if (r !== "ok") return navbat(h, r === "limit" ? "Bugungi jonli dars limiti tugadi. Oddiy suhbatda davom etamiz." : r === "auth" ? "Suhbat faqat Telegram ichida ishlaydi." : "Jonli aloqa hozir band. Oddiy suhbatda davom etamiz.");
    turt("(The student has joined the lesson. Start now.)"); holat("oy", "Ustoz kelyapti…"); h.wd = setTimeout(() => { if (H === h && !h.bor) { h.alt++; qayta(h); } }, 11000); h.t0 = h.oxg = Date.now(); h.tm = setInterval(() => { if (h.src.length || !h.tayyor || h.ovozsiz) h.oxg = Date.now(); else if (h.bor && Date.now() - h.oxg > 16000 && (h.jims = (h.jims || 0) + 1) < 4) { h.oxg = Date.now(); turt("(The student has been silent for a while. Help: say it more simply or give a hint, then ask one easy question.)"); } if (Date.now() - h.t0 > 13.5 * 60e3 && !h.og) { h.og = 1; turt("(About one minute left: summarise what was learned, give a tiny homework, say goodbye, then call end_call.)"); } if (Date.now() - h.t0 > 15.5 * 60e3) tamom(); }, 5000);
  }

  // ---------------------------------------------------------------- 2) navbatma-navbat suhbat
  async function navbat(h, xabar) {
    if (H !== h) return; h.rej = "n"; h.tayyor = false; clearInterval(h.tm); clearTimeout(h.wd); jim(); try { h.ws?.close(); } catch {} h.ws = null; try { h.st?.getTracks().forEach((x) => x.stop()); h.inn?.close(); } catch {} h.st = h.inn = null;
    let md = ""; try { md = localStorage.getItem("gb_model") || ""; } catch {}
    chiz(h, `<select aria-label="AI model"><option value="">AI model: avtomatik</option></select><div class="tg" style="grid-template-columns:1fr"><button data-g>Bosib gapiring</button></div>${YZ}`); holat("kut", xabar); const sl = $("select"); sl.onchange = () => { md = sl.value; try { localStorage.setItem("gb_model", md); } catch {} };
    sorov(h, "modellar").then((j) => { if (H !== h || !j.m) return; sl.innerHTML += j.m.map((x) => `<option value="${esc(x.id)}" ${x.id === md ? "selected" : ""}>${esc(x.nom)}</option>`).join(""); });
    const xato = (e) => holat("kut", e === "limit" ? "Bugungi suhbat limiti tugadi. Ertaga davom etamiz." : e === "auth" ? "Suhbat faqat Telegram ichida ishlaydi." : e === "jim" || e === "qisqa" ? "Ovoz eshitilmadi. Yana bir marta ayting." : "Javob kelmadi. Birozdan keyin qayta urinib ko‘ring.");
    const yur = async (x) => {
      if (H !== h || h.bnd) return; h.bnd = 1; jim(); holat("oy"); kay("thinking", 30000); const j = await sorov(h, "suhbat", { model: md, msgs: h.log.slice(-12).map((q) => ({ r: q.r, t: q.t })), ...x }); if (H !== h) return; h.bnd = 0; kay(""); if (!j.say) return xato(j.e);
      if (j.heard) h.log.push({ r: "u", t: j.heard }); h.log.push({ r: "a", t: j.say, tr: j.tr, uz: j.uz, fix: j.fix }); matn(); if (j.board) doska("", [j.board]); const k = j.mood || Ustoz.hol(j.say) || ""; kay(k, 12000); holat("oy", `${h.o.nom} javob beryapti`); await gapir(h, j.say, k);
    };
    yozuv((q) => yur({ text: q })); const g = $("[data-g]");
    g.onclick = async () => {
      if (h.rec?.state === "recording") return h.rec.stop(); if (h.bnd) return; jim(); let s; try { s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { return holat("kut", "Mikrofonga ruxsat berilmadi. Pastga yozib yuboring."); } if (H !== h) return s.getTracks().forEach((x) => x.stop());
      const tp = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"].find((t) => window.MediaRecorder?.isTypeSupported?.(t)) || "", r = (h.rec = new MediaRecorder(s, tp ? { mimeType: tp } : undefined)), q = [], tm = setTimeout(() => r.state === "recording" && r.stop(), 20000); r.ondataavailable = (e) => e.data.size && q.push(e.data); g.textContent = "Tugatdim, yuborish"; g.classList.add("on"); holat("tin", "Tinglayapman…");
      r.onstop = async () => { clearTimeout(tm); s.getTracks().forEach((x) => x.stop()); if (H !== h) return; g.textContent = "Bosib gapiring"; g.classList.remove("on"); const b = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1] || ""); f.readAsDataURL(new Blob(q, { type: r.mimeType || tp })); }); yur({ b64: b }); }; r.start();
    };
    if (!h.log.length && !/Telegram ichida/.test(xabar)) yur({});
  }
  /** Ovoz: avval serverdagi bepul TTS, limiti tugasa telefonning o'z ovozi (lab matnga qarab yuradi) */
  async function gapir(h, t, k) {
    const o = h.tts === 0 ? {} : await sorov(h, "ovoz", { text: t, kay: k }); if (H !== h) return; if (o.pcm) { chal(pcmf(o.pcm), o.rate || 24000); return; } if (o.e) h.tts = 0;
    const l = h.o.fan ? "uz" : h.o.lang; const tv = Ustoz.tel(l, h.o.erkak), v = tv.voice;
    const son = () => { if (H === h) { Ustoz.yol(null, null); holat("kut", "Navbat sizniki"); } }; if (!v) return son();
    const u = new SpeechSynthesisUtterance(t), s = Ustoz.matn(t), f = { get currentTime() { return (performance.now() - f.t0) / 1000 + f.sil; }, t0: 0, sil: 0, playbackRate: 1, paused: false, ended: false }; u.voice = v; u.pitch = tv.pitch; u.lang = v.lang; u.rate = 0.95; u.onstart = () => { if (H !== h) return; f.t0 = performance.now(); Ustoz.yol(f, s, /[?？؟]$/.test(t)); holat("gap"); }; u.onboundary = (e) => { if (e.charIndex > 0) { const q = (e.charIndex / t.length) * s.length * 0.03; f.sil += q - f.currentTime; } }; u.onend = u.onerror = son; (u._uz = l === "uz", Ustoz.telAyt(u));
  }
  addEventListener("pagehide", () => yopish(H)); window.Suhbat = { och, yop: () => yopish(H) };
})();
