// Telegram'dan tashqarida ochilganda: namuna rejimi (faqat kompyuterga qarshi va yakka o'yinlar, ball saqlanmaydi).
import { makeEngines, quizFromBank, quizScore, shuffle, tokens } from "./games.js";

const BANK = [
  ["Sut beradigan uy hayvoni", "SIGIR"], ["Tongda qichqiradigan qush", "XO‘ROZ"], ["Suvda suzadigan uy qushi", "O‘RDAK"], ["Cho‘l kemasi", "TUYA"],
  ["Ayyor hayvon", "TULKI"], ["Eng katta quruqlik hayvoni", "FIL"], ["Chiziqli yirtqich", "YO‘LBARS"], ["Asal yig‘adigan hasharot", "ASALARI"],
  ["Tuxum beradigan uy qushi", "TOVUQ"], ["Qishda uyquga ketadi", "AYIQ"], ["Kosasi qattiq, sekin yuradi", "TOSHBAQA"], ["Uzun quloqli, tez yuguradi", "QUYON"],
  ["O‘zbekiston poytaxti", "TOSHKENT"], ["Registon joylashgan shahar", "SAMARQAND"], ["Qizil sayyora", "MARS"], ["Halqali sayyora", "SATURN"],
  ["O‘zbekning milliy taomi", "PALOV"], ["Tandirda yopiladigan non", "NON"], ["Choy ichiladigan idish", "PIYOLA"], ["Qonni haydovchi a’zo", "YURAK"],
  ["64 katakli taxta o‘yini", "SHAXMAT"], ["Raketka bilan o‘ynaladigan o‘yin", "TENNIS"], ["Bolalarga dars beruvchi", "USTOZ"], ["Non yopuvchi usta", "NOVVOY"],
  ["Yozda pishadigan shirin meva", "OLMA"], ["Sariq xushbo‘y poliz mevasi", "QOVUN"], ["Qishki fasl", "QISH"], ["Yerning yo‘ldoshi", "OY"],
].map(([clue, answer]) => ({ clue, answer }));
let E = null;
async function engines() {
  if (E) return E;
  const { Chess } = await import("https://cdn.jsdelivr.net/npm/chess.js@1.4.0/+esm");
  return (E = makeEngines(Chess));
}
const S = {}, M = {};
let sid = 0, mid = 0;
const LET = "AABDEEGHIIKLLMNOORSSTTUUXYZ".split("");

