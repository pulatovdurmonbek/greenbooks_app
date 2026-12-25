// ✨ Umumiy effektlar: yorug'lik spraytlari, konfetti, uchqunlar, tovushlar. Hammasi canvas bilan, rasm fayllarisiz.
(function (g) {
  "use strict";
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, cache = {};
  /** yumshoq yorug'lik dog'i (keshlanadi) */
  function glow(col) { if (cache[col]) return cache[col]; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), r = x.createRadialGradient(32, 32, 0, 32, 32, 32), h = (a) => `rgba(${[1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16)).join()},${a})`; r.addColorStop(0, h(1)); r.addColorStop(.25, h(.55)); r.addColorStop(.6, h(.14)); r.addColorStop(1, h(0)); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return (cache[col] = c); }
  let cv = null, cx, P = [], raf = 0, last = 0;
  function run(now) {
    const dt = Math.max(0, Math.min(.04, (now - last) / 1000 || .016)); last = now; const d = cv.width / innerWidth; cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of P) { p.l -= dt; p.vy += p.gr * dt; p.vx *= 1 - p.dr * dt; p.vy *= 1 - p.dr * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; cx.globalAlpha = Math.max(0, Math.min(1, p.l * 2)); if (p.sp) { cx.globalCompositeOperation = "lighter"; const s = p.s * 4; cx.drawImage(glow(p.c), p.x - s, p.y - s, s * 2, s * 2); cx.globalCompositeOperation = "source-over"; } else { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, Math.cos(p.a * 2.3)); cx.fillStyle = p.c; cx.fillRect(-p.s, -p.s * .55, p.s * 2, p.s * 1.1); cx.restore(); } }
    P = P.filter((p) => p.l > 0 && p.y < innerHeight + 30); if (P.length) raf = requestAnimationFrame(run); else { raf = 0; cv.remove(); cv = null; }
  }
  function add(a) { if (calm) return; if (!cv) { cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60"; const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx = cv.getContext("2d"); document.body.append(cv); } P.push(...a.slice(0, 320 - P.length)); if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); } }
  const R = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
  const CC = ["#1fa39a", "#ffc93c", "#ff6b4a", "#5b8def", "#e85d9e", "#7bd389"];
  function confetti() { const a = []; for (const s of [-1, 1]) for (let i = 0; i < 70; i++) a.push({ x: s < 0 ? -5 : innerWidth + 5, y: innerHeight * .7, vx: -s * R(120, 620), vy: R(-900, -260), gr: 620, dr: .9, l: R(1.8, 3), a: R(0, 6), w: R(-7, 7), s: R(4, 7), c: pick(CC) }); add(a); }
  function burst(x, y, cols = ["#ffd257", "#7bffc0"], n = 22) { add(Array.from({ length: n }, () => { const t = R(0, 6.28), v = R(50, 300); return { x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 40, gr: 260, dr: 2.2, l: R(.35, .8), a: 0, w: 0, s: R(1.5, 3.6), c: pick(cols), sp: 1 }; })); }
  const burstAt = (el, cols, n) => { const r = el.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, cols, n); };
  let AC = null; const ctx = () => { try { AC = AC || new (g.AudioContext || g.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; } catch { return null; } };
  function tone(f, d, type = "sine", v = .06, to, at = 0) { const A = ctx(); if (!A) return; try { const o = A.createOscillator(), a = A.createGain(), t = A.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(A.destination); o.start(t); o.stop(t + d + .02); } catch { /* ovozsiz */ } }
  /** shovqinli portlash */
  function noise(d, v, f0, f1) { const A = ctx(); if (!A) return; try { const n = A.sampleRate * d | 0, b = A.createBuffer(1, n, A.sampleRate), q = b.getChannelData(0); for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = A.createBufferSource(), f = A.createBiquadFilter(), a = A.createGain(), t = A.currentTime; s.buffer = b; f.type = "lowpass"; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); a.gain.value = v; s.connect(f).connect(a).connect(A.destination); s.start(); } catch { /* ovozsiz */ } }
  const chime = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .35, "sine", .045, 0, i * .07));
  g.FX = { glow, confetti, burst, burstAt, tone, noise, chime, calm, R, pick };
})(window);
