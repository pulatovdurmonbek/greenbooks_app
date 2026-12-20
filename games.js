// GreenBooks O'yinlar: o'yin qoidalari (server). Node va Deno uchun umumiy.
// Har bir o'yin: init() -> {state, secret}; view(m, role); move(m, role, mv) -> {winner?: role, draw?: bool}; bot(m) -> mv
// role: "host" | "guest". m = {state, secret}. Navbat: state.turn.

export const DIGRAPHS = ["O‘", "G‘", "SH", "CH", "NG"];
export function normWord(w) {
  return String(w || "").toUpperCase().trim().replace(/[ʻʼ`'’‘]/g, "‘").replace(/[^A-Z‘]/g, "");
}
export function tokens(word) {
  const w = normWord(word), out = [];
  for (let i = 0; i < w.length;) {
    const two = w.slice(i, i + 2);
    if (two === "NG" && w[i + 2] === "‘") { out.push("N"); i += 1; }
    else if (DIGRAPHS.includes(two)) { out.push(two); i += 2; }
    else if (w[i] === "‘") i++;
    else { out.push(w[i]); i++; }
  }
  return out;
}
export const other = (r) => (r === "host" ? "guest" : "host");
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
export function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; }
const bad = (m) => { throw new Error(m); };

// ------------------------------------------------------------------ X-O
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const tttWin = (b) => { for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; return b.every(Boolean) ? "draw" : null; };
function minimax(b, me, turn) {
  const w = tttWin(b);
  if (w === me) return 10; if (w === "draw") return 0; if (w) return -10;
  const sc = [];
  for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = turn; sc.push(minimax(b, me, turn === "X" ? "O" : "X")); b[i] = ""; }
  return turn === me ? Math.max(...sc) : Math.min(...sc);
}
const ttt = {
  init: () => ({ state: { b: Array(9).fill(""), turn: "host" }, secret: {} }),
  view: (m) => ({ b: m.state.b, turn: m.state.turn, last: m.state.last ?? null }),
  move(m, role, mv) {
    const s = m.state, i = Number(mv?.i);
    if (s.turn !== role) bad("not_your_turn");
    if (!(i >= 0 && i < 9) || s.b[i]) bad("bad_move");
    s.b[i] = role === "host" ? "X" : "O"; s.last = i;
    const w = tttWin(s.b);
    if (w === "draw") return { draw: true };
    if (w) return { winner: role };
    s.turn = other(role); return {};
  },
  bot(m) {
    const b = m.state.b.slice(), me = "O";
    // biroz "odamga o'xshab": 15% tasodifiy yurish
    const free = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    const lvl = m.state.lvl || 2;
    if (Math.random() < [0, .55, .15, 0][lvl]) return { i: pick(free) };
    let best = -99, mv = free[0];
    for (const i of shuffle(free)) { b[i] = me; const v = minimax(b, me, "X"); b[i] = ""; if (v > best) { best = v; mv = i; } }
    return { i: mv };
  },
};

// ------------------------------------------------------------------ Dengiz jangi (10x10, 4-3-3-2-2-2-1-1-1-1)
const FLEET = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
function makeFleet() {
  for (let attempt = 0; attempt < 200; attempt++) {
    const occ = new Set(), ships = [];
    let ok = true;
    for (const L of FLEET) {
      let placed = false;
      for (let t = 0; t < 300 && !placed; t++) {
        const v = Math.random() < 0.5, r = rnd(v ? 11 - L : 10), c = rnd(v ? 10 : 11 - L);
        const cells = Array.from({ length: L }, (_, k) => [r + (v ? k : 0), c + (v ? 0 : k)]);
        if (cells.some(([y, x]) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (occ.has((y + dy) + "," + (x + dx))) return true; return false; })) continue;
        cells.forEach(([y, x]) => occ.add(y + "," + x)); ships.push(cells); placed = true;
      }
      if (!placed) { ok = false; break; }
    }
    if (ok) return ships;
  }
  throw new Error("fleet");
}
const sea = {
  init: () => ({ state: { shots: { host: [], guest: [] }, hits: { host: 0, guest: 0 }, turn: "host" }, secret: { host: makeFleet(), guest: makeFleet() } }),
  view(m, role) {
    const s = m.state;
    return { turn: s.turn, mine: m.secret[role], atMe: s.shots[other(role)], my: s.shots[role], hits: s.hits, total: 20, last: s.last ?? null };
  },
  move(m, role, mv) {
    const s = m.state, r = Number(mv?.r), c = Number(mv?.c);
    if (s.turn !== role) bad("not_your_turn");
    if (!(r >= 0 && r < 10 && c >= 0 && c < 10)) bad("bad_move");
    if (s.shots[role].some((x) => x.r === r && x.c === c)) bad("already");
    const ships = m.secret[other(role)];
    const ship = ships.find((sh) => sh.some(([y, x]) => y === r && x === c));
    const shot = { r, c, h: ship ? 1 : 0 };
    s.shots[role].push(shot); s.last = { role, r, c };
    if (ship) {
      s.hits[role]++;
      const all = ship.every(([y, x]) => s.shots[role].some((q) => q.r === y && q.c === x));
      if (all) {
        shot.sunk = ship;
        // cho'kkan kema atrofi — avtomatik "bo'sh" belgilanadi
        for (const [y, x] of ship) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy < 0 || yy > 9 || xx < 0 || xx > 9) continue;
          if (!s.shots[role].some((q) => q.r === yy && q.c === xx)) s.shots[role].push({ r: yy, c: xx, h: 0, auto: 1 });
        }
      }
      if (s.hits[role] >= 20) return { winner: role };
      return {}; // tekkan — yana o'q uzadi
    }
    s.turn = other(role); return {};
  },
  bot(m) {
    const role = m.state.turn, shots = m.state.shots[role];
    const known = new Map(shots.map((q) => [q.r + "," + q.c, q]));
    const sunkCells = new Set(shots.filter((q) => q.sunk).flatMap((q) => q.sunk.map(([y, x]) => y + "," + x)));
    const open = shots.filter((q) => q.h && !sunkCells.has(q.r + "," + q.c));
    const freeAt = (r, c) => r >= 0 && r < 10 && c >= 0 && c < 10 && !known.has(r + "," + c);
    const lvl = m.state.lvl || 2;
    if (open.length && !(lvl === 1 && Math.random() < .5)) {
      let cand = [];
      if (open.length > 1) {
        const v = open.every((q) => q.c === open[0].c);
        const ys = open.map((q) => v ? q.r : q.c), lo = Math.min(...ys), hi = Math.max(...ys);
        cand = v ? [[lo - 1, open[0].c], [hi + 1, open[0].c]] : [[open[0].r, lo - 1], [open[0].r, hi + 1]];
      } else cand = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dy, dx]) => [open[0].r + dy, open[0].c + dx]);
      cand = cand.filter(([r, c]) => freeAt(r, c));
      if (cand.length) { const [r, c] = pick(cand); return { r, c }; }
    }
    const free = [];
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) if (freeAt(r, c) && (lvl === 1 || (r + c) % 2 === 0)) free.push([r, c]);
    if (!free.length) for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) if (freeAt(r, c)) free.push([r, c]);
    const [r, c] = pick(free); return { r, c };
  },
};

// ------------------------------------------------------------------ Shashka (rus qoidalari)
// host — oqlar (w, pastda, yuqoriga yuradi), guest — qoralar (b). Katta harf — damka.
const DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const inB = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
const colorOf = (p) => (p ? p.toLowerCase() : "");
function chkInit() {
  const b = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => ((r + c) % 2 === 1 ? (r < 3 ? "b" : r > 4 ? "w" : "") : "")));
  return b;
}
function chkCaptures(b, r, c, piece, taken, path, out) {
  const me = colorOf(piece), king = piece === piece.toUpperCase();
  let any = false;
  for (const [dr, dc] of DIRS) {
    if (!king) {
      const mr = r + dr, mc = c + dc, lr = r + 2 * dr, lc = c + 2 * dc;
      if (!inB(lr, lc)) continue;
      const mid = b[mr][mc];
      if (!mid || colorOf(mid) === me || taken.some(([y, x]) => y === mr && x === mc) || b[lr][lc]) continue;
      const promote = (me === "w" && lr === 0) || (me === "b" && lr === 7);
      const np = promote ? piece.toUpperCase() : piece;
      any = true;
      const sub = [];
      chkCaptures(b, lr, lc, np, [...taken, [mr, mc]], [...path, [lr, lc]], sub);
      out.push(...sub);
    } else {
      let y = r + dr, x = c + dc;
      while (inB(y, x) && !b[y][x]) { y += dr; x += dc; }
      if (!inB(y, x)) continue;
      const enemy = b[y][x];
      if (colorOf(enemy) === me || taken.some(([a, d]) => a === y && d === x)) continue;
      const lands = [];
      let ly = y + dr, lx = x + dc;
      while (inB(ly, lx) && !b[ly][lx]) { lands.push([ly, lx]); ly += dr; lx += dc; }
      if (!lands.length) continue;
      any = true;
      const cont = [], ends = [];
      for (const [a, d] of lands) {
        const sub = [];
        chkCaptures(b, a, d, piece, [...taken, [y, x]], [...path, [a, d]], sub);
        if (sub.length && sub[0].caps.length > taken.length + 1) cont.push(...sub); else ends.push({ path: [...path, [a, d]], caps: [...taken, [y, x]] });
      }
      out.push(...(cont.length ? cont : ends)); // davom etish mumkin bo'lsa — majburiy
    }
  }
  if (!any && taken.length) out.push({ path, caps: taken });
}
function chkLegal(b, me) {
  const caps = [], simple = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = b[r][c];
    if (colorOf(p) !== me) continue;
    // urish paytida yurayotgan dona o'z joyini bo'shatadi
    b[r][c] = "";
    const out = [];
    chkCaptures(b, r, c, p, [], [[r, c]], out);
    b[r][c] = p;
    caps.push(...out);
    if (p === p.toUpperCase()) {
      for (const [dr, dc] of DIRS) { let y = r + dr, x = c + dc; while (inB(y, x) && !b[y][x]) { simple.push({ path: [[r, c], [y, x]], caps: [] }); y += dr; x += dc; } }
    } else {
      const fwd = me === "w" ? -1 : 1;
      for (const dc of [-1, 1]) { const y = r + fwd, x = c + dc; if (inB(y, x) && !b[y][x]) simple.push({ path: [[r, c], [y, x]], caps: [] }); }
    }
  }
  return caps.length ? caps : simple;
}
function chkApply(b, mv) {
  const [r0, c0] = mv.path[0], [r1, c1] = mv.path[mv.path.length - 1];
  let p = b[r0][c0]; b[r0][c0] = "";
  for (const [y, x] of mv.caps) b[y][x] = "";
  const me = colorOf(p);
  if (mv.path.some(([y]) => (me === "w" && y === 0) || (me === "b" && y === 7))) p = p.toUpperCase();
  b[r1][c1] = p;
}
const roleColor = (role) => (role === "host" ? "w" : "b");
const checkers = {
  init: () => ({ state: { b: chkInit(), turn: "host", quiet: 0 }, secret: {} }),
  view(m, role) { const s = m.state; return { b: s.b, turn: s.turn, last: s.last ?? null, legal: s.turn === role ? chkLegal(s.b, roleColor(role)) : [] }; },
  move(m, role, mv) {
    const s = m.state;
    if (s.turn !== role) bad("not_your_turn");
    const legal = chkLegal(s.b, roleColor(role));
    const want = JSON.stringify(mv?.path);
    const found = legal.find((x) => JSON.stringify(x.path) === want);
    if (!found) bad("bad_move");
    chkApply(s.b, found);
    s.last = found.path;
    s.quiet = found.caps.length ? 0 : s.quiet + 1;
    const opp = other(role);
    if (!chkLegal(s.b, roleColor(opp)).length) return { winner: role };
    if (s.quiet >= 60) return { draw: true };
    s.turn = opp; return {};
  },
  bot(m) {
    const s = m.state, me = roleColor(s.turn), legal = chkLegal(s.b, me);
    const scoreMv = (mv) => {
      const b = s.b.map((r) => r.slice()); chkApply(b, mv);
      let v = mv.caps.length * 10;
      const [y, x] = mv.path[mv.path.length - 1];
      if (b[y][x] === b[y][x].toUpperCase() && s.b[mv.path[0][0]][mv.path[0][1]] !== b[y][x]) v += 8; // damka bo'ldi
      // raqib keyingi yurishda ura oladimi
      const opp = chkLegal(b, me === "w" ? "b" : "w");
      if (opp.length && opp[0].caps.length) v -= 6 * Math.max(...opp.map((o) => o.caps.length));
      return v + Math.random() * 2;
    };
    const lvl = s.lvl || 2;
    if (lvl === 1 && Math.random() < .5) return { path: pick(legal).path };
    if (lvl === 3) {
      // minimaks (alfa-beta), 5 yurish chuqurlikda: dona = 3, damka = 8, oldinga siljish bonusi
      const opp = me === "w" ? "b" : "w";
      const ev = (b) => { let v = 0; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const p = b[y][x]; if (!p) continue; const mine = p.toLowerCase() === me, k = p === p.toUpperCase(); const adv = p.toLowerCase() === "w" ? 7 - y : y; v += (mine ? 1 : -1) * (k ? 8 : 3 + adv * .08); } return v; };
      const ab = (b, col, d, a, bb) => {
        const L = chkLegal(b, col); if (!L.length) return col === me ? -999 : 999; if (!d) return ev(b);
        let best2 = col === me ? -1e9 : 1e9;
        for (const mv of L) { const b2 = b.map((r) => r.slice()); chkApply(b2, mv); const v = ab(b2, col === me ? opp : me, d - 1, a, bb);
          if (col === me) { best2 = Math.max(best2, v); a = Math.max(a, v); } else { best2 = Math.min(best2, v); bb = Math.min(bb, v); } if (a >= bb) break; }
        return best2;
      };
      let best = legal[0], bv = -1e9;
      for (const mv of shuffle(legal)) { const b2 = s.b.map((r) => r.slice()); chkApply(b2, mv); const v = ab(b2, opp, 4, -1e9, 1e9) + Math.random() * .05; if (v > bv) { bv = v; best = mv; } }
      return { path: best.path };
    }
    let best = legal[0], bv = -1e9;
    for (const mv of legal) { const v = scoreMv(mv); if (v > bv) { bv = v; best = mv; } }
    return { path: best.path };
  },
};

// ------------------------------------------------------------------ Shaxmat (chess.js)
export function makeChess(Chess) {
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  return {
    init: () => ({ state: { fen: new Chess().fen(), turn: "host", hist: [] }, secret: {} }),
    view(m, role) {
      const g = new Chess(m.state.fen);
      return { fen: m.state.fen, turn: m.state.turn, last: m.state.last ?? null, check: g.inCheck(), hist: m.state.hist.slice(-40),
        legal: m.state.turn === role ? g.moves({ verbose: true }).map((x) => ({ from: x.from, to: x.to, promotion: x.promotion })) : [] };
    },
    move(m, role, mv) {
      const s = m.state;
      if (s.turn !== role) bad("not_your_turn");
      const g = new Chess(s.fen);
      let r;
      try { r = g.move({ from: String(mv?.from), to: String(mv?.to), promotion: mv?.promotion || "q" }); } catch { bad("bad_move"); }
      if (!r) bad("bad_move");
      s.fen = g.fen(); s.last = { from: r.from, to: r.to }; s.hist.push(r.san);
      if (g.isCheckmate()) return { winner: role };
      if (g.isDraw() || g.isStalemate() || g.isThreefoldRepetition() || g.isInsufficientMaterial()) return { draw: true };
      s.turn = other(role); return {};
    },
    bot(m) {
      // tezkor baholash: urish qiymati, shoh/mot, yurgan donaning xavf ostida qolishi (boshlovchi-o'rta daraja)
      const g = new Chess(m.state.fen), me = g.turn(), opp = me === "w" ? "b" : "w", lvl = m.state.lvl || 2;
      if (lvl === 1 && Math.random() < .4) { const all = g.moves({ verbose: true }); const r = all[Math.floor(Math.random() * all.length)]; return { from: r.from, to: r.to, promotion: r.promotion }; }
      let best = null, bv = -1e9;
      for (const mv of shuffle(g.moves({ verbose: true }))) {
        let v = (mv.captured ? VAL[mv.captured] * 10 : 0) + (mv.promotion ? 80 : 0);
        g.move(mv);
        if (g.isCheckmate()) v += 10000;
        else if (g.isDraw()) v -= 5;
        else {
          if (g.inCheck()) v += 3;
          if (g.isAttacked(mv.to, opp)) v -= VAL[mv.piece] * 10 * (g.isAttacked(mv.to, me) ? 0.5 : 1);
          if (lvl === 3) {
            // raqibning eng yaxshi javob urishi va mot xavfi (2 yarim yurish)
            let worst = 0;
            for (const r of g.moves({ verbose: true })) {
              if (!r.captured && !r.san.includes("#")) continue;
              if (r.san.includes("#")) { worst = 1000; break; }
              const gain = VAL[r.captured] * 10 - (g.isAttacked(r.to, me) ? VAL[r.piece] * 10 : 0);
              if (gain > worst) worst = gain;
            }
            v -= worst * .9;
            // rivojlanish: ot va fil oldinga, shoh xavfsizligi
            if ((mv.piece === "n" || mv.piece === "b") && (mv.from[1] === "1" || mv.from[1] === "8")) v += 1.5;
            if (mv.flags.includes("k") || mv.flags.includes("q")) v += 4;
            if (mv.piece === "k" && !mv.flags.includes("k") && !mv.flags.includes("q") && g.history().length < 40) v -= 3;
          }
        }
        g.undo();
        // markazga chiqish
        const f = mv.to.charCodeAt(0) - 97, r = Number(mv.to[1]) - 1;
        v += (3.5 - Math.abs(3.5 - f)) * 0.3 + (3.5 - Math.abs(3.5 - r)) * 0.3 + Math.random() * (lvl === 3 ? .3 : 1);
        if (v > bv) { bv = v; best = mv; }
      }
      return { from: best.from, to: best.to, promotion: best.promotion };
    },
  };
}

// ------------------------------------------------------------------ Viktorina dueli (ikkalasi bir vaqtda, navbatsiz)
export function quizFromBank(rows, n = 10) {
  const pool = shuffle(rows.filter((r) => r.clue && r.answer));
  const cap = (w) => { const s = String(w); return s[0] + s.slice(1).toLowerCase(); };
  const qs = [], ans = [];
  for (const r of pool) {
    if (qs.length >= n) break;
    const L = tokens(r.answer).length;
    const ds = shuffle(pool.filter((x) => x.answer !== r.answer && Math.abs(tokens(x.answer).length - L) <= 2)).slice(0, 3);
    if (ds.length < 3) continue;
    const opts = shuffle([r.answer, ...ds.map((x) => x.answer)]);
    qs.push({ q: r.clue, opts: opts.map(cap) }); ans.push(opts.indexOf(r.answer));
  }
  return { qs, ans };
}
export const QUIZ_SEC = 20;
export function quizScore(sec) { return 10 + Math.max(0, 10 - Math.floor(sec / 2)); }
const quiz = {
  init: () => bad("quiz_init_server"),
  view(m, role) { const s = m.state; return { qs: s.qs, me: s[role], op: { i: s[other(role)].i, sc: s[other(role)].sc }, done: s.host.i >= s.qs.length && s.guest.i >= s.qs.length }; },
  move(m, role, mv) {
    const s = m.state, p = s[role], i = Number(mv?.i), k = Number(mv?.k);
    if (i !== p.i || i >= s.qs.length) bad("bad_move");
    const sec = (Date.now() - p.t) / 1000;
    const ok = sec <= QUIZ_SEC + 2 && k === m.secret.ans[i];
    if (ok) p.sc += quizScore(sec);
    p.res.push(ok ? 1 : 0); p.i++; p.t = Date.now();
    m.lastAnswer = { correct: m.secret.ans[i], ok };
    if (s.host.i >= s.qs.length && s.guest.i >= s.qs.length) {
      if (s.host.sc === s.guest.sc) return { draw: true };
      return { winner: s.host.sc > s.guest.sc ? "host" : "guest" };
    }
    return {};
  },
  bot: () => null,
};

export function makeEngines(Chess) { return { ttt, sea, checkers, chess: makeChess(Chess), quiz }; }
export const _test = { chkLegal, chkInit, chkApply, tttWin };
