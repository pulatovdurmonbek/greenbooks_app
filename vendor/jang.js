// GreenBooks · Zarba ustalari: jang harakatlari (kalit kadrlar + IK). Hamma o'lcham 1,8 m bo'yli odam uchun, metrda.
// x — jangchining chapi, y — yuqori, z — oldinga. yaw musbat = tana chapga buriladi.
import { resetPose, rotateWorld, aim, ik2, toWorld, dirWorld, THREE } from "./rig3d.js";
const V3 = THREE.Vector3, Q = THREE.Quaternion, UP = new V3(0, 1, 0);
const qa = (ax, a) => new Q().setFromAxisAngle(ax, a);
/** Jangovar tik turish: chap oyoq oldinda, qo'llar iyak oldida, tirsaklar pastda. */
export const BASE = { drop: .11, hx: 0, hz: 0, yaw: -.5, pitch: 0, roll: 0, twist: -.12, lean: .16, side: 0, head: -.04, hyaw: .5,
  lf: [.1, 0, .25], rf: [-.13, 0, -.27], lt: [.12, -.32, 1], rt: [-.55, -.3, .85], lk: [.12, .1, 1], rk: [-.35, .1, 1],
  lh: [.1, 1.38, .41], rh: [-.05, 1.35, .25], lp: [.45, -1, -.05], rp: [-.6, -1, -.05] };