export async function demoApi(a, b) {
  if (a === "hub") return { name: "Mehmon", week: 0, online: 1, waiting: {}, win_pts: { ttt: 15, sea: 40, checkers: 50, chess: 60, quiz: 30 }, bot_pts: { ttt: 3, sea: 10, checkers: 15, chess: 20 }, ref_link: "https://t.me/green_books_bot" };
  if (a === "s_start") {
    const id = ++sid, game = b.game;
    let sec = {}, pub = {}, pr = {};
    if (game === "wordle") { const ws = BANK.filter((x) => tokens(x.answer).length === 5); const w = ws[Math.floor(Math.random() * ws.length)]; sec = { w: tokens(w.answer), clue: w.clue }; pub = { len: 5 }; pr = { g: [] }; }
    if (game === "anagram") { const ws = shuffle(BANK.filter((x) => tokens(x.answer).length >= 4)).slice(0, 10); sec = { a: ws.map((w) => tokens(w.answer)) }; pub = { rounds: ws.map((w) => ({ clue: w.clue, letters: shuffle(tokens(w.answer)) })) }; pr = { st: Array(10).fill(0) }; }
    if (game === "quiz") { const q = quizFromBank(BANK, 10); sec = { ans: q.ans }; pub = { qs: q.qs, sec: 20 }; pr = { i: 0, sc: 0, t: Date.now(), res: [] }; }
    if (game === "search") {
      const N = 10, grid = Array.from({ length: N }, () => Array(N).fill("")), pl = [];
      for (const w of shuffle(BANK)) { if (pl.length >= 8) break; const t = tokens(w.answer); for (let k = 0; k < 50; k++) { const [dr, dc] = [[0, 1], [1, 0], [1, 1]][Math.floor(Math.random() * 3)]; const r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), er = r + dr * (t.length - 1), ec = c + dc * (t.length - 1); if (er < 0 || er >= N || ec < 0 || ec >= N) continue; if (!t.every((ch, i) => !grid[r + dr * i][c + dc * i] || grid[r + dr * i][c + dc * i] === ch)) continue; t.forEach((ch, i) => grid[r + dr * i][c + dc * i] = ch); pl.push({ t, r, c, er, ec }); break; } }
      for (const row of grid) for (let c = 0; c < N; c++) if (!row[c]) row[c] = LET[Math.floor(Math.random() * LET.length)];
      sec = { pl }; pub = { n: N, grid, words: pl.map((p) => p.t.join("")) }; pr = { found: [] };
    }
    S[id] = { game, sec, pr, score: 0 };
    return { id, game, pub, progress: JSON.parse(JSON.stringify(pr)) };
  }
  if (a === "s_act") {
    const s = S[b.id], p = s.pr, sec = s.sec; let out = {}, g = 0, done = false;
    if (s.game === "wordle") {
      const w = tokens(b.w); if (w.length !== 5) throw new Error("len");
      const res = Array(5).fill("x"), left = {}; sec.w.forEach((ch, i) => { if (w[i] === ch) res[i] = "g"; else left[ch] = (left[ch] || 0) + 1; }); w.forEach((ch, i) => { if (res[i] !== "g" && left[ch]) { res[i] = "y"; left[ch]--; } });
      p.g.push({ w, r: res }); const win = res.every((x) => x === "g"); if (win) { g = [60, 50, 40, 30, 20, 10][p.g.length - 1]; done = true; } else if (p.g.length >= 6) done = true;
      out = { r: res, win, answer: done ? sec.w : undefined, clue: p.g.length >= 4 || done ? sec.clue : undefined };
    }
    if (s.game === "anagram") { const i = b.i; if (b.skip) { p.st[i] = 2; out = { answer: sec.a[i] }; } else { const ok = tokens(b.w).join("") === sec.a[i].join(""); if (ok) { p.st[i] = 1; g = 10; } out = { ok }; } done = p.st.every(Boolean); }
    if (s.game === "quiz") { const t = (Date.now() - p.t) / 1000, ok = b.k === sec.ans[b.i]; if (ok) g = Math.round(quizScore(t) / 2); p.i++; p.t = Date.now(); out = { ok, correct: sec.ans[b.i] }; done = p.i >= sec.ans.length; }
    if (s.game === "search") {
      if (b.giveup) { done = true; out = { all: sec.pl.map(({ r, c, er, ec }) => ({ r, c, er, ec })) }; }
      else { const k = sec.pl.findIndex((q, i) => !p.found.includes(i) && ((q.r === b.r1 && q.c === b.c1 && q.er === b.r2 && q.ec === b.c2) || (q.r === b.r2 && q.c === b.c2 && q.er === b.r1 && q.ec === b.c1))); if (k >= 0) { p.found.push(k); g = 5; const q = sec.pl[k]; out = { ok: true, i: k, cells: { r: q.r, c: q.c, er: q.er, ec: q.ec } }; done = p.found.length === sec.pl.length; } else out = { ok: false }; }
    }
    s.score += g; return { ...out, gained: g, done, total: s.score };
  }
  if (a === "m_new") {
    if (b.mode !== "bot") throw new Error("Namuna rejimida faqat kompyuterga qarshi o‘ynash mumkin — botdan oching");
    const e = (await engines())[b.game], init = e.init(), code = "DEMO" + (++mid);
    init.state.lvl = Number(b.lvl) || 2; M[code] = { code, game: b.game, status: "playing", bot: true, host_name: "Siz", guest_name: "Kompyuter", ...init };
    return view(code);
  }
  if (a === "m_state") return view(b.code);
  if (a === "m_leave") { if (M[b.code]) M[b.code].status = "done"; return { ok: true }; }
  if (a === "m_move") {
    const m = M[b.code], e = (await engines())[m.game];
    let r = e.move(m, "host", b.mv);
    const fin = (res, who) => { if (res.winner || res.draw) { m.status = "done"; m.res = res; } };
    fin(r);
    let guard = 0;
    while (m.status === "playing" && m.state.turn === "guest" && guard++ < 120) { r = e.move(m, "guest", e.bot(m)); fin(r); }
    return view(b.code);
  }
  throw new Error("Namuna rejimi");
}
async function view(code) {
  const m = M[code], e = (await engines())[m.game];
  return { code, game: m.game, status: m.status, bot: true, role: "host", op_name: "Kompyuter", me_name: "Siz",
    winner: m.res?.winner ? (m.res.winner === "host" ? "me" : "op") : null, draw: !!m.res?.draw, your_turn: m.status === "playing" && m.state.turn === "host",
    view: e.view(m, "host"), idle: 0, gained: m.res?.winner === "host" ? 0 : 0 };
}
