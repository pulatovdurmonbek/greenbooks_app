// Bilyard (8-shar): fizika, qoidalar va kompyuter. Brauzer va server (Deno) uchun bir xil — natija har ikkalasida aynan bir xil chiqadi.
// Stol: 100 x 50 birlik (2,54 m x 1,27 m), shar radiusi 1.13.
export const TW = 100, TH = 50, R = 1.13;
export const POCKETS = [[0, 0, 2.6], [50, -0.6, 2.2], [100, 0, 2.6], [0, 50, 2.6], [50, 50.6, 2.2], [100, 50, 2.6]];
const DT = 0.002, FRICT = 17, CUSHION = 0.78, BALL_E = 0.96, MAXV = 190, FRAME_EVERY = 8;
export const SOLIDS = [1, 2, 3, 4, 5, 6, 7], STRIPES = [9, 10, 11, 12, 13, 14, 15];
export const COLORS = { 0: "#f8f6ef", 1: "#f2c200", 2: "#1d4fb8", 3: "#d0261e", 4: "#5b2a86", 5: "#f07a13", 6: "#167a3a", 7: "#7a1f1f", 8: "#111", 9: "#f2c200", 10: "#1d4fb8", 11: "#d0261e", 12: "#5b2a86", 13: "#f07a13", 14: "#167a3a", 15: "#7a1f1f" };

export function rack() {
  const order = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15]; // 8 — markazda (3-qator o'rtasi)
  const balls = [{ id: 0, x: 25, y: 25, in: false }];
  let k = 0;
  for (let row = 0; row < 5; row++) for (let i = 0; i <= row; i++) {
    balls.push({ id: order[k++], x: 72 + row * R * 1.75, y: 25 + (i - row / 2) * R * 2.02, in: false });
  }
  return balls;
}
export function newGame() { return { balls: rack(), turn: "host", groups: { host: null, guest: null }, inHand: false, shots: 0, last: null }; }
const own = (g) => (g === "solid" ? SOLIDS : g === "stripe" ? STRIPES : []);
const groupOf = (id) => (id >= 1 && id <= 7 ? "solid" : id >= 9 ? "stripe" : null);
const r6 = (v) => Math.round(v * 1e6) / 1e6; // turli qurilmalarda bir xil natija uchun

/** Bitta zarba: {a: burchak (rad), p: kuch 0..1, s: aylanish -1 (orqaga) .. 1 (oldinga)}. Natija va kadrlar qaytadi. */
export function simulate(ballsIn, shot, wantFrames = false) {
  const B = ballsIn.map((b) => ({ ...b, vx: 0, vy: 0 }));
  const cue = B.find((b) => b.id === 0);
  const sp = Math.max(0.05, Math.min(1, +shot.p || 0)) * MAXV, a = +shot.a || 0, spin = Math.max(-1, Math.min(1, +shot.s || 0));
  cue.vx = Math.cos(a) * sp; cue.vy = Math.sin(a) * sp;
  let firstHit = null, spinUsed = false, rails = 0;
  const potted = [], frames = [];
  for (let step = 0; step < 12000; step++) {
    let moving = false;
    for (const b of B) {
      if (b.in || (b.vx === 0 && b.vy === 0)) continue;
      moving = true;
      b.x += b.vx * DT; b.y += b.vy * DT;
      const v = Math.hypot(b.vx, b.vy), nv = v - FRICT * DT;
      if (nv <= 0.25) { b.vx = 0; b.vy = 0; } else { b.vx *= nv / v; b.vy *= nv / v; }
      // cho'ntak
      for (const [px, py, pr] of POCKETS) if ((b.x - px) ** 2 + (b.y - py) ** 2 < pr * pr) { b.in = true; b.vx = b.vy = 0; potted.push(b.id); break; }
      if (b.in) continue;
      // bortlar (cho'ntak og'zidan tashqari)
      if (b.x < R) { b.x = R; b.vx = -b.vx * CUSHION; b.vy *= 0.97; rails++; }
      if (b.x > TW - R) { b.x = TW - R; b.vx = -b.vx * CUSHION; b.vy *= 0.97; rails++; }
      if (b.y < R) { b.y = R; b.vy = -b.vy * CUSHION; b.vx *= 0.97; rails++; }
      if (b.y > TH - R) { b.y = TH - R; b.vy = -b.vy * CUSHION; b.vx *= 0.97; rails++; }
    }
    // sharlar to'qnashuvi (teng massa)
    for (let i = 0; i < B.length; i++) {
      const p = B[i]; if (p.in) continue;
      for (let j = i + 1; j < B.length; j++) {
        const q = B[j]; if (q.in) continue;
        const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy;
        if (d2 >= 4 * R * R || d2 === 0) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
        const rel = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
        const ov = 2 * R - d; p.x -= nx * ov / 2; p.y -= ny * ov / 2; q.x += nx * ov / 2; q.y += ny * ov / 2;
        if (rel <= 0) continue;
        const imp = rel * (1 + BALL_E) / 2;
        p.vx -= imp * nx; p.vy -= imp * ny; q.vx += imp * nx; q.vy += imp * ny;
        if (firstHit === null && (p.id === 0 || q.id === 0)) {
          firstHit = p.id === 0 ? q.id : p.id;
          if (!spinUsed) { // oldinga/orqaga aylanish: biringchi urilishdan keyin oq shar yo'nalishi
            spinUsed = true;
            const c = p.id === 0 ? p : q;
            c.vx += Math.cos(a) * sp * 0.35 * spin; c.vy += Math.sin(a) * sp * 0.35 * spin;
          }
        }
      }
    }
    if (wantFrames && step % FRAME_EVERY === 0) frames.push(B.map((b) => (b.in ? null : [Math.round(b.x * 100) / 100, Math.round(b.y * 100) / 100])));
    if (!moving) break;
  }
  const out = B.map((b) => ({ id: b.id, x: r6(b.x), y: r6(b.y), in: b.in }));
  if (wantFrames) frames.push(out.map((b) => (b.in ? null : [b.x, b.y])));
  return { balls: out, firstHit, potted, rails, frames };
}

