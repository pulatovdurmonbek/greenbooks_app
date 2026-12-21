// EPS-TOPIK ma'lumotlari: rasmli lug'at, xavfsizlik belgilari, juft tovushlar, son/vaqt/narx, savol turlari va strategiyalar.
// Hammasi qo'lda tuzilgan (AI emas), shuning uchun rasm va so'z bir-biriga aniq mos.
(function (g) {
  // [koreyscha, o'zbekcha, rasm (emoji), kategoriya]
  const W = [
    // 🔧 asbob-uskunalar
    ["망치", "bolg'a", "🔨", "asbob"], ["드라이버", "otvertka", "🪛", "asbob"], ["렌치", "gayka kalit", "🔧", "asbob"], ["톱", "arra", "🪚", "asbob"],
    ["가위", "qaychi", "✂️", "asbob"], ["사다리", "narvon", "🪜", "asbob"], ["삽", "belkurak", "🪏", "asbob"], ["못", "mix", "📌", "asbob"],
    ["자", "chizg'ich", "📏", "asbob"], ["도끼", "bolta", "🪓", "asbob"], ["칼", "pichoq", "🔪", "asbob"], ["자석", "magnit", "🧲", "asbob"],
    ["나사", "vint", "🔩", "asbob"], ["밧줄", "arqon", "🪢", "asbob"], ["손전등", "fonar", "🔦", "asbob"], ["배터리", "batareya", "🔋", "asbob"],
    ["열쇠", "kalit", "🔑", "asbob"], ["자물쇠", "qulf", "🔒", "asbob"], ["저울", "tarozi", "⚖️", "asbob"], ["양동이", "chelak", "🪣", "asbob"],
    // 🦺 xavfsizlik
    ["안전모", "himoya kaskasi", "⛑️", "xavfsizlik"], ["장갑", "qo'lqop", "🧤", "xavfsizlik"], ["마스크", "niqob", "😷", "xavfsizlik"], ["안전조끼", "himoya jileti", "🦺", "xavfsizlik"],
    ["보안경", "himoya ko'zoynagi", "🥽", "xavfsizlik"], ["소화기", "o't o'chirgich", "🧯", "xavfsizlik"], ["구급상자", "dori qutisi", "🧰", "xavfsizlik"], ["작업화", "ish botinkasi", "🥾", "xavfsizlik"],
    // 🏠 buyumlar
    ["선풍기", "ventilyator", "🌀", "buyum"], ["냉장고", "muzlatkich", "🧊", "buyum"], ["세탁기", "kir mashinasi", "🫧", "buyum"], ["텔레비전", "televizor", "📺", "buyum"],
    ["컴퓨터", "kompyuter", "💻", "buyum"], ["휴대폰", "mobil telefon", "📱", "buyum"], ["전화", "telefon", "☎️", "buyum"], ["시계", "soat", "⏰", "buyum"],
    ["침대", "karavot", "🛏️", "buyum"], ["의자", "stul", "🪑", "buyum"], ["문", "eshik", "🚪", "buyum"], ["창문", "deraza", "🪟", "buyum"],
    ["거울", "oyna (ko'zgu)", "🪞", "buyum"], ["우산", "soyabon", "☂️", "buyum"], ["가방", "sumka", "👜", "buyum"], ["책", "kitob", "📕", "buyum"],
    ["연필", "qalam", "✏️", "buyum"], ["볼펜", "ruchka", "🖊️", "buyum"], ["공책", "daftar", "📓", "buyum"], ["달력", "kalendar", "📅", "buyum"],
    ["편지", "xat", "✉️", "buyum"], ["상자", "quti", "📦", "buyum"], ["휴지", "salfetka", "🧻", "buyum"], ["비누", "sovun", "🧼", "buyum"],
    ["칫솔", "tish cho'tkasi", "🪥", "buyum"], ["수건", "sochiq", "🧺", "buyum"], ["전구", "lampochka", "💡", "buyum"], ["카메라", "fotoapparat", "📷", "buyum"],
    ["안경", "ko'zoynak", "👓", "buyum"], ["돈", "pul", "💵", "buyum"], ["지갑", "hamyon", "👛", "buyum"], ["신용카드", "bank kartasi", "💳", "buyum"],
    ["약", "dori", "💊", "buyum"], ["주사", "ukol", "💉", "buyum"], ["체온계", "termometr", "🌡️", "buyum"], ["쓰레기통", "axlat qutisi", "🗑️", "buyum"],
    // 👕 kiyim
    ["모자", "shlyapa", "🧢", "kiyim"], ["티셔츠", "futbolka", "👕", "kiyim"], ["바지", "shim", "👖", "kiyim"], ["치마", "yubka", "👗", "kiyim"],
    ["양말", "paypoq", "🧦", "kiyim"], ["운동화", "krossovka", "👟", "kiyim"], ["코트", "palto", "🧥", "kiyim"], ["넥타이", "galstuk", "👔", "kiyim"],
    // 🍚 ovqat
    ["밥", "guruch oshi", "🍚", "ovqat"], ["빵", "non", "🍞", "ovqat"], ["라면", "ramen", "🍜", "ovqat"], ["우유", "sut", "🥛", "ovqat"],
    ["커피", "qahva", "☕", "ovqat"], ["물", "suv", "💧", "ovqat"], ["계란", "tuxum", "🥚", "ovqat"], ["고기", "go'sht", "🥩", "ovqat"],
    ["생선", "baliq (ovqat)", "🐟", "ovqat"], ["김치", "kimchi", "🥬", "ovqat"], ["케이크", "tort", "🍰", "ovqat"], ["주스", "sharbat", "🧃", "ovqat"],
    ["사과", "olma", "🍎", "ovqat"], ["바나나", "banan", "🍌", "ovqat"], ["포도", "uzum", "🍇", "ovqat"], ["수박", "tarvuz", "🍉", "ovqat"],
    ["딸기", "qulupnay", "🍓", "ovqat"], ["감자", "kartoshka", "🥔", "ovqat"], ["당근", "sabzi", "🥕", "ovqat"], ["양파", "piyoz", "🧅", "ovqat"],
    ["고추", "qalampir", "🌶️", "ovqat"], ["옥수수", "makkajo'xori", "🌽", "ovqat"], ["버섯", "qo'ziqorin", "🍄", "ovqat"], ["소금", "tuz", "🧂", "ovqat"],
    // 🚌 transport
    ["버스", "avtobus", "🚌", "transport"], ["택시", "taksi", "🚕", "transport"], ["지하철", "metro", "🚇", "transport"], ["기차", "poyezd", "🚆", "transport"],
    ["비행기", "samolyot", "✈️", "transport"], ["배", "kema", "🚢", "transport"], ["자전거", "velosiped", "🚲", "transport"], ["오토바이", "mototsikl", "🏍️", "transport"],
    ["트럭", "yuk mashinasi", "🚚", "transport"], ["자동차", "avtomobil", "🚗", "transport"], ["구급차", "tez yordam mashinasi", "🚑", "transport"], ["소방차", "o't o'chirish mashinasi", "🚒", "transport"],
    ["지게차", "yuklagich (forklift)", "🏗️", "transport"], ["트랙터", "traktor", "🚜", "transport"],
    // 🏥 joylar
    ["병원", "kasalxona", "🏥", "joy"], ["은행", "bank", "🏦", "joy"], ["우체국", "pochta", "🏤", "joy"], ["학교", "maktab", "🏫", "joy"],
    ["공장", "zavod", "🏭", "joy"], ["집", "uy", "🏠", "joy"], ["호텔", "mehmonxona", "🏨", "joy"], ["편의점", "do'kon (24 soat)", "🏪", "joy"],
    ["교회", "cherkov", "⛪", "joy"], ["공항", "aeroport", "🛫", "joy"], ["바다", "dengiz", "🌊", "joy"], ["산", "tog'", "⛰️", "joy"],
    ["공원", "bog' (park)", "🏞️", "joy"], ["주유소", "yoqilg'i quyish shoxobchasi", "⛽", "joy"], ["시장", "bozor", "🛒", "joy"],
    // ☀️ ob-havo
    ["비", "yomg'ir", "🌧️", "obhavo"], ["눈", "qor", "❄️", "obhavo"], ["해", "quyosh", "☀️", "obhavo"], ["구름", "bulut", "☁️", "obhavo"],
    ["바람", "shamol", "🌬️", "obhavo"], ["번개", "chaqmoq", "⚡", "obhavo"], ["무지개", "kamalak", "🌈", "obhavo"], ["달", "oy", "🌙", "obhavo"],
    // 🐄 hayvon (qishloq xo'jaligi, baliqchilik)
    ["소", "sigir", "🐄", "hayvon"], ["돼지", "cho'chqa", "🐖", "hayvon"], ["닭", "tovuq", "🐔", "hayvon"], ["말", "ot", "🐎", "hayvon"],
    ["양", "qo'y", "🐑", "hayvon"], ["개", "it", "🐕", "hayvon"], ["고양이", "mushuk", "🐈", "hayvon"], ["새", "qush", "🐦", "hayvon"],
    ["물고기", "baliq", "🐠", "hayvon"], ["새우", "krevetka", "🦐", "hayvon"], ["게", "qisqichbaqa", "🦀", "hayvon"], ["오징어", "kalmar", "🦑", "hayvon"],
    // 🧍 tana
    ["머리", "bosh", "🧠", "tana"], ["눈", "ko'z", "👁️", "tana"], ["귀", "quloq", "👂", "tana"], ["코", "burun", "👃", "tana"],
    ["입", "og'iz", "👄", "tana"], ["이", "tish", "🦷", "tana"], ["손", "qo'l (kaft)", "✋", "tana"], ["발", "oyoq (panja)", "🦶", "tana"],
    ["다리", "oyoq", "🦵", "tana"], ["팔", "qo'l", "💪", "tana"], ["뼈", "suyak", "🦴", "tana"], ["심장", "yurak", "🫀", "tana"],
    // 👷 kasb
    ["의사", "shifokor", "🧑‍⚕️", "kasb"], ["경찰", "politsiyachi", "👮", "kasb"], ["요리사", "oshpaz", "🧑‍🍳", "kasb"], ["농부", "dehqon", "🧑‍🌾", "kasb"],
    ["학생", "talaba", "🧑‍🎓", "kasb"], ["선생님", "o'qituvchi", "🧑‍🏫", "kasb"], ["소방관", "o't o'chiruvchi", "🧑‍🚒", "kasb"], ["기술자", "texnik", "🧑‍🔧", "kasb"],
    ["회사원", "ofis xodimi", "🧑‍💼", "kasb"], ["운전기사", "haydovchi", "🧑‍✈️", "kasb"],
    // 🎯 harakat (fe'l)
    ["자다", "uxlamoq", "😴", "harakat"], ["먹다", "yemoq", "🍽️", "harakat"], ["마시다", "ichmoq", "🥤", "harakat"], ["달리다", "yugurmoq", "🏃", "harakat"],
    ["걷다", "yurmoq", "🚶", "harakat"], ["수영하다", "suzmoq", "🏊", "harakat"], ["노래하다", "qo'shiq aytmoq", "🎤", "harakat"], ["요리하다", "ovqat pishirmoq", "🍳", "harakat"],
    ["청소하다", "tozalamoq", "🧹", "harakat"], ["씻다", "yuvinmoq", "🚿", "harakat"], ["읽다", "o'qimoq", "📖", "harakat"], ["쓰다", "yozmoq", "✍️", "harakat"],
    ["전화하다", "qo'ng'iroq qilmoq", "📞", "harakat"], ["운전하다", "mashina haydamoq", "🚘", "harakat"], ["쇼핑하다", "xarid qilmoq", "🛍️", "harakat"], ["아프다", "og'rimoq, kasal bo'lmoq", "🤒", "harakat"],
  ];
  const WORDS = W.map(([ko, uz, pic, cat]) => ({ ko, uz, pic, cat }));

  // 🚧 Ishxona va jamoat belgilari: [koreyscha matn, ma'nosi (koreyscha), o'zbekcha, rang, belgi]
  const SIGNS = [
    ["금연", "담배를 피우면 안 됩니다.", "Chekish mumkin emas", "ban", "🚬"],
    ["출입금지", "들어가면 안 됩니다.", "Kirish taqiqlanadi", "ban", "🚷"],
    ["화기엄금", "불을 사용하면 안 됩니다.", "Olov ishlatish taqiqlanadi", "ban", "🔥"],
    ["사진 촬영 금지", "사진을 찍으면 안 됩니다.", "Suratga olish mumkin emas", "ban", "📷"],
    ["음식물 반입 금지", "음식을 가지고 들어가면 안 됩니다.", "Ovqat olib kirish mumkin emas", "ban", "🍔"],
    ["휴대폰 사용 금지", "휴대폰을 쓰면 안 됩니다.", "Telefondan foydalanish mumkin emas", "ban", "📱"],
    ["주차 금지", "차를 세우면 안 됩니다.", "To'xtab turish (parkovka) mumkin emas", "ban", "🅿️"],
    ["안전모 착용", "안전모를 꼭 써야 합니다.", "Himoya kaskasini kiyish shart", "must", "⛑️"],
    ["보안경 착용", "보안경을 꼭 써야 합니다.", "Himoya ko'zoynagini taqish shart", "must", "🥽"],
    ["안전화 착용", "안전화를 꼭 신어야 합니다.", "Himoya poyabzalini kiyish shart", "must", "🥾"],
    ["장갑 착용", "장갑을 꼭 껴야 합니다.", "Qo'lqop kiyish shart", "must", "🧤"],
    ["마스크 착용", "마스크를 꼭 써야 합니다.", "Niqob taqish shart", "must", "😷"],
    ["손을 씻으세요", "손을 깨끗이 씻어야 합니다.", "Qo'lni yuving", "must", "🧼"],
    ["고압 전기 위험", "전기에 감전될 수 있습니다.", "Yuqori kuchlanish xavfi", "warn", "⚡"],
    ["미끄럼 주의", "바닥이 미끄러우니 조심하십시오.", "Sirpanchiq, ehtiyot bo'ling", "warn", "🚶"],
    ["낙하물 주의", "위에서 물건이 떨어질 수 있습니다.", "Yuqoridan buyum tushishi mumkin", "warn", "📦"],
    ["손 조심", "기계에 손이 끼일 수 있습니다.", "Qo'lingizga ehtiyot bo'ling", "warn", "✋"],
    ["지게차 주의", "지게차가 다니니 조심하십시오.", "Yuklagich yuradi, ehtiyot bo'ling", "warn", "🏗️"],
    ["독극물 경고", "몸에 해로운 물질이 있습니다.", "Zaharli modda", "warn", "☠️"],
    ["비상구", "위급할 때 이곳으로 나가십시오.", "Favqulodda chiqish yo'li", "info", "🏃"],
    ["화장실", "화장실이 있는 곳입니다.", "Hojatxona", "info", "🚻"],
    ["엘리베이터", "엘리베이터를 타는 곳입니다.", "Lift", "info", "🛗"],
    ["응급처치", "다쳤을 때 치료를 받는 곳입니다.", "Birinchi yordam", "info", "⛑️"],
    ["재활용", "쓰레기를 나누어서 버리십시오.", "Qayta ishlash (chiqindini ajratish)", "info", "♻️"],
  ].map(([ko, mean, uz, kind, pic]) => ({ ko, mean, uz, kind, pic }));

  // 👂 Talaffuzi o'xshash so'zlar (tinglashning eng ko'p adashtiradigan joyi)
  const PAIRS = [
    ["불", "풀", "뿔", "olov / o't (o'simlik) / shox"], ["달", "탈", "딸", "oy / niqob / qiz (farzand)"], ["방", "빵", "망", "xona / non / to'r"],
    ["자다", "차다", "짜다", "uxlamoq / sovuq / sho'r"], ["굴", "꿀", "귤", "ustritsa / asal / mandarin"], ["비", "피", "이", "yomg'ir / qon / tish"],
    ["가다", "까다", "하다", "bormoq / archmoq / qilmoq"], ["사다", "싸다", "자다", "sotib olmoq / arzon / uxlamoq"], ["발", "팔", "말", "oyoq / qo'l / ot·so'z"],
    ["공", "콩", "곰", "to'p / loviya / ayiq"], ["대", "때", "배", "dona / payt / kema·nok·qorin"], ["살", "쌀", "잘", "et / guruch / yaxshi"],
    ["그림", "기름", "구름", "rasm / yog' / bulut"], ["의자", "이자", "여자", "stul / foiz (bank) / ayol"], ["일", "이", "칠", "bir / ikki / yetti"],
    ["십", "집", "칩", "o'n / uy / chip"], ["문", "물", "무", "eshik / suv / turp"], ["감", "강", "간", "xurmo / daryo / jigar"],
    ["손", "산", "선", "qo'l / tog' / chiziq"], ["밤", "방", "반", "tun / xona / yarim"], ["시장", "사장", "시작", "bozor / boshliq / boshlanish"],
    ["주사", "주소", "주스", "ukol / manzil / sharbat"], ["창문", "참문", "청문", "deraza / – / –"],
  ].filter((p) => p[3].split(" / ").every((x) => x !== "–"));

  // 🔢 son, narx, vaqt — tinglash va o'qish uchun
  const SINO = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
  function sino(n) {
    if (n === 0) return "영";
    let s = "";
    const units = [[100000000, "억"], [10000, "만"], [1000, "천"], [100, "백"], [10, "십"]];
    for (const [u, name] of units) {
      const q = Math.floor(n / u);
      if (q) { s += (q === 1 && u !== 100000000 ? "" : (u >= 10000 ? sino(q) : SINO[q])) + name; n %= u; }
    }
    if (n) s += SINO[n];
    return s;
  }
  const NAT = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두"];
  const won = (n) => sino(n) + " 원";
  const time = (h, m) => NAT[h] + " 시" + (m ? " " + (m === 30 ? "반" : sino(m) + " 분") : "");
  const MON = ["", "일월", "이월", "삼월", "사월", "오월", "유월", "칠월", "팔월", "구월", "시월", "십일월", "십이월"];
  const date = (mo, d) => MON[mo] + " " + sino(d) + " 일";
  const PRICES = [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000, 8000, 9000, 10000, 12000, 15000, 20000, 25000, 30000, 50000];
  const TIMES = []; for (let h = 1; h <= 12; h++) for (const m of [0, 30]) TIMES.push([h, m]); TIMES.push([7, 10], [8, 15], [9, 40], [6, 50]);
  const DATES = [[1, 1], [3, 15], [5, 5], [6, 25], [8, 15], [10, 9], [12, 25], [4, 20], [7, 7], [9, 30], [11, 11], [2, 14]];

  // 📋 EPS-TOPIK savol turlari (rasmiy ochiq savollar bankining bo'limlari asosida) va ishlash strategiyasi
  const TYPES = [
    { id: "r_pic", sec: "r", ko: "그림을 보고 알맞은 단어 고르기", uz: "Rasmga mos so'zni tanlash", share: "o'qishning boshi, 4–6 savol",
      how: ["Avval rasmga qarang va o'zbekcha nomini o'ylang.", "Keyin variantlardan shu ma'nodagi koreyscha so'zni toping.", "Bir xil kategoriyadagi so'zlar (masalan, hammasi asbob) beriladi — birinchi bo'g'inga e'tibor bering."],
      trap: "Variantlar bir guruhdan: 망치/못/톱/삽. So'zni yarim bilish yetmaydi.", drill: "pic" },
    { id: "r_sign", sec: "r", ko: "표지를 보고 맞는 설명 고르기", uz: "Belgi (표지) ma'nosini tanlash", share: "2–4 savol",
      how: ["금지 = taqiqlanadi (qizil doira), 착용 = kiyish shart (ko'k doira), 주의/위험 = ehtiyot bo'ling (sariq uchburchak).", "Javobda -(으)면 안 됩니다 → taqiq, -아/어야 합니다 → majburiyat.", "Belgidagi kalit so'zni variantdan qidiring."],
      trap: "Taqiq va majburiyatni adashtirish: 써야 합니다 ≠ 쓰면 안 됩니다.", drill: "sign" },
    { id: "r_blank", sec: "r", ko: "빈칸에 알맞은 것 고르기", uz: "Bo'sh joyga mos so'z/grammatika", share: "4–6 savol",
      how: ["Gapni to'liq o'qing, bo'sh joydan oldingi va keyingi so'zga qarang.", "Zamon belgilari: 어제 → -았/었, 내일 → -(으)ㄹ 거예요.", "Bog'lovchi ma'nosi: sabab -아서/어서, -(으)니까; qarama-qarshi -지만."],
      trap: "Ma'nosi to'g'ri, lekin grammatik shakli noto'g'ri variant.", drill: "blank" },
    { id: "r_text", sec: "r", ko: "글을 읽고 질문에 답하기", uz: "Matn (e'lon, xabar, qoida) o'qib javob berish", share: "6–8 savol",
      how: ["Avval SAVOLni o'qing, keyin matnni — nimani qidirishni bilasiz.", "Sana, vaqt, joy, narx kabi raqamlarni belgilang.", "'같은 것' = matnga mos variant; '다른 것' = mos kelmaydigani."],
      trap: "Matndagi so'z variantda bor, lekin ma'nosi teskari.", drill: "text" },
    { id: "l_pic", sec: "l", ko: "듣고 알맞은 그림 고르기", uz: "Eshitib mos rasmni tanlash", share: "tinglashning boshi, 4–6 savol",
      how: ["Yozuv boshlanishidan oldin 4 rasmni ko'rib, har birining nomini ichingizda ayting.", "Ikki marta eshittiriladi: birinchisida tanlang, ikkinchisida tekshiring.", "Rasmlar orasidagi farqni toping (kim? nima qilyapti? qayerda?)."],
      trap: "Rasmlar bir-biriga o'xshash, farq bitta tafsilotda.", drill: "lpic" },
    { id: "l_sound", sec: "l", ko: "들은 단어 고르기 (발음)", uz: "Eshitilgan so'zni tanlash (talaffuz)", share: "2–4 savol",
      how: ["ㄱ/ㅋ/ㄲ, ㄷ/ㅌ/ㄸ, ㅂ/ㅍ/ㅃ, ㅈ/ㅊ/ㅉ juftlarini farqlashni mashq qiling.", "Kuchli undosh (ㅋ ㅌ ㅍ ㅊ) havo bilan, qattiq (ㄲ ㄸ ㅃ ㅉ) tarang va havosiz.", "Batchim ㄴ/ㅇ/ㅁ — so'z oxirini diqqat bilan eshiting."],
      trap: "불/풀/뿔 kabi bir harf bilan farq qiladigan so'zlar.", drill: "sound" },
    { id: "l_num", sec: "l", ko: "숫자·시간·가격 듣기", uz: "Son, vaqt, narx, sanani eshitish", share: "2–4 savol",
      how: ["Soat koreyscha sonda (한 시, 두 시), daqiqa xitoycha sonda (삼십 분).", "Narx xitoycha sonda: 천 = 1000, 만 = 10 000 (만 ni 'o'n ming' deb eslang).", "반 = yarim (두 시 반 = 2:30)."],
      trap: "만 va 천 ni adashtirish: 만 오천 원 = 15 000.", drill: "num" },
    { id: "l_qa", sec: "l", ko: "질문을 듣고 알맞은 대답 고르기", uz: "Savolni eshitib mos javobni tanlash", share: "4–6 savol",
      how: ["Savol so'zini ushlang: 어디 (qayer), 언제 (qachon), 누구 (kim), 뭐 (nima), 얼마 (qancha), 왜 (nega).", "Ha/yo'q savoliga 네/아니요 bilan boshlanadigan javob.", "Javob savoldagi fe'l bilan bir xil zamonda bo'ladi."],
      trap: "Savoldagi so'z takrorlangan, lekin savolga javob bermaydigan variant.", drill: "qa" },
    { id: "l_talk", sec: "l", ko: "대화·이야기를 듣고 질문에 답하기", uz: "Dialog yoki hikoyani eshitib javob berish", share: "6–8 savol",
      how: ["Yozuvdan OLDIN savol va variantlarni o'qing.", "Kim gapirayapti (남자/여자), qayerda, nima qilmoqchi — shu uchtasini ushlang.", "Oxirgi gap ko'pincha javob: 'Unda … 할게요'."],
      trap: "Dialogda avval aytilgan, keyin o'zgartirilgan reja.", drill: "talk" },
  ];

  // Hangul → lotin (taxminiy, boshlovchi uchun)
  const IN = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
  const MD = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"];
  const FN = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t", "ng", "t", "t", "k", "t", "p", "t"];
  function rom(s) {
    return String(s).replace(/[가-힣]/g, (c) => { const x = c.charCodeAt(0) - 0xac00; return IN[Math.floor(x / 588)] + MD[Math.floor((x % 588) / 28)] + FN[x % 28]; });
  }

  g.EPSD = { WORDS, SIGNS, PAIRS, TYPES, sino, won, time, date, PRICES, TIMES, DATES, NAT, rom };
})(typeof window !== "undefined" ? window : globalThis);
