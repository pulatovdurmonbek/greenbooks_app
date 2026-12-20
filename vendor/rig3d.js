// GreenBooks · 3D odam modeli: yuklash, suyaklarni topish va IK (qo'l-oyoqni nishonga yo'naltirish).
import * as THREE from "three";
import { GLTFLoader } from "./three/GLTFLoader.js";
import { MeshoptDecoder } from "./three/meshopt_decoder.module.js";
import * as SkeletonUtils from "./three/SkeletonUtils.js";

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const CACHE = {};
export function loadModel(url) { return (CACHE[url] ||= new Promise((res, rej) => loader.load(url, res, undefined, rej))); }

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();
const NAMES = ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftShoulder", "LeftArm", "LeftForeArm", "LeftHand", "RightShoulder", "RightArm", "RightForeArm", "RightHand", "LeftUpLeg", "LeftLeg", "LeftFoot", "LeftToeBase", "RightUpLeg", "RightLeg", "RightFoot", "RightToeBase", "HeadTop_End"];

/** Modeldan mustaqil nusxa: { root, B (suyaklar), rest, len, height } */
export async function makeRig(url, { height = 1.8, tint = null } = {}) {
  const gltf = await loadModel(url);
  const obj = SkeletonUtils.clone(gltf.scene);
  const root = new THREE.Group(); root.add(obj);
  const B = {};
  obj.traverse((o) => {
    if (o.isBone) { const n = o.name.replace(/^mixamorig:?/, ""); if (NAMES.includes(n) && !B[n]) B[n] = o; }
    if (o.isMesh) {
      o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
      if (tint && o.material) { o.material = o.material.clone(); const m = o.material; if (m.color) m.color.multiply(new THREE.Color(tint)); }
    }
  });
  // o'lcham: oyoqdan bosh tepasigacha
  root.updateMatrixWorld(true);
  const top = (B.HeadTop_End || B.Head).getWorldPosition(new THREE.Vector3()).y, bot = Math.min(B.LeftToeBase.getWorldPosition(_v).y, B.RightFoot.getWorldPosition(_v2).y);
  const k = height / ((top - bot) * 1.02); obj.scale.multiplyScalar(k); root.updateMatrixWorld(true);
  const bot2 = Math.min(B.LeftFoot.getWorldPosition(_v).y, B.RightFoot.getWorldPosition(_v2).y) - .07 * height / 1.8; obj.position.y -= bot2;
  root.updateMatrixWorld(true);
  const rest = new Map(); obj.traverse((o) => { if (o.isBone) rest.set(o, { q: o.quaternion.clone(), p: o.position.clone() }); });
  const wp = (b) => b.getWorldPosition(new THREE.Vector3());
  const len = {
    uArm: wp(B.LeftArm).distanceTo(wp(B.LeftForeArm)), fArm: wp(B.LeftForeArm).distanceTo(wp(B.LeftHand)),
    thigh: wp(B.LeftUpLeg).distanceTo(wp(B.LeftLeg)), shin: wp(B.LeftLeg).distanceTo(wp(B.LeftFoot)),
    hipsY: wp(B.Hips).y, footY: wp(B.LeftFoot).y,
  };
  return { root, obj, B, rest, len, height };
}

export function resetPose(r) { for (const [b, s] of r.rest) { b.quaternion.copy(s.q); b.position.copy(s.p); } r.root.updateMatrixWorld(true); }