/** Zarbani qoidalar bo'yicha baholash: holat o'zgaradi. Qaytadi: {foul, potted, winner?, keep} */
export function applyShot(st, role, shot) {
  const other = role === "host" ? "guest" : "host";
  if (st.turn !== role) throw new Error("not_your_turn");
  if (st.inHand && shot.cx != null) { // "qo'lda shar": oq sharni stolga qo'yish
    const cx = +shot.cx, cy = +shot.cy;
    if (!(cx > R && cx < TW - R && cy > R && cy < TH - R)) throw new Error("bad_move");
    if (st.balls.some((b) => !b.in && b.id !== 0 && Math.hypot(b.x - cx, b.y - cy) < 2 * R + 0.05)) throw new Error("bad_move");
    const c = st.balls.find((b) => b.id === 0); c.x = cx; c.y = cy; c.in = false;
  }
  const before = st.balls;
  const res = simulate(before, shot);
  st.balls = res.balls; st.shots++;
  const myG = st.groups[role];
  const left = (g) => own(g).filter((id) => !st.balls.find((b) => b.id === id).in).length;
  const cueIn = res.potted.includes(0), eightIn = res.potted.includes(8);
  let foul = cueIn || res.firstHit === null;
  if (!foul && myG) {
    const remainingBefore = own(myG).filter((id) => !before.find((b) => b.id === id).in).length;
    foul = remainingBefore > 0 ? !own(myG).includes(res.firstHit) : res.firstHit !== 8;
  }
  if (!foul && !myG && res.firstHit === 8) foul = true;
  if (!foul && res.firstHit !== null && res.rails === 0 && !res.potted.length && st.shots > 1) foul = true; // hech narsa bortga tegmadi
  st.last = { role, shot, firstHit: res.firstHit, potted: res.potted, foul };
  if (eightIn) {
    const cleared = myG && left(myG) === 0;
    return { ...res, foul, winner: cleared && !foul ? role : other };
  }
  // guruh belgilash
  if (!myG && !foul) {
    const first = res.potted.find((id) => groupOf(id));
    if (first) { st.groups[role] = groupOf(first); st.groups[other] = groupOf(first) === "solid" ? "stripe" : "solid"; }
  }
  const g = st.groups[role];
  const keep = !foul && res.potted.some((id) => (g ? own(g).includes(id) : groupOf(id)));
  if (cueIn) { const c = st.balls.find((b) => b.id === 0); c.in = false; c.x = 25; c.y = 25; while (st.balls.some((b) => !b.in && b.id !== 0 && Math.hypot(b.x - c.x, b.y - c.y) < 2 * R)) c.y += 2.4; }
  st.inHand = foul;
  if (!keep) st.turn = other;
  return { ...res, foul, keep };
}

/** Kompyuter zarbasi: "arvoh shar" usuli bilan nomzodlar, har birini sinab ko'rib eng yaxshisini tanlaydi. */
export function botShot(st, level = 1) {
  const role = st.turn, myG = st.groups[role];
  const live = st.balls.filter((b) => !b.in);
  const cue = live.find((b) => b.id === 0);
  let targets = live.filter((b) => b.id !== 0 && b.id !== 8 && (!myG || own(myG).includes(b.id)));
  if (!targets.length) targets = live.filter((b) => b.id === 8);
  const cands = [];
  for (const t of targets) for (const [px, py] of POCKETS) {
    const dx = px - t.x, dy = py - t.y, d = Math.hypot(dx, dy);
    const gx = t.x - dx / d * 2 * R, gy = t.y - dy / d * 2 * R; // arvoh shar
    const a = Math.atan2(gy - cue.y, gx - cue.x);
    const cut = Math.abs(Math.atan2(dy, dx) - a) % (2 * Math.PI);
    if (cut > 1.35 && cut < 2 * Math.PI - 1.35) continue; // juda qiya
    const dist = Math.hypot(gx - cue.x, gy - cue.y) + d;
    for (const p of [Math.min(1, 0.22 + dist / 160), Math.min(1, 0.4 + dist / 120)]) cands.push({ a, p, s: 0 });
  }
  for (let i = 0; i < 6; i++) cands.push({ a: (i / 6) * Math.PI * 2 + 0.1, p: 0.55, s: 0 });
  const myBalls = myG ? own(myG) : null;
  let best = cands[0], bv = -1e9;
  for (const c of cands.slice(0, 34)) {
    const sim = { ...st, balls: st.balls.map((b) => ({ ...b })), groups: { ...st.groups }, turn: role, inHand: false };
    let r; try { r = applyShot(sim, role, c); } catch { continue; }
    let v = 0;
    if (r.winner === role) v += 1000; else if (r.winner) v -= 1000;
    if (r.foul) v -= 30;
    v += r.potted.filter((id) => id !== 0 && id !== 8 && (!myBalls || myBalls.includes(id))).length * 25;
    v -= r.potted.filter((id) => myBalls && id !== 0 && id !== 8 && !myBalls.includes(id)).length * 10;
    if (r.keep) v += 10;
    v += Math.random() * (level ? 4 : 20);
    if (v > bv) { bv = v; best = c; }
  }
  // biroz insoniy xato
  return { a: best.a + (Math.random() - 0.5) * (level ? 0.012 : 0.04), p: best.p, s: best.s };
}
