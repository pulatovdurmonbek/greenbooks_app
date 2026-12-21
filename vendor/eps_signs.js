// EPS-TOPIK / Koreya ishxona xavfsizlik belgilari (KOSHA, ISO 7010 uslubida) — SVG piktogrammalar.
// window.EPSSIGN(sign) → to'liq belgi SVG (shakl + piktogramma + koreyscha yozuv paneli).
(function () {
  const C = { ban: "#d7261e", must: "#1b5fb4", warn: "#f6c400", info: "#118a4b" };
  // odam: bosh + tana (yuruvchi)
  const walker = (x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="54" cy="16" r="8"/><path d="M50 27l-12 6-6 16 6 2 5-12 6-2-6 24-12 18 6 4 14-17 4-11 9 10 3 20h7l-3-24-9-11 3-13 5 7 12 4 2-6-10-4-7-12-6-4z"/></g>`;
  const runner = (x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="58" cy="14" r="8"/><path d="M52 24l-16 4-8 14 6 3 6-10 8-1-9 22-18 8 3 7 22-8 6-9 11 9-3 22 8 1 4-26-11-11 5-13 6 8 14 2 1-7-11-2-8-12z"/></g>`;
  const head = `<circle cx="50" cy="44" r="21"/><path d="M22 96c2-20 13-28 28-28s26 8 28 28z"/>`;
  const G = {
    // ---- taqiq (qora piktogramma)
    "금연": `<rect x="14" y="50" width="54" height="11" rx="1"/><rect x="70" y="50" width="12" height="11" fill="#c0392b"/><path d="M76 44c-6-6 6-10 0-18s4-10 2-16" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>`,
    "출입금지": walker(6, 4, 0.92),
    "화기엄금": `<path d="M50 12c4 16 22 24 22 46a22 22 0 0 1-44 0c0-12 7-18 10-26 3 8 6 11 10 12-4-10 0-22 2-32z"/>`,
    "사진 촬영 금지": `<path d="M18 36h16l6-9h20l6 9h16a4 4 0 0 1 4 4v34a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4z"/><circle cx="50" cy="56" r="14" fill="#fff"/><circle cx="50" cy="56" r="8"/>`,
    "음식물 반입 금지": `<path d="M22 46c0-14 12-22 28-22s28 8 28 22z"/><rect x="20" y="51" width="60" height="7" rx="3"/><path d="M22 63h56v4c0 8-6 12-14 12H36c-8 0-14-4-14-12z"/>`,
    "휴대폰 사용 금지": `<rect x="33" y="14" width="34" height="72" rx="6"/><rect x="38" y="24" width="24" height="46" fill="#fff"/><circle cx="50" cy="78" r="3.5" fill="#fff"/>`,
    "주차 금지": `<path d="M32 16h22c14 0 22 8 22 20s-8 20-22 20H45v28H32zM45 28v16h9c5 0 9-3 9-8s-4-8-9-8z"/>`,
    // ---- majburiy (oq piktogramma ko'k fonda)
    "안전모 착용": `${head.replace('cy="44"', 'cy="50"')}<path d="M24 44c0-18 12-28 26-28s26 10 26 28h6v7H18v-7z"/><rect x="47" y="13" width="6" height="12" rx="2"/>`,
    "보안경 착용": `${head}<rect x="22" y="36" width="56" height="15" rx="7"/><rect x="26" y="39" width="20" height="9" rx="4" fill="${C.must}"/><rect x="54" y="39" width="20" height="9" rx="4" fill="${C.must}"/>`,
    "안전화 착용": `<path d="M30 14h24v40c10 2 24 6 28 14 3 6 2 14-6 14H20c-4 0-6-3-6-6V56c8-2 14-8 16-18z"/><rect x="14" y="83" width="70" height="6" rx="2"/>`,
    "장갑 착용": `<path d="M34 90V56l-12-14c-3-4 2-9 6-6l8 8V20a5 5 0 0 1 10 0v20-26a5 5 0 0 1 10 0v26-22a5 5 0 0 1 10 0v24-16a5 5 0 0 1 10 0v38c0 12-6 20-12 26v0z"/><rect x="32" y="82" width="38" height="10" rx="2"/>`,
    "마스크 착용": `${head}<path d="M28 44c8 4 36 4 44 0v14c0 8-10 14-22 14s-22-6-22-14z" fill="${C.must}" stroke="#fff" stroke-width="3"/><path d="M28 47l-8-5M72 47l8-5" stroke="#fff" stroke-width="3"/>`,
    "손을 씻으세요": `<path d="M20 70c6-18 20-26 34-24l18 4c4 1 4 7 0 7l-16-1 22 6c4 1 3 7-1 7l-22-3 20 6c4 1 3 7-1 7l-22-4 14 5c3 1 2 6-2 6-16-2-30-4-44-10z"/><path d="M60 14v10M70 18v8M50 20v6" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M58 30c0-3 2-5 2-5s2 2 2 5a2 2 0 0 1-4 0z"/>`,
    // ---- ogohlantirish (qora piktogramma sariq uchburchakda)
    "고압 전기 위험": `<path d="M56 18L30 58h16l-6 30 28-44H52z"/>`,
    "미끄럼 주의": `<g transform="rotate(-24 50 50)">${walker(2, 0, 0.8)}</g><rect x="14" y="84" width="72" height="5" rx="2"/>`,
    "낙하물 주의": `<rect x="38" y="10" width="24" height="20" transform="rotate(14 50 20)"/><path d="M44 36l-2 8M56 36l2 8" stroke="#000" stroke-width="4"/><circle cx="50" cy="56" r="8"/><path d="M38 90l4-22h16l4 22z"/>`,
    "손 조심": `<circle cx="64" cy="34" r="18" fill="none" stroke="#000" stroke-width="7" stroke-dasharray="7 4"/><circle cx="64" cy="34" r="6"/><path d="M12 76l22-14c4-3 10-2 14 1l12 8c3 2 1 7-3 6l-10-4 18 10c3 2 1 7-3 6l-18-8 14 10c3 2 0 7-3 5l-16-8c-8 4-18 4-27 0z"/>`,
    "지게차 주의": `<path d="M16 34h26l8 22h6v20H16z"/><rect x="20" y="38" width="16" height="16" fill="${C.warn}"/><rect x="60" y="18" width="6" height="62"/><rect x="64" y="72" width="22" height="6"/><circle cx="26" cy="80" r="8"/><circle cx="50" cy="80" r="8"/>`,
    "독극물 경고": `<path d="M50 14c-18 0-28 12-28 26 0 9 4 15 10 18v10h36V58c6-3 10-9 10-18 0-14-10-26-28-26z"/><circle cx="40" cy="40" r="7" fill="${C.warn}"/><circle cx="60" cy="40" r="7" fill="${C.warn}"/><path d="M46 52l4-6 4 6z" fill="${C.warn}"/><rect x="40" y="62" width="4" height="6" fill="${C.warn}"/><rect x="48" y="62" width="4" height="6" fill="${C.warn}"/><rect x="56" y="62" width="4" height="6" fill="${C.warn}"/><path d="M18 74l64 16M82 74L18 90" stroke="#000" stroke-width="7" stroke-linecap="round"/>`,
    // ---- ma'lumot (oq piktogramma yashil fonda)
    "비상구": `<path d="M60 12h28v76H60z" fill="none" stroke="#fff" stroke-width="5"/>${runner(-2, 8, 0.78)}<path d="M12 84h22l-6-6M34 84l-6 6" stroke="#fff" stroke-width="4" fill="none"/>`,
    "화장실": `<circle cx="28" cy="18" r="8"/><path d="M18 30h20l4 26h-6l-2-16v48h-6V62h-2v26h-6V40l-2 16h-6z"/><circle cx="72" cy="18" r="8"/><path d="M62 30h20l10 34h-9l-1 24h-6V64h-4v24h-6l-1-24h-9z"/><rect x="48" y="12" width="4" height="78"/>`,
    "엘리베이터": `<rect x="22" y="12" width="56" height="76" rx="4" fill="none" stroke="#fff" stroke-width="5"/><path d="M50 22l12 14H38z"/><path d="M50 78L38 64h24z"/><circle cx="50" cy="50" r="6"/>`,
    "응급처치": `<rect x="38" y="16" width="24" height="68"/><rect x="16" y="38" width="68" height="24"/>`,
    "재활용": `<path d="M36 22l12-6 14 24 7-4-3 20-18-6 7-4-10-18-9 14-8-5z"/><path d="M84 66l-1 13-28 1v8l-14-14 14-14v8h20l-8-15 8-5z"/><path d="M26 86l-11-7 14-24-7-4 18-8 4 20-7-4-10 17h17v9z"/>`,
  };
  function svg(s, size = 150) {
    const g = G[s.ko] || "";
    let shape;
    if (s.kind === "ban") shape = `<circle cx="60" cy="60" r="54" fill="#fff" stroke="${C.ban}" stroke-width="11"/><g transform="translate(14 14) scale(.92)" fill="#000">${g}</g><path d="M22 22l76 76" stroke="${C.ban}" stroke-width="11"/>`;
    else if (s.kind === "must") shape = `<circle cx="60" cy="60" r="56" fill="${C.must}"/><g transform="translate(16 16) scale(.88)" fill="#fff">${g}</g>`;
    else if (s.kind === "warn") shape = `<path d="M60 6l56 100H4z" fill="#111" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M60 21l44 78H16z" fill="${C.warn}"/><g transform="translate(30 41) scale(.6)" fill="#000">${g}</g>`;
    else shape = `<rect x="6" y="6" width="108" height="108" rx="6" fill="${C.info}"/><g transform="translate(14 14) scale(.92)" fill="#fff">${g}</g>`;
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${shape}</svg>`;
  }
  window.EPSSIGN = svg;
  window.EPSSIGN_COLORS = C;
})();