/** Suyakni dunyo koordinatasida aylantirish (q * hozirgi). */
export function rotateWorld(bone, q) {
  bone.getWorldQuaternion(_q2); _q2.premultiply(q);
  bone.parent.getWorldQuaternion(_q3); _q3.invert(); bone.quaternion.copy(_q3.multiply(_q2)); bone.updateMatrixWorld(true);
}
/** Suyakni bolasi (child) dir yo'nalishga qarab turadigan qilib burish. */
export function aim(bone, child, dir) {
  const a = bone.getWorldPosition(new THREE.Vector3()), c = child.getWorldPosition(new THREE.Vector3());
  const cur = c.sub(a).normalize(); _q.setFromUnitVectors(cur, _v.copy(dir).normalize()); rotateWorld(bone, _q);
}
/** Ikki bo'g'inli IK: upper→mid→end uchini target ga, bukilish pole tomonga. */
export function ik2(upper, mid, end, target, pole, l1, l2) {
  const a = upper.getWorldPosition(new THREE.Vector3());
  const d = target.clone().sub(a); let dist = d.length(); dist = Math.min(dist, (l1 + l2) * .999); dist = Math.max(dist, Math.abs(l1 - l2) + .01);
  const dn = d.normalize();
  const cosA = (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const side = pole.clone().sub(dn.clone().multiplyScalar(pole.dot(dn))); if (side.lengthSq() < 1e-6) side.set(0, -1, 0); side.normalize();
  const elbow = a.clone().add(dn.clone().multiplyScalar(cosA * l1)).add(side.multiplyScalar(sinA * l1));
  aim(upper, mid, elbow.clone().sub(a));
  const m = mid.getWorldPosition(new THREE.Vector3()), tgt = a.clone().add(dn.multiplyScalar(dist));
  aim(mid, end, tgt.sub(m));
}
/** Model fazosidagi (x=chap, y=yuqori, z=old) nuqtani dunyoga. */
export const toWorld = (r, x, y, z) => r.obj.parent.localToWorld(new THREE.Vector3(x, y, z));
export const dirWorld = (r, x, y, z) => new THREE.Vector3(x, y, z).applyQuaternion(r.root.getWorldQuaternion(new THREE.Quaternion())).normalize();
export { THREE };

const UP = new THREE.Vector3(0, 1, 0);
const qa = (axis, ang) => new THREE.Quaternion().setFromAxisAngle(axis, ang);
/** Poza: hamma qiymatlar model fazosida (metr). P = {drop, hx, hz, twist, lean, side, lh, rh, lf, rf, head, lpole, rpole} */
export function applyPose(r, P) {
  resetPose(r);
  const B = r.B, L = r.len;
  const hp = toWorld(r, P.hx || 0, L.hipsY - (P.drop || 0), P.hz || 0);
  B.Hips.position.copy(B.Hips.parent.worldToLocal(hp)); B.Hips.updateMatrixWorld(true);
  if (P.hipTwist) rotateWorld(B.Hips, qa(UP, P.hipTwist));
  const left = dirWorld(r, 1, 0, 0), fwd = dirWorld(r, 0, 0, 1);
  if (P.twist) { rotateWorld(B.Spine, qa(UP, P.twist * .4)); rotateWorld(B.Spine1, qa(UP, P.twist * .3)); rotateWorld(B.Spine2, qa(UP, P.twist * .3)); }
  if (P.lean) { rotateWorld(B.Spine, qa(left, P.lean * .5)); rotateWorld(B.Spine1, qa(left, P.lean * .5)); }
  if (P.side) rotateWorld(B.Spine, qa(fwd, P.side));
  const knee = dirWorld(r, 0, .2, 1);
  for (const [s, f] of [["Left", P.lf], ["Right", P.rf]]) {
    if (!f) continue;
    ik2(B[s + "UpLeg"], B[s + "Leg"], B[s + "Foot"], toWorld(r, f[0], f[1], f[2]), f[3] ? dirWorld(r, ...f[3]) : knee, L.thigh, L.shin);
    if (B[s + "ToeBase"]) aim(B[s + "Foot"], B[s + "ToeBase"], f[4] ? dirWorld(r, ...f[4]) : dirWorld(r, s === "Left" ? .15 : -.15, -.35, 1));
  }
  for (const [s, h, pole] of [["Left", P.lh, P.lpole || [.7, -1, -.4]], ["Right", P.rh, P.rpole || [-.7, -1, -.4]]]) {
    if (!h) continue;
    ik2(B[s + "Arm"], B[s + "ForeArm"], B[s + "Hand"], toWorld(r, h[0], h[1], h[2]), dirWorld(r, ...pole), L.uArm, L.fArm);
    const fd = B[s + "ForeArm"].getWorldPosition(new THREE.Vector3()), hd = B[s + "Hand"].getWorldPosition(new THREE.Vector3());
    fist(r, s);
  }
  if (P.head) rotateWorld(B.Head, qa(left, P.head));
  if (P.headTurn) rotateWorld(B.Neck, qa(UP, P.headTurn));
}
/** Barmoqlarni musht qilish (har suyakni o'z bukilish o'qi atrofida). */
function fist(r, s) {
  if (!r.fingers) {
    r.fingers = {};
    r.obj.traverse((o) => { if (!o.isBone) return; const n = o.name.replace(/^mixamorig:?/, ""); const m = n.match(/^(Left|Right)Hand(Index|Middle|Ring|Pinky|Thumb)([123])$/); if (m) (r.fingers[m[1]] ||= []).push({ b: o, k: m[2], i: +m[3] }); });
  }
  const hand = r.B[s + "Hand"], hw = hand.getWorldQuaternion(new THREE.Quaternion());
  for (const f of r.fingers[s] || []) {
    const child = f.b.children[0]; if (!child) continue;
    // bukilish o'qi: barmoq yo'nalishi × kaftning "pastga" normali
    const a = f.b.getWorldPosition(new THREE.Vector3()), c = child.getWorldPosition(new THREE.Vector3()), dir = c.sub(a).normalize();
    const palmN = new THREE.Vector3(0, 0, 1).applyQuaternion(hw); // Mixamo: kaft normali qo'lning lokal z
    const axis = new THREE.Vector3().crossVectors(dir, palmN).normalize(); if (axis.lengthSq() < .5) continue;
    rotateWorld(f.b, qa(axis, (f.k === "Thumb" ? .5 : 1.25) * (s === "Left" ? 1 : -1) * r.fistSign));
  }
}

// ---------------------------------------------------------------- mocap (CMU) — dunyo-delta retarget
/** Mocap ma'lumotini modelga tayyorlash: har suyakning tinch holatdagi (root fazosidagi) burchagi. */
export function prepMocap(r, data) {
  resetPose(r);
  const rq = r.root.getWorldQuaternion(new THREE.Quaternion()).invert();
  r.mb = data.bones.map((n) => r.B[n] || null);
  r.mrest = r.mb.map((b) => b ? rq.clone().multiply(b.getWorldQuaternion(new THREE.Quaternion())) : null);
  r.hipsRest = r.B.Hips.getWorldPosition(new THREE.Vector3()); r.root.worldToLocal(r.hipsRest);
}
const _a = new THREE.Quaternion(), _b = new THREE.Quaternion();
/** Klipdan t vaqtdagi deltalar (Float32Array, har suyak 4 son) va son balandligi. */
export function sampleClip(c, t, loop, out) {
  const nb = c.q[0].length / 4; out ||= { d: new Float32Array(nb * 4), y: 0 };
  let f = t * c.fps; if (loop) f = ((f % (c.n - 1)) + (c.n - 1)) % (c.n - 1); else f = Math.max(0, Math.min(c.n - 1.001, f));
  const i = Math.floor(f), k = f - i, A = c.q[i], Bq = c.q[Math.min(c.n - 1, i + 1)];
  for (let j = 0; j < nb; j++) { _a.fromArray(A, j * 4); _b.fromArray(Bq, j * 4); if (_a.dot(_b) < 0) _b.set(-_b.x, -_b.y, -_b.z, -_b.w); _a.slerp(_b, k); _a.toArray(out.d, j * 4); }
  out.y = c.p[i][1] + (c.p[Math.min(c.n - 1, i + 1)][1] - c.p[i][1]) * k;
  return out;
}
/** Ikki namunani aralashtirish: a ← a*(1-w) + b*w */
export function blendSample(a, b, w) {
  for (let j = 0; j < a.d.length; j += 4) { _a.fromArray(a.d, j); _b.fromArray(b.d, j); if (_a.dot(_b) < 0) _b.set(-_b.x, -_b.y, -_b.z, -_b.w); _a.slerp(_b, w); _a.toArray(a.d, j); }
  a.y += (b.y - a.y) * w; return a;
}
/** Namunani modelga qo'llash (resetPose shart emas: hamma xaritalangan suyak qayta yoziladi). */
export function applySample(r, s, yScale = 1) {
  resetPose(r);
  const rq = r.root.getWorldQuaternion(new THREE.Quaternion());
  const hp = r.hipsRest.clone(); hp.y += s.y * yScale; r.root.localToWorld(hp); r.B.Hips.position.copy(r.B.Hips.parent.worldToLocal(hp));
  for (let j = 0; j < r.mb.length; j++) {
    const b = r.mb[j]; if (!b) continue;
    _a.fromArray(s.d, j * 4); const w = rq.clone().multiply(_a).multiply(r.mrest[j]);
    b.parent.getWorldQuaternion(_q3); b.quaternion.copy(_q3.invert().multiply(w)); b.updateMatrixWorld(true);
  }
}
