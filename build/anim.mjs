// flyttar inspelade rörelser från Rocketbox-skelettet till våra modeller
import fs from 'fs'; import * as T from 'three'; import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
globalThis.window = globalThis; globalThis.document = { createElementNS: () => ({ addEventListener() { }, removeEventListener() { }, set src(v) { } }) };
const L = new FBXLoader(), load = f => { const b = fs.readFileSync(f); return L.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), ''); }, nm = s => s.replace(/[ _]+/g, '_');
const MAP = { pelvis: 'Pelvis', spine_01: 'Spine', spine_02: 'Spine1', spine_03: 'Spine2', neck_01: 'Neck', head: 'Head' };
for (const [a, b] of [['l', 'L'], ['r', 'R']]) { Object.assign(MAP, { ['clavicle_' + a]: b + '_Clavicle', ['upperarm_' + a]: b + '_UpperArm', ['lowerarm_' + a]: b + '_Forearm', ['hand_' + a]: b + '_Hand', ['thigh_' + a]: b + '_Thigh', ['calf_' + a]: b + '_Calf', ['foot_' + a]: b + '_Foot', ['ball_' + a]: b + '_Toe0' }); ['thumb', 'index', 'middle', 'ring', 'pinky'].forEach((f, i) => ['', '1', '2'].forEach((k, j) => MAP[`${f}_0${j + 1}_${a}`] = `${b}_Finger${i}${k}`)); }
const bodies = {};
for (const g of 'fm') { const b = fs.readFileSync(`public/assets/${g}.bin`), n = b.readUInt32LE(0); bodies[g] = JSON.parse(b.subarray(4, 4 + n)); }
const src = {}; for (const [g, f] of [['f', 'fa'], ['m', 'ma']]) {
  const o = load(`/home/claude/dl/${f}.fbx`); o.updateMatrixWorld(true); let sk; o.traverse(x => { if (x.isSkinnedMesh && (!sk || x.skeleton.bones.length > sk.skeleton.bones.length)) sk = x; }); const R = {}, P = {};
  o.traverse(x => { if (x.isBone || /Bip01/.test(x.name)) { const k = nm(x.name).replace('Bip01_', ''); R[k] = x.getWorldQuaternion(new T.Quaternion()); P[k] = x.getWorldPosition(new T.Vector3()); } }); src[g] = { R, P };
  if (g === 'f') console.log(Object.keys(R).length, 'huvud', P.Head?.toArray().map(x => x.toFixed(1)), 'höger hand', P.R_Hand?.toArray().map(x => x.toFixed(1)), 'vänster tå', P.L_Toe0?.toArray().map(x => x.toFixed(1)), 'fot', P.L_Foot?.toArray().map(x => x.toFixed(1)));
}
const V = a => new T.Vector3(...a), out = {};
const child = { pelvis: null, spine_01: 'spine_02', spine_02: 'spine_03', spine_03: 'neck_01', neck_01: 'head', head: null }; for (const s of 'lr') { Object.assign(child, { ['clavicle_' + s]: 'upperarm_' + s, ['upperarm_' + s]: 'lowerarm_' + s, ['lowerarm_' + s]: 'hand_' + s, ['hand_' + s]: 'middle_01_' + s, ['thigh_' + s]: 'calf_' + s, ['calf_' + s]: 'foot_' + s, ['foot_' + s]: 'ball_' + s, ['ball_' + s]: null }); for (const f of ['thumb', 'index', 'middle', 'ring', 'pinky']) { child[`${f}_01_${s}`] = `${f}_02_${s}`; child[`${f}_02_${s}`] = `${f}_03_${s}`; child[`${f}_03_${s}`] = null; } }
function align(g) { // vila mot vila: vrid vår vilopose så att benen pekar som i källan
  const B = bodies[g], S = src[g], A = {}, idx = Object.fromEntries(B.bones.map((b, i) => [b, i]));
  for (const b of B.bones) { const c = child[b]; if (!MAP[b] || !c || /pelvis|spine|foot/.test(b)) { A[b] = new T.Quaternion(); continue; } const d0 = V(B.head[idx[c]]).sub(V(B.head[idx[b]])).normalize(), d1 = S.P[MAP[c]].clone().sub(S.P[MAP[b]]).normalize(); A[b] = new T.Quaternion().setFromUnitVectors(d0, d1); }
  for (const b of B.bones) if (/_03_/.test(b)) A[b] = A[b.replace('_03_', '_02_')].clone(); for (const s of 'lr') { A['hand_' + s] = A['lowerarm_' + s].clone().slerp(A['hand_' + s], 1); A['ball_' + s] = A['foot_' + s].clone(); } return A;
}
const AL = { f: align('f'), m: align('m') };
const LIST = { walk: ['f_walk_extremefemale', 'f'], walk2: ['f_walk_self-assured', 'f'], walkm: ['m_walk_cool_01', 'm'], idle: ['f_idle_neutral_01', 'f', 9], idlem: ['m_idle_neutral_01', 'm', 9], hair: ['f_idle_touch_hair_01', 'f'], wave: ['f_wave_01', 'f'], wavem: ['m_wave_01', 'm'], cheer: ['f_cheer_01', 'f'], clap: ['f_claphands_01', 'f', 6], cool: ['f_dancing_cool', 'f', 9], dance: ['f_dancing_affective', 'f', 9], laugh: ['f_gestic_laugh_low', 'f'] };
for (const k in LIST) {
  const FPS = k.startsWith('walk') ? 30 : 15; const [f, g, max] = LIST[k], o = load(`/home/claude/dl/an/${f}.fbx`), mx = new T.AnimationMixer(o), clip = o.animations[0]; mx.clipAction(clip).play(); const dur = Math.min(clip.duration, max ?? 99), n = Math.max(2, Math.round(dur * FPS)), nodes = {}; o.traverse(x => { if (/Bip01/.test(x.name)) nodes[nm(x.name).replace('Bip01_', '')] = x; });
  const B = bodies[g], S = src[g], A = AL[g], q = new T.Quaternion(), bones = B.bones.filter(b => MAP[b] && nodes[MAP[b]] && S.R[MAP[b]]), tr = Object.fromEntries(bones.map(b => [b, []])), pos = [];
  let p0; for (let i = 0; i < n; i++) {
    mx.setTime(Math.min(i / FPS, clip.duration - 1e-3)); o.updateMatrixWorld(true); const W = {}; for (const b of bones) W[b] = nodes[MAP[b]].getWorldQuaternion(new T.Quaternion()).multiply(S.R[MAP[b]].clone().invert()).multiply(A[b]);
    for (const b of bones) { let p = B.par[B.bones.indexOf(b)]; while (p >= 0 && !W[B.bones[p]]) p = B.par[p]; const l = p >= 0 ? W[B.bones[p]].clone().invert().multiply(W[b]) : W[b]; tr[b].push(...l.toArray().map(x => +x.toFixed(4))); }
    const p = nodes.Pelvis.getWorldPosition(new T.Vector3()); p0 ??= p.clone(); pos.push(...[(p.x - p0.x * 0) / S.P.Pelvis.y, p.y / S.P.Pelvis.y, p.z / S.P.Pelvis.y].map(x => +x.toFixed(4)));
  }
  for (const b in tr) { const a = tr[b]; if (a.every((x, i) => Math.abs(x - a[i % 4]) < .004)) tr[b] = a.slice(0, 4); } out[k] = { n, fps: FPS, t: tr, p: pos }; console.log(k, n, 'höft', pos.slice(0, 3), 'slut', pos.slice(-3), bones.length);
}
{ // catwalken: modellsteg från den ena, avslappnade armar från den andra
  const a = out.walk, b = out.walk2, na = a.n - 1, nb = b.n - 1, g = (t, i) => t.length === 4 ? t[2] : t[i * 4], sw = (c, i, n) => { const k = c.t.thigh_l; return k[(i % n) * 4]; }; let best = 0, bs = -1e9; for (let o = 0; o < nb; o++) { let s = 0; for (let i = 0; i < na; i++) s += sw(a, i, na) * sw(b, Math.round(i / na * nb + o), nb); if (s > bs) { bs = s; best = o; } } console.log('fas', best);
  const w = { n: a.n, fps: a.fps, t: { ...a.t }, p: a.p }; for (const k in b.t) if (/clavicle|arm|hand|thumb|index|middle|ring|pinky/.test(k)) { const v = b.t[k]; if (v.length === 4) { w.t[k] = v; continue; } const o = []; for (let i = 0; i <= na; i++) { const x = (i / na * nb + best) % nb, j = Math.floor(x), f = x - j, q = new T.Quaternion(...v.slice(j * 4, j * 4 + 4)).slerp(new T.Quaternion(...v.slice(((j + 1) % nb) * 4, ((j + 1) % nb) * 4 + 4)), f); o.push(...q.toArray().map(z => +z.toFixed(4))); } w.t[k] = o; } out.walkbag = a; out.walk = w; delete out.walk2; }
fs.writeFileSync('public/assets/ror.json', JSON.stringify(out)); console.log(fs.statSync('public/assets/ror.json').size);
