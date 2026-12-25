// ⌨️ Klaviaturalar: 13 til/yozuv, har birida bir nechta uslub. Tugmalar jismoniy klaviatura o'rni (e.code) bo'yicha yozilgan.
// Klav.langs, Klav.layout(lang, i) → { rows:[[{id,sh,code}]], pad, seq(text) }, Klav.words(lang) → [{t,m,type,parts,topic}]
(function (g) {
  "use strict";
  const C = [
    ["Backquote", ..."1234567890"].map((x) => (x.length > 1 ? x : "Digit" + x)).concat(["Minus", "Equal"]),
    [..."QWERTYUIOP"].map((x) => "Key" + x).concat(["BracketLeft", "BracketRight"]),
    [..."ASDFGHJKL"].map((x) => "Key" + x).concat(["Semicolon", "Quote", "Backslash"]),
    [..."ZXCVBNM"].map((x) => "Key" + x).concat(["Comma", "Period", "Slash", "IntlRo"]),
  ];
  // "_" — harf emas (ko'rsatilmaydi). Qatorlar: raqam | yuqori | asosiy | pastki. sh — Shift bilan, x — qo'shimcha harflar
  const std = (name, rows, o = {}) => ({ name, kind: "std", rows, ...o });
  const pad = (name, keys, map, o = {}) => ({ name, kind: "pad", keys, map, ...o });
  const abc = (letters, o = {}) => ({ name: "Alifbo tartibi", kind: "abc", keys: letters.split(" "), ...o });
  const EN = "a b c d e f g h i j k l m n o p q r s t u v w x y z";
  const QW = ["_", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
  const T9 = pad("9 tugmali", ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"], (c) => { const k = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"].find((x) => x.includes(c)); return k ? [k] : null; }, { digit: 2 });
  const V = { ㅏ: "ㅣㆍ", ㅓ: "ㆍㅣ", ㅗ: "ㆍㅡ", ㅜ: "ㅡㆍ", ㅑ: "ㅣㆍㆍ", ㅕ: "ㆍㆍㅣ", ㅛ: "ㆍㆍㅡ", ㅠ: "ㅡㆍㆍ", ㅐ: "ㅣㆍㅣ", ㅔ: "ㆍㅣㅣ", ㅒ: "ㅣㆍㆍㅣ", ㅖ: "ㆍㆍㅣㅣ", ㅡ: "ㅡ", ㅣ: "ㅣ" };
  const CJ = ["ㅣ", "ㆍ", "ㅡ", "ㄱㅋ", "ㄴㄹ", "ㄷㅌ", "ㅂㅍ", "ㅅㅎ", "ㅈㅊ", "ㅇㅁ"], CT = { ㄱㅋ: "ㄱㅋㄲ", ㄴㄹ: "ㄴㄹ", ㄷㅌ: "ㄷㅌㄸ", ㅂㅍ: "ㅂㅍㅃ", ㅅㅎ: "ㅅㅎㅆ", ㅈㅊ: "ㅈㅊㅉ", ㅇㅁ: "ㅇㅁ" };
  const cj = (j) => { if (V[j]) return [...V[j]]; for (const k in CT) { const i = CT[k].indexOf(j); if (i >= 0) return Array(i + 1).fill(k); } return null; };
  const KR = { あ: "あいうえお", か: "かきくけこ", さ: "さしすせそ", た: "たちつてと", な: "なにぬねの", は: "はひふへほ", ま: "まみむめも", や: "やゆよ", ら: "らりるれろ", わ: "わをん" };
  const DAK = {}, SM = { ゃ: "や", ゅ: "ゆ", ょ: "よ", っ: "つ", ぁ: "あ", ぃ: "い", ぅ: "う", ぇ: "え", ぉ: "お" };
  [["がぎぐげござじずぜぞだぢづでどばびぶべぼ", "かきくけこさしすせそたちつてとはひふへほ", "゛"], ["ぱぴぷぺぽ", "はひふへほ", "゜"]].forEach(([a, b, m]) => [...a].forEach((c, i) => (DAK[c] = [b[i], m])));
  const kanaTap = (c) => { let add = 0, b = c; if (DAK[c]) { b = DAK[c][0]; add = DAK[c][1] === "゜" || c === "づ" ? 2 : 1; } else if (SM[c]) { b = SM[c]; add = 1; } for (const k in KR) { const i = KR[k].indexOf(b); if (i >= 0) return [...Array(i + 1).fill(k), ...Array(add).fill("゛゜小")]; } return null; };
  const kana = (c) => (DAK[c] ? DAK[c] : [c]);
  const RU = "а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ы ь э ю я";
  const JAMO = { I: "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", M: ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅗㅏ", "ㅗㅐ", "ㅗㅣ", "ㅛ", "ㅜ", "ㅜㅓ", "ㅜㅔ", "ㅜㅣ", "ㅠ", "ㅡ", "ㅡㅣ", "ㅣ"], F: ["", "ㄱ", "ㄲ", "ㄱㅅ", "ㄴ", "ㄴㅈ", "ㄴㅎ", "ㄷ", "ㄹ", "ㄹㄱ", "ㄹㅁ", "ㄹㅂ", "ㄹㅅ", "ㄹㅌ", "ㄹㅍ", "ㄹㅎ", "ㅁ", "ㅂ", "ㅂㅅ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"] };
  const jamo = (s) => { const n = s.charCodeAt(0) - 0xac00; return n < 0 || n > 11171 ? [s] : [JAMO.I[Math.floor(n / 588)], ...JAMO.M[Math.floor((n % 588) / 28)], ...JAMO.F[n % 28]]; };
  const ROM = {}; "あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢdi づdu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo".split(" ").forEach((x) => (ROM[x[0]] = x.slice(1)));
  function romaji(s) { let o = ""; for (let i = 0; i < s.length; i++) { const c = s[i], n = s[i + 1]; if (c === "っ") { const r = ROM[n] || ""; o += r.startsWith("ch") ? "t" : r[0] || ""; continue; } if (n && "ゃゅょ".includes(n)) { const r = ROM[c].slice(0, -1); o += (/(sh|ch|j)$/.test(r) ? r : r + "y") + { ゃ: "a", ゅ: "u", ょ: "o" }[n]; i++; continue; } o += ROM[c] || c; } return o; }

  const LANGS = {
    uz: { n: "O‘zbekcha", s: "Aa", L: [std("QWERTY", ["_", "qwertyuiopοɡ".replace("ο", "{").replace("ɡ", "}"), "asdfghjkl_’", "zxcvbnm"]), abc("a b d e f g h i j k l m n o p q r s t u v x y z o‘ g‘ sh ch ’")] },
    uzc: { n: "Ўзбекча", s: "Кирилл", L: [std("ЙЦУКЕН", ["ё__________ғҳ", "йцукенгшўзхъ", "фқвапролджэ", "ячсмитьбю"]), abc("а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш ъ ь э ю я ў қ ғ ҳ")] },
    en: { n: "Inglizcha", L: [std("QWERTY", QW), std("AZERTY", ["_", "azertyuiop", "qsdfghjklm", "wxcvbn"]), std("QWERTZ", ["_", "qwertzuiop", "asdfghjkl", "yxcvbnm"]), std("Dvorak", ["_", "___pyfgcrl", "aoeuidhtns", "_qjkxbmwvz"]), std("Colemak", ["_", "qwfpgjluy", "arstdhneio", "zxcvbkm"]), T9, abc(EN)] },
    ko: { n: "Koreyscha", L: [std("두벌식 (2-beolsik)", ["_", "ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ", "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ", "ㅋㅌㅊㅍㅠㅜㅡ"], { sh: { ㅂ: "ㅃ", ㅈ: "ㅉ", ㄷ: "ㄸ", ㄱ: "ㄲ", ㅅ: "ㅆ", ㅐ: "ㅒ", ㅔ: "ㅖ" } }), pad("천지인 (telefon)", CJ, cj), abc("ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ ㄲ ㄸ ㅃ ㅆ ㅉ ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ ㅐ ㅔ ㅒ ㅖ")] },
    ru: { n: "Ruscha", L: [std("ЙЦУКЕН", ["ё", "йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю"]), std("Fonetik (ЯШЕРТЫ)", ["ё___________ъ", "яшертыуиопюж", "асдфгчйкльэщ", "зхцвбнм"]), abc(RU)] },
    de: { n: "Nemischa", L: [std("QWERTZ", ["___________ß", "qwertzuiopü", "asdfghjklöä", "yxcvbnm"]), std("Neo 2", ["_", "xvlcwkhgfqß", "uiaeosnrtdy", "üöäpzbm__j"]), abc(EN + " ä ö ü ß")] },
    es: { n: "Ispancha", L: [std("QWERTY (Ñ)", ["_", "qwertyuiop", "asdfghjklñ", "zxcvbnm"], { x: "áéíóúü" }), abc("a b c d e f g h i j k l m n ñ o p q r s t u v w x y z á é í ó ú ü")] },
    fr: { n: "Fransuzcha", L: [std("AZERTY", ["__é____è_çà", "azertyuiop", "qsdfghjklmù", "wxcvbn"], { x: "êâîôûëïœ" }), std("BÉPO", ["_", "bépoè_vdljzw", "auie_ctsrnmç", "àyx_k_qghf"], { x: "êâîôûëïùœ" }), abc(EN + " é è ê ë à â ç î ï ô ù û œ")] },
    it: { n: "Italyancha", L: [std("QWERTY", ["____________ì", "qwertyuiopè", "asdfghjklòàù", "zxcvbnm"], { x: "é" }), abc(EN + " à è é ì ò ù")] },
    tr: { n: "Turkcha", L: [std("Q klavye", ["_", "qwertyuıopğü", "asdfghjklşi", "zxcvbnmöç"]), std("F klavye", ["_", "fgğıodrnhpqw", "uieaütkmlyşx", "jövcçzsb"]), abc("a b c ç d e f g ğ h ı i j k l m n o ö p r s ş t u ü v y z")] },
    ar: { n: "Arabcha", rtl: true, L: [std("Arabcha (101)", ["ذ", "ضصثقفغعهخحجد", "شسيبلاتنمكط", "ئءؤر_ىةوزظ"], { sh: { ا: "أ", غ: "إ", ى: "آ" } }), abc("ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء أ إ آ ؤ ئ ة ى", { rtl: true })] },
    zh: { n: "Xitoycha", type: "Pinyin", L: [std("Pinyin QWERTY", QW), T9, abc(EN)] },
    ja: { n: "Yaponcha", L: [std("Romaji QWERTY", QW, { rom: true }), std("かな (JIS)", ["_ぬふあうえおやゆよわほへ", "たていすかんなにらせ゛゜", "ちとしはきくまのりれけむ", "つさそひこみもねるめろ"], { sh: { あ: "ぁ", う: "ぅ", え: "ぇ", お: "ぉ", や: "ゃ", ゆ: "ゅ", よ: "ょ", い: "ぃ", つ: "っ", わ: "を" }, pre: kana }), pad("12 tugmali (telefon)", [...Object.keys(KR), "゛゜小"], kanaTap), abc("あ い う え お か き く け こ さ し す せ そ た ち つ て と な に ぬ ね の は ひ ふ へ ほ ま み む め も や ゆ よ わ を ら り る れ ろ ん ゛ ゜ っ ゃ ゅ ょ", { pre: kana })] },
  };
  const FING = {}; [["chap jimjiloq", "Backquote Digit1 KeyQ KeyA KeyZ"], ["chap nomsiz barmoq", "Digit2 KeyW KeyS KeyX"], ["chap o‘rta barmoq", "Digit3 KeyE KeyD KeyC"], ["chap ko‘rsatkich barmoq", "Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB"], ["o‘ng ko‘rsatkich barmoq", "Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM"], ["o‘ng o‘rta barmoq", "Digit8 KeyI KeyK Comma"], ["o‘ng nomsiz barmoq", "Digit9 KeyO KeyL Period"], ["o‘ng jimjiloq", "Digit0 KeyP Semicolon Slash Minus Equal BracketLeft BracketRight Quote Backslash IntlRo"]].forEach(([n, c], i) => c.split(" ").forEach((x) => (FING[x] = [i, n])));

  const cache = {};
  function layout(lang, i) {
    const key = lang + i; if (cache[key]) return cache[key];
    const d = LANGS[lang].L[i] || LANGS[lang].L[0], o = { name: d.name, kind: d.kind, rows: [], ids: new Set(), code: {}, shOf: {}, need: d, rtl: !!d.rtl };
    if (d.kind === "std") {
      d.rows.forEach((r, ri) => { const row = []; [...r].forEach((c, k) => { if (c === "_") return; if (c === "{") c = "o‘"; if (c === "}") c = "g‘"; const code = C[ri][k], sh = d.sh?.[c]; row.push({ id: c, sh, code }); o.ids.add(c); o.code[code] = [c, sh || c]; if (sh) { o.ids.add(sh); o.shOf[sh] = c; } }); if (row.length) o.rows.push(row); });
      // raqam qatoridagi 1–4 ta harf telefonda alohida qator egallamasin
      if (/^(Backquote|Digit|Minus|Equal)/.test(o.rows[0][0].code) && o.rows[0].length < 5) { const r = o.rows.shift(), last = o.rows[o.rows.length - 1]; if (d.x) o.xr = r; else { last.unshift(...r.filter((k) => k.code === "Backquote")); last.push(...r.filter((k) => k.code !== "Backquote")); } }
      if (d.x) { o.rows.unshift([...(o.xr || []), ...[...d.x].map((c) => ({ id: c, x: 1 }))]); [...d.x].forEach((c) => o.ids.add(c)); }
      o.home = d.rows[2];
    } else {
      const per = d.kind === "pad" ? 3 : d.keys.length > 34 ? 10 : 9;
      for (let k = 0; k < d.keys.length; k += per) o.rows.push(d.keys.slice(k, k + per).map((id) => ({ id })));
      d.keys.forEach((x, k) => { o.ids.add(x); if (d.kind === "pad") o.code["Digit" + ((k + (d.digit || 1)) % 10)] = [x, x]; });
    }
    const multi = [...o.ids].filter((x) => x.length > 1 && d.kind !== "pad").sort((a, b) => b.length - a.length);
    /** matn → [{s: ko'rinadigan bo'lak, k: [tugmalar]}] yoki null (bu klaviaturada yozib bo'lmaydi) */
    o.parts = (t) => {
      const out = []; t = t.toLowerCase(); if (d.rom) t = romaji(t);
      for (let p = 0; p < t.length;) {
        let u = multi.find((m) => t.startsWith(m, p)) || t[p], ks; p += u.length;
        if (lang === "ko") { ks = []; for (const j of jamo(u)) { const q = d.map ? d.map(j) : o.ids.has(j) ? [j] : null; if (!q) return null; ks.push(...q); } }
        else { ks = d.map ? d.map(u) : d.pre ? d.pre(u) : [u]; if (!ks || ks.some((x) => !o.ids.has(x))) return null; }
        out.push({ s: u, k: ks });
      }
      return out;
    };
    return (cache[key] = o);
  }

  const JA = "友達ともだち 名前なまえ 質問しつもん 答えこたえ 今日きょう 明日あした パンぱん 水みず 牛乳ぎゅうにゅう 肉にく 米こめ 卵たまご 魚さかな お茶おちゃ 塩しお 家いえ ドアどあ 窓まど 机つくえ 椅子いす ベッドべっど 鍵かぎ 台所だいどころ 時計とけい 本ほん 母はは 父ちち 兄あに 姉あね 子供こども 祖父そふ 祖母そぼ 先生せんせい 医者いしゃ 人ひと 通りとおり バスばす 電車でんしゃ 飛行機ひこうき 車くるま 銀行ぎんこう 店みせ 病院びょういん 学校がっこう 市場いちば 仕事しごと お金おかね 工場こうじょう 労働者ろうどうしゃ 金槌かなづち 手袋てぶくろ 危険きけん 休憩きゅうけい パソコンぱそこん 電話でんわ 頭あたま 目め 耳みみ 鼻はな 口くち 手て 足あし 歯は 心臓しんぞう 髪かみ 大きいおおきい 小さいちいさい 良いよい 悪いわるい 暑いあつい 寒いさむい 新しいあたらしい 高いたかい 安いやすい 美しいうつくしい 行くいく 来るくる 食べるたべる 飲むのむ 寝るねる 読むよむ 書くかく 話すはなす 見るみる 買うかう".split(" ");
  const ZH = Object.fromEntries("你好nihao 谢谢xiexie 是shi 不bu 朋友pengyou 名字mingzi 问题wenti 回答huida 今天jintian 明天mingtian 面包mianbao 水shui 牛奶niunai 肉rou 米饭mifan 苹果pingguo 鸡蛋jidan 鱼yu 茶cha 盐yan 房子fangzi 门men 窗户chuanghu 桌子zhuozi 椅子yizi 床chuang 钥匙yaoshi 厨房chufang 钟zhong 书shu 妈妈mama 爸爸baba 哥哥gege 姐姐jiejie 孩子haizi 爷爷yeye 奶奶nainai 老师laoshi 医生yisheng 人ren 街道jiedao 公共汽车gonggongqiche 火车huoche 飞机feiji 汽车qiche 银行yinhang 商店shangdian 医院yiyuan 学校xuexiao 市场shichang 工作gongzuo 钱qian 工厂gongchang 工人gongren 锤子chuizi 手套shoutao 危险weixian 休息xiuxi 电脑diannao 电话dianhua 头tou 眼睛yanjing 耳朵erduo 鼻子bizi 嘴zui 手shou 脚jiao 牙齿yachi 心脏xinzang 头发toufa 大da 小xiao 好hao 坏huai 热re 冷leng 新xin 贵gui 便宜pianyi 漂亮piaoliang 去qu 来lai 吃chi 喝he 睡觉shuijiao 读du 写xie 说shuo 看kan 买mai".split(" ").map((x) => { const m = x.match(/^([^a-z]+)([a-z]+)$/); return [m[1], m[2]]; }));
  function jaRead(t) { if (/^[ぁ-ん]+$/.test(t)) return t; const h = JA.find((x) => x.startsWith(t) && /^[ぁ-ん]+$/.test(x.slice(t.length))); return h ? h.slice(t.length) : null; }
  function kir(s) {
    if (s === "kompyuter") return "компьютер";
    s = s.replace(/o‘/g, "ў").replace(/g‘/g, "ғ").replace(/sh/g, "ш").replace(/ch/g, "ч").replace(/yo/g, "ё").replace(/yu/g, "ю").replace(/ya/g, "я").replace(/ye/g, "е").replace(/(^|[ aouiўеэ])e/g, "$1э");
    const M = { a: "а", b: "б", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", x: "х", y: "й", z: "з", "’": "ъ" };
    return [...s].map((c) => M[c] || c).join("");
  }
  /** Shu klaviaturada yozib bo'ladigan so'zlar */
  function words(lang, lay) {
    const D = g.LugatOddiy, out = [], seen = new Set();
    const add = (t, m, topic) => { t = String(t).trim(); m = String(m || "").replace(/'/g, "‘"); let type = t; if (lang === "ja") type = jaRead(t); if (lang === "zh") type = ZH[t]; if (!type || /\s/.test(type) || seen.has(t)) return; const parts = lay.parts(type); if (!parts) return; seen.add(t); const n = parts.reduce((a, p) => a + p.k.length, 0); out.push({ t, m: m === t ? "" : m, topic, parts, n, sub: lang === "ja" || lang === "zh" ? parts.map((p) => p.s).join("") : "" }); };
    D.topics.forEach((x) => x.rows.forEach((r) => lang === "uz" ? add(r.uz, r.en, x.id) : lang === "uzc" ? add(kir(r.uz), r.uz, x.id) : add(r[lang], r.uz, x.id)));
    D.exams.filter((x) => x.lang === lang).forEach((x) => x.words.forEach((w) => add(w.t, w.m, x.id)));
    if (lang === "ko" && g.EPSD) g.EPSD.WORDS.forEach((w) => add(w.ko, w.uz, "eps"));
    return out;
  }
  g.Klav = { langs: LANGS, layout, words, finger: (c) => FING[c], romaji, kir };
})(window);