const K = (t, o = {}, e = "io") => ({ t, p: { ...BASE, ...o }, e });
const G2 = { lh: [.12, 1.45, .32], rh: [-.06, 1.44, .24] };
/** Har zarba: dur — umumiy vaqt, hit — tegish oralig'i, by — tegadigan suyak, k — kalit kadrlar. */
export const MOVES = {
  jab: { dur: .36, hit: [.08, .17], by: "LeftHand", dmg: 5, stun: .26, push: 1.2, at: "hi", k: [K(0), K(.045, { lh: [.13, 1.4, .33], hz: -.03 }), K(.11, { lh: [.0, 1.47, 1.05], lp: [1, -.7, 0], yaw: -.95, twist: -.2, hz: .15, lf: [.08, 0, .38], rf: [-.13, .03, -.22], hyaw: .95, lean: .14 }, "out"), K(.17, { lh: [.0, 1.46, 1.0], lp: [1, -.7, 0], yaw: -.9, twist: -.18, hz: .14, lf: [.08, 0, .38], rf: [-.13, .02, -.2], hyaw: .9 }), K(.36)] },
  cross: { dur: .46, hit: [.12, .22], by: "RightHand", dmg: 7, stun: .32, push: 1.7, at: "hi", k: [K(0), K(.07, { rh: [-.16, 1.38, .12], yaw: -.75, hz: -.04, hyaw: .75, drop: .15 }), K(.15, { rh: [.0, 1.47, 1.1], rp: [-1, -.6, 0], lh: [.14, 1.47, .22], yaw: .35, twist: .28, hz: .2, lean: .24, hyaw: -.5, lf: [.12, 0, .36], rf: [-.12, .07, -.14], rt: [-.1, -.85, .6] }, "out"), K(.22, { rh: [.0, 1.45, 1.05], rp: [-1, -.6, 0], lh: [.14, 1.47, .22], yaw: .32, twist: .25, hz: .19, lean: .23, hyaw: -.48, lf: [.12, 0, .36], rf: [-.12, .06, -.13], rt: [-.1, -.85, .6] }), K(.46)] },
  hook: { dur: .52, hit: [.14, .25], by: "LeftHand", dmg: 9, stun: .42, push: 2.2, at: "hi", k: [K(0), K(.09, { lh: [.36, 1.36, .22], lp: [1, -.45, -.3], yaw: -1, hyaw: 1, drop: .17, lean: .2, side: -.08 }), K(.18, { lh: [.02, 1.5, .72], lp: [1, .05, .1], yaw: .1, twist: .15, hz: .15, hyaw: -.15, lf: [.1, .04, .32], lt: [-.4, -.7, .8], ...{ rh: G2.rh } }, "out"), K(.26, { lh: [-.32, 1.47, .5], lp: [1, .1, .5], yaw: .6, twist: .3, hz: .13, hyaw: -.7, lf: [.1, .05, .32], lt: [-.6, -.7, .6], rh: G2.rh }), K(.52)] },
  upper: { dur: .58, hit: [.15, .27], by: "RightHand", dmg: 11, stun: .55, push: 1.6, lift: 2.6, at: "hi", k: [K(0), K(.11, { rh: [-.2, .98, .1], rp: [-.6, -.8, -.6], drop: .34, yaw: -.9, hyaw: .8, lean: .36, side: .1 }), K(.19, { rh: [.0, 1.62, .6], rp: [-.35, -1, .2], lh: [.18, 1.35, .2], drop: .02, yaw: .45, twist: .2, hz: .2, lean: -.02, hyaw: -.5, rf: [-.12, .1, -.08], rt: [-.1, -.9, .5], lf: [.12, 0, .34] }, "out"), K(.29, { rh: [.04, 1.82, .42], rp: [-.4, -1, .3], lh: [.18, 1.33, .2], drop: .0, yaw: .6, twist: .2, hz: .18, lean: -.12, hyaw: -.6, rf: [-.12, .1, -.06], rt: [-.1, -.9, .5], lf: [.12, 0, .34] }), K(.58)] },
  kick: { dur: .6, hit: [.16, .28], by: "RightFoot", dmg: 10, stun: .42, push: 2.8, at: "lo", k: [K(0), K(.1, { rf: [-.08, .55, .22], rk: [-.05, .7, 1], rt: [0, -.6, 1], yaw: .1, hyaw: -.1, lean: .05, hz: .03, lf: [.06, 0, .12], lh: [.16, 1.42, .3], rh: [-.12, 1.38, .22] }), K(.19, { rf: [-.02, 1.0, 1.08], rk: [-.05, 1, .4], rt: [0, 1, .45], yaw: .25, pitch: -.22, lean: -.2, hz: .16, drop: .06, hyaw: -.2, head: .3, lf: [.06, 0, .12], lh: [.2, 1.34, .26], rh: [-.2, 1.2, .1] }, "out"), K(.28, { rf: [-.02, .98, 1.04], rk: [-.05, 1, .4], rt: [0, 1, .45], yaw: .25, pitch: -.22, lean: -.18, hz: .16, drop: .06, hyaw: -.2, head: .28, lf: [.06, 0, .12], lh: [.2, 1.34, .26], rh: [-.2, 1.2, .1] }), K(.4, { rf: [-.08, .5, .3], rk: [-.05, .7, 1], rt: [0, -.6, 1], yaw: .0, hyaw: 0, lean: .05, lf: [.06, 0, .14] }), K(.6)] },
  round: { dur: .72, hit: [.2, .34], by: "RightFoot", dmg: 13, stun: .55, push: 3, at: "hi", k: [K(0), K(.12, { rf: [-.38, .6, -.05], rk: [-1, .6, .45], rt: [-.6, -.6, .5], yaw: .35, hyaw: -.3, lean: .06, side: -.12, drop: .1, lf: [.05, 0, .08], lt: [.75, -.3, .6], lh: [.16, 1.44, .28] }), K(.23, { rf: [.02, 1.38, 1.0], rk: [-.6, .7, .3], rt: [.9, .25, .45], yaw: 1.35, roll: -.38, side: -.3, lean: -.1, hz: .12, drop: .04, hyaw: -1.15, lf: [.04, 0, .06], lt: [1, -.3, -.1], lk: [.8, .1, .5], lh: [.2, 1.36, .22], rh: [-.32, 1.05, -.12] }, "out"), K(.33, { rf: [.42, 1.22, .72], rk: [-.3, .6, .8], rt: [1, .1, 0], yaw: 1.7, roll: -.34, side: -.26, lean: -.06, hz: .1, drop: .05, hyaw: -1.3, lf: [.04, 0, .06], lt: [1, -.3, -.3], lk: [.8, .1, .3], lh: [.2, 1.36, .22], rh: [-.34, 1.1, -.1] }), K(.5, { rf: [.05, .35, .3], rk: [-.2, .5, 1], yaw: .5, hyaw: -.45, lf: [.06, 0, .1], lt: [.6, -.3, .8] }), K(.72)] },
  sweep: { dur: .66, hit: [.18, .32], by: "RightFoot", dmg: 8, stun: .5, push: 1.4, lift: 2, at: "low", k: [K(0), K(.12, { drop: .46, lean: .5, yaw: -.3, hyaw: .2, rf: [-.45, .05, -.1], rk: [-.9, .6, .6], lf: [.1, 0, .16], lh: [.15, 1.0, .42], rh: [-.12, 1.02, .3] }), K(.22, { drop: .52, lean: .42, yaw: .9, hyaw: -.8, side: -.12, rf: [-.02, .09, 1.02], rk: [-.3, 1, .4], rt: [.8, .2, .6], lf: [.08, 0, .06], lt: [.8, -.3, .5], lh: [.2, 1.0, .4], rh: [-.25, .85, .05] }, "out"), K(.33, { drop: .5, lean: .42, yaw: 1.3, hyaw: -1.1, side: -.12, rf: [.45, .09, .72], rk: [0, 1, .5], rt: [1, .2, .2], lf: [.08, 0, .06], lt: [.9, -.3, .4], lh: [.2, 1.0, .4], rh: [-.25, .85, .05] }), K(.66)] },
  jkick: { dur: .7, hit: [.1, .5], by: "RightFoot", air: true, dmg: 10, stun: .45, push: 2.6, at: "hi", k: [K(0, { lf: [.12, .25, .15], rf: [-.14, .2, -.1] }), K(.07, { rf: [-.08, .6, .15], rk: [0, .8, 1], lf: [.12, .4, .1], yaw: .1, hyaw: -.1 }), K(.14, { rf: [-.02, .78, 1.02], rk: [0, 1, .4], rt: [0, 1, .5], lf: [.1, .42, .02], lk: [.2, .5, 1], lt: [.1, -.9, .3], yaw: .4, lean: -.22, pitch: -.15, hyaw: -.35, head: .3, lh: [.22, 1.38, .3], rh: [-.28, 1.15, .0] }, "out"), K(.5, { rf: [-.02, .74, 1.0], rk: [0, 1, .4], rt: [0, 1, .5], lf: [.1, .42, .02], lk: [.2, .5, 1], lt: [.1, -.9, .3], yaw: .4, lean: -.2, pitch: -.15, hyaw: -.35, head: .3, lh: [.22, 1.38, .3], rh: [-.28, 1.15, .0] }), K(.7, { lf: [.12, .1, .2], rf: [-.14, .1, -.2] })] },
};
const SPEC = [K(0), K(.24, { lh: [-.12, 1.06, .06], rh: [-.28, 1.0, -.06], lp: [.8, -.6, .4], rp: [-1, -.3, -.4], yaw: -1, hyaw: .95, drop: .28, lean: .24, hz: -.08, lf: [.12, 0, .34], rf: [-.16, 0, -.34] }), K(.36, { lh: [.07, 1.36, .95], rh: [-.07, 1.3, .95], lp: [1, -.6, 0], rp: [-1, -.6, 0], yaw: .0, twist: 0, hyaw: 0, drop: .22, lean: .18, hz: .18, lf: [.12, 0, .4], rf: [-.16, .04, -.3], rt: [-.3, -.7, .7] }, "out"), K(.58, { lh: [.07, 1.36, .92], rh: [-.07, 1.3, .92], lp: [1, -.6, 0], rp: [-1, -.6, 0], yaw: .0, twist: 0, hyaw: 0, drop: .22, lean: .16, hz: .17, lf: [.12, 0, .4], rf: [-.16, .04, -.3], rt: [-.3, -.7, .7] }), K(.8)];
const KO = [K(0, { head: -.4, lean: -.2 }), K(.16, { pitch: -.45, lean: -.3, head: -.35, yaw: -.1, hyaw: 0, hz: -.18, drop: .16, lh: [.46, 1.3, .0], rh: [-.46, 1.22, -.05], lp: [1, -.2, -.3], rp: [-1, -.2, -.3], lf: [.12, .08, .3], rf: [-.14, .02, .05] }), K(.42, { pitch: -1.25, lean: -.12, head: .25, yaw: 0, hyaw: 0, twist: 0, hz: -.5, drop: .66, lh: [.62, .55, -.75], rh: [-.62, .5, -.7], lp: [.6, 0, .6], rp: [-.6, 0, .6], lf: [.16, .4, .42], rf: [-.16, .28, .4], lt: [.2, .9, .4], rt: [-.2, .9, .4], lk: [.2, 1, .3], rk: [-.2, 1, .3] }, "in"), K(.56, { pitch: -1.5, lean: .06, head: .3, yaw: 0, hyaw: 0, twist: 0, hz: -.56, drop: .84, lh: [.66, .12, -.82], rh: [-.62, .12, -.78], lp: [.6, .3, .4], rp: [-.6, .3, .4], lf: [.18, .14, .34], rf: [-.17, .07, .36], lt: [.4, .8, .5], rt: [-.4, .8, .5], lk: [.3, 1, .2], rk: [-.3, 1, .2] }, "in"), K(.72, { pitch: -1.42, lean: .1, head: .1, yaw: 0, hyaw: 0, twist: 0, hz: -.58, drop: .79, lh: [.66, .16, -.8], rh: [-.62, .14, -.76], lp: [.6, .3, .4], rp: [-.6, .3, .4], lf: [.18, .22, .3], rf: [-.17, .07, .37], lt: [.4, .8, .5], rt: [-.4, .8, .5], lk: [.3, 1, .2], rk: [-.3, 1, .2] }), K(.95, { pitch: -1.52, lean: .02, head: .05, yaw: 0, hyaw: .3, twist: 0, hz: -.58, drop: .85, lh: [.68, .07, -.72], rh: [-.6, .07, -.62], lp: [.6, .3, .2], rp: [-.6, .3, .2], lf: [.2, .07, .22], rf: [-.18, .07, .38], lt: [.6, .7, .5], rt: [-.6, .7, .5], lk: [.35, 1, .1], rk: [-.4, 1, .1] })];
const mix = (a, b, k) => a + (b - a) * k;
export function lerpPose(a, b, k, out = {}) { for (const n in BASE) { const x = a[n], y = b[n]; out[n] = Array.isArray(y) ? [mix(x[0], y[0], k), mix(x[1], y[1], k), mix(x[2], y[2], k)] : mix(x, y, k); } return out; }
const EZ = { io: (k) => k * k * (3 - 2 * k), out: (k) => 1 - (1 - k) ** 3, in: (k) => k * k };
export function sampleKeys(ks, t) { if (t <= ks[0].t) return lerpPose(ks[0].p, ks[0].p, 0); for (let i = 1; i < ks.length; i++) if (t < ks[i].t) return lerpPose(ks[i - 1].p, ks[i].p, EZ[ks[i].e]((t - ks[i - 1].t) / (ks[i].t - ks[i - 1].t))); const l = ks[ks.length - 1].p; return lerpPose(l, l, 0); }
const add = (P, n, x, y, z) => { P[n] = [P[n][0] + x, P[n][1] + y, P[n][2] + z]; };
const smooth = (k) => { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); };
/** Holatdan pozani hisoblaydi. f: {st,t,stun,hitAt,vy,y,vr (yuz tomonga tezlik), ph} */
export function poseOf(f, now) {
  const st = f.st, t = f.t, ph = now * 5.2 + (f.seed || 0);
  if (MOVES[st]) return sampleKeys(MOVES[st].k, t);
  if (st === "special") return sampleKeys(SPEC, t);
  if (st === "ko") return sampleKeys(KO, t);
  const P = lerpPose(BASE, BASE, 0), b = Math.sin(ph);
  if (st === "win") { const k = smooth(t / .45), w = Math.sin(now * 4) * .03; Object.assign(P, { drop: mix(.11, .02, k), yaw: mix(-.5, -.1, k), hyaw: mix(.5, .1, k), twist: 0, lean: mix(.16, -.05, k), head: -.12 * k, rh: [mix(-.05, -.2, k), mix(1.4, 2.02, k) + w, mix(.27, .08, k)], rp: [-1, -.1, .2], lh: [mix(.1, .26, k), mix(1.43, 1.02, k), mix(.43, .1, k)], lp: [1, -.2, -.6], lf: [.12, 0, mix(.25, .1, k)], rf: [-.14, 0, mix(-.27, -.1, k)] }); return P; }
  if (st === "block") { const k = smooth(t / .07); Object.assign(P, { drop: mix(.11, .2, k), lean: mix(.16, .3, k), hz: -.04 * k, yaw: mix(-.5, -.3, k), hyaw: mix(.5, .3, k), head: .22 * k, lh: [.1, mix(1.38, 1.42, k), mix(.41, .34, k)], rh: [-.08, mix(1.35, 1.4, k), mix(.25, .3, k)], lp: [.25, -1, .25], rp: [-.3, -1, .25] }); return P; }
  if (st === "hit") {
    const q = t / (f.stun || .3), k = q < .18 ? q / .18 : 1 - smooth((q - .18) / .82), S = f.side || 1;
    if (f.hitAt === "lo") Object.assign(P, { lean: .16 + .62 * k, head: .25 * k, hz: -.16 * k, drop: .11 + .1 * k, lh: [.06, mix(1.43, 1.08, k), mix(.43, .3, k)], rh: [-.06, mix(1.4, 1.05, k), mix(.27, .26, k)], rf: [-.13, 0, -.27 - .1 * k] });
    else if (f.hitAt === "low") Object.assign(P, { lean: .16 + .3 * k, side: .35 * k, drop: .11 + .22 * k, lf: [.1 + .25 * k, .16 * k, .25 - .1 * k], lh: [.1 + .25 * k, 1.43 - .2 * k, .43], rh: [-.05 - .25 * k, 1.4 - .1 * k, .27] });
    else Object.assign(P, { lean: .16 - .52 * k, head: -.04 - .5 * k, hyaw: .5 - .9 * k * S, twist: -.12 + .35 * k * S, hz: -.14 * k, drop: .11 + .04 * k, side: .12 * k * S, lh: [.1 + .18 * k, 1.38 - .2 * k, .41 - .27 * k], rh: [-.05 - .24 * k, 1.35 - .2 * k, .25 - .2 * k], rf: [-.13, 0, -.27 - .14 * k], lt: [.12, -.32 + .5 * k, 1] });
    return P;
  }
  if (st === "jump") { const u = smooth((f.vy + 5.6) / 11.2); // 1 — ko'tarilish, 0 — tushish
    Object.assign(P, { drop: .06, lean: .2, lf: [.12, mix(.1, .34, u) , mix(.26, .2, u)], rf: [-.14, mix(.06, .16, u), mix(-.2, -.3, u)], rt: [-.3, -.95, .4], lt: [.1, -.6, .8], lh: [.14, 1.42, .4], rh: [-.1, 1.4, .26] }); return P; }
  // yurish: tayanch oyoq yerga nisbatan qo'zg'almaydi
  const v = f.vr || 0, w = Math.min(1, Math.abs(v) / .5);
  if (w > .02) {
    const D = .62, half = Math.abs(v) * .4 * D / 2, dir = Math.sign(v);
    for (const [n, o] of [["lf", 0], ["rf", .5]]) { const u = (((f.ph || 0) + o) % 1 + 1) % 1; let z, y = 0; if (u < D) z = half * (1 - 2 * u / D); else { const q = (u - D) / (1 - D); z = half * (2 * smooth(q) - 1); y = Math.sin(q * Math.PI) * .075; } add(P, n, 0, y * w, z * dir * w); }
    const s = Math.sin((f.ph || 0) * Math.PI * 4); P.drop += .015 * s * w; P.lean += .05 * dir * w; P.twist += .05 * Math.sin((f.ph || 0) * Math.PI * 2) * w;
  }
  const i = 1 - w * .6; P.drop += b * .016 * i; P.hz += Math.sin(ph * .5) * .018 * i; P.side += Math.sin(ph * .5 + 1) * .02 * i;
  add(P, "lh", Math.sin(ph * .5) * .012, b * .018, Math.cos(ph) * .015); add(P, "rh", 0, Math.sin(ph + .8) * .014, Math.cos(ph + 1) * .012);
  return P;
}
/** Pozani modelga qo'llaydi. */
export function applyFight(r, P) {
  resetPose(r); const B = r.B, L = r.len, s = r.height / 1.8, W = (p) => toWorld(r, p[0] * s, p[1] * s, p[2] * s), D = (d) => dirWorld(r, d[0], d[1], d[2]);
  const left = D([1, 0, 0]), fwd = D([0, 0, 1]), up = D([0, 1, 0]);
  const hp = toWorld(r, P.hx * s, L.hipsY - P.drop * s, P.hz * s); B.Hips.position.copy(B.Hips.parent.worldToLocal(hp)); B.Hips.updateMatrixWorld(true);
  rotateWorld(B.Hips, qa(up, P.yaw)); if (P.pitch) rotateWorld(B.Hips, qa(left, P.pitch)); if (P.roll) rotateWorld(B.Hips, qa(fwd, P.roll));
  for (const [n, k] of [["Spine", .4], ["Spine1", .3], ["Spine2", .3]]) { if (!B[n]) continue; rotateWorld(B[n], qa(up, P.twist * k)); rotateWorld(B[n], qa(left, P.lean * k)); if (P.side) rotateWorld(B[n], qa(fwd, P.side * k)); }
  for (const [n, f, kn, to] of [["Left", P.lf, P.lk, P.lt], ["Right", P.rf, P.rk, P.rt]]) {
    const t = W(f); t.y += L.footY; ik2(B[n + "UpLeg"], B[n + "Leg"], B[n + "Foot"], t, D(kn), L.thigh, L.shin);
    if (B[n + "ToeBase"]) aim(B[n + "Foot"], B[n + "ToeBase"], D(to).normalize());
  }
  for (const [n, h, po] of [["Left", P.lh, P.lp], ["Right", P.rh, P.rp]]) {
    ik2(B[n + "Arm"], B[n + "ForeArm"], B[n + "Hand"], W(h), D(po), L.uArm, L.fArm);
  }
  if (B.Neck) rotateWorld(B.Neck, qa(up, P.hyaw * .5 - P.twist * .4)); rotateWorld(B.Head, qa(up, P.hyaw * .5 - P.twist * .4)); rotateWorld(B.Head, qa(left, P.head - P.lean * .5));
}
// ---------------------------------------------------------------- kiyim-bosh va qo'lqoplar
const matOf = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .05, ...o });
function put(bone, obj) { const s = new V3(); bone.getWorldScale(s); const h = new THREE.Group(); h.scale.set(1 / s.x, 1 / s.y, 1 / s.z); h.add(obj); bone.add(h); obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } }); return h; }
/** Suyak lokal fazosidagi yo'nalish: dunyo yo'nalishini guruh ichiga o'tkazadi. */
function local(h, wv) { const q = new Q(); h.getWorldQuaternion(q); return wv.clone().applyQuaternion(q.invert()); }
export function dress(r, d = {}) {
  resetPose(r); const B = r.B, s = r.height / 1.8, wp = (b) => b.getWorldPosition(new V3());
  for (const n of ["Left", "Right"]) { // qo'lqop
    B[n + "Hand"].traverse((o) => { if (o !== B[n + "Hand"] && o.isBone && o.parent === B[n + "Hand"]) o.scale.setScalar(.02); });
    const g = new THREE.Group(), h = put(B[n + "Hand"], g); h.updateMatrixWorld(true);
    const dir = local(h, wp(B[n + "Hand"]).sub(wp(B[n + "ForeArm"])).normalize()); g.quaternion.setFromUnitVectors(new V3(0, 0, 1), dir);
    const m = matOf(d.glove ?? 0xb3261e, { roughness: .38 }), w = matOf(d.cuff ?? 0xf1f1f1);
    const f = new THREE.Mesh(new THREE.SphereGeometry(.074 * s, 20, 16), m); f.scale.set(.95, .95, 1.22); f.position.z = .085 * s; g.add(f);
    const th = new THREE.Mesh(new THREE.SphereGeometry(.032 * s, 12, 10), m); th.scale.z = 1.5; th.position.set(0, .06 * s, .07 * s); g.add(th);
    const cu = new THREE.Mesh(new THREE.CylinderGeometry(.05 * s, .044 * s, .085 * s, 20), w); cu.rotation.x = Math.PI / 2; cu.position.z = -.015 * s; g.add(cu);
  }
  const top = B.HeadTop_End ? wp(B.HeadTop_End).y : wp(B.Head).y + .2 * s, hy = wp(B.Head), hh = top - hy.y;
  const up = new V3(0, 1, 0), fw = new V3(0, 0, 1).applyQuaternion(r.root.getWorldQuaternion(new Q()));
  const onHead = (o, y, z = 0) => { const h = put(B.Head, o); h.updateMatrixWorld(true); o.quaternion.copy(h.getWorldQuaternion(new Q()).invert().multiply(r.root.getWorldQuaternion(new Q()))); o.position.copy(local(h, up.clone().multiplyScalar(y).addScaledVector(fw, z))); };
  const R0 = (d.hr || .098) * s;
  if (d.band != null) { const g = new THREE.Group(), m = matOf(d.band, { side: THREE.DoubleSide }); const t = new THREE.Mesh(new THREE.CylinderGeometry(R0 * 1.06, R0 * 1.08, .034 * s, 32, 1, true), m); t.scale.z = 1.14; g.add(t); for (const x of [-1, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.03 * s, .2 * s), m); q.position.set(x * .018 * s, -.09 * s, -R0 * 1.22); q.rotation.set(.18, 0, x * .16); g.add(q); } onHead(g, hh * .62, d.hz ?? .012); }
  if (d.doppi != null) { const g = new THREE.Group(), m = matOf(d.doppi), w = matOf(0xf4f4f4); const c = new THREE.Mesh(new THREE.CylinderGeometry(R0 * .92, R0 * 1.04, .07 * s, 4, 1), m); c.rotation.y = Math.PI / 4; const c2 = new THREE.Mesh(new THREE.CylinderGeometry(R0 * .94, R0 * 1.0, .072 * s, 28), m); g.add(c2); for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.TorusGeometry(.02 * s, .005 * s, 6, 16), w); const a = i * Math.PI / 2; p.position.set(Math.sin(a) * R0 * .985, 0, Math.cos(a) * R0 * .985); p.rotation.y = a; p.scale.y = 1.4; g.add(p); } onHead(g, hh * .88, d.hz ?? .01); }
  if (d.mask != null) { const g = new THREE.Mesh(new THREE.CylinderGeometry(R0 * 1.03, R0 * .86, .085 * s, 28, 1, true, -1.7, 3.4), matOf(d.mask, { side: THREE.DoubleSide })); g.scale.z = 1.12; onHead(g, hh * .24, d.hz ?? .014); }
  if (d.belt != null) { const g = new THREE.Group(), m = matOf(d.belt, { side: THREE.DoubleSide }), br = (d.br || .165) * s; const t = new THREE.Mesh(new THREE.CylinderGeometry(br, br * 1.02, .05 * s, 32, 1, true), m); t.scale.z = .84; g.add(t); for (const x of [-1, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.042 * s, .24 * s), m); q.position.set(x * .03 * s, -.12 * s, br * .9); q.rotation.set(-.12, 0, x * .16); g.add(q); } const h = put(B.Hips, g); h.updateMatrixWorld(true); g.quaternion.copy(h.getWorldQuaternion(new Q()).invert().multiply(r.root.getWorldQuaternion(new Q()))); g.position.copy(local(h, up.clone().multiplyScalar(.06 * s))); }
  if (d.pads != null) for (const n of ["Left", "Right"]) { const g = new THREE.Mesh(new THREE.SphereGeometry(.09 * s, 20, 12, 0, 6.3, 0, 1.6), matOf(d.pads, { metalness: .6, roughness: .35 })); const h = put(B[n + "Arm"], g); h.updateMatrixWorld(true); g.quaternion.copy(h.getWorldQuaternion(new Q()).invert().multiply(r.root.getWorldQuaternion(new Q()))); g.position.copy(local(h, up.clone().multiplyScalar(.005))); }
}
