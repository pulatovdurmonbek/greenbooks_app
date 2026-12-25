// Oddiy lug'at: mavzular bo'yicha, 11 tilda. Ustunlar: uz|en|ko|ru|de|es|fr|it|tr|ar|zh|ja|rasm
(function (g) {
  const L = ["uz", "en", "ko", "ru", "de", "es", "fr", "it", "tr", "ar", "zh", "ja", "pic"];
  const T = {
    kundalik: ["💬", "Kundalik", `salom|hello|안녕|привет|hallo|hola|bonjour|ciao|merhaba|مرحبا|你好|こんにちは|👋
rahmat|thanks|감사|спасибо|danke|gracias|merci|grazie|teşekkürler|شكرا|谢谢|ありがとう|🙏
ha|yes|네|да|ja|sí|oui|sì|evet|نعم|是|はい|✅
yo‘q|no|아니요|нет|nein|no|non|no|hayır|لا|不|いいえ|❌
do‘st|friend|친구|друг|Freund|amigo|ami|amico|arkadaş|صديق|朋友|友達|🧑‍🤝‍🧑
ism|name|이름|имя|Name|nombre|nom|nome|isim|اسم|名字|名前|📛
savol|question|질문|вопрос|Frage|pregunta|question|domanda|soru|سؤال|问题|質問|❓
javob|answer|대답|ответ|Antwort|respuesta|réponse|risposta|cevap|جواب|回答|答え|💡
bugun|today|오늘|сегодня|heute|hoy|aujourd’hui|oggi|bugün|اليوم|今天|今日|📅
ertaga|tomorrow|내일|завтра|morgen|mañana|demain|domani|yarın|غدا|明天|明日|⏭️`],
    ovqat: ["🍎", "Ovqat", `non|bread|빵|хлеб|Brot|pan|pain|pane|ekmek|خبز|面包|パン|🍞
suv|water|물|вода|Wasser|agua|eau|acqua|su|ماء|水|水|💧
sut|milk|우유|молоко|Milch|leche|lait|latte|süt|حليب|牛奶|牛乳|🥛
go‘sht|meat|고기|мясо|Fleisch|carne|viande|carne|et|لحم|肉|肉|🥩
guruch|rice|쌀|рис|Reis|arroz|riz|riso|pirinç|أرز|米饭|米|🍚
olma|apple|사과|яблоко|Apfel|manzana|pomme|mela|elma|تفاحة|苹果|りんご|🍎
tuxum|egg|계란|яйцо|Ei|huevo|œuf|uovo|yumurta|بيضة|鸡蛋|卵|🥚
baliq|fish|생선|рыба|Fisch|pescado|poisson|pesce|balık|سمك|鱼|魚|🐟
choy|tea|차|чай|Tee|té|thé|tè|çay|شاي|茶|お茶|🍵
tuz|salt|소금|соль|Salz|sal|sel|sale|tuz|ملح|盐|塩|🧂`],
    uy: ["🏠", "Uy", `uy|house|집|дом|Haus|casa|maison|casa|ev|بيت|房子|家|🏠
eshik|door|문|дверь|Tür|puerta|porte|porta|kapı|باب|门|ドア|🚪
deraza|window|창문|окно|Fenster|ventana|fenêtre|finestra|pencere|نافذة|窗户|窓|🪟
stol|table|책상|стол|Tisch|mesa|table|tavolo|masa|طاولة|桌子|机|🍽️
stul|chair|의자|стул|Stuhl|silla|chaise|sedia|sandalye|كرسي|椅子|椅子|🪑
karavot|bed|침대|кровать|Bett|cama|lit|letto|yatak|سرير|床|ベッド|🛏️
kalit|key|열쇠|ключ|Schlüssel|llave|clé|chiave|anahtar|مفتاح|钥匙|鍵|🔑
oshxona|kitchen|부엌|кухня|Küche|cocina|cuisine|cucina|mutfak|مطبخ|厨房|台所|🍳
soat|clock|시계|часы|Uhr|reloj|horloge|orologio|saat|ساعة|钟|時計|🕰️
kitob|book|책|книга|Buch|libro|livre|libro|kitap|كتاب|书|本|📕`],
    oila: ["👨‍👩‍👧", "Oila va odamlar", `ona|mother|어머니|мать|Mutter|madre|mère|madre|anne|أم|妈妈|母|👩
ota|father|아버지|отец|Vater|padre|père|padre|baba|أب|爸爸|父|👨
aka|brother|형|брат|Bruder|hermano|frère|fratello|ağabey|أخ|哥哥|兄|👦
opa|sister|누나|сестра|Schwester|hermana|sœur|sorella|abla|أخت|姐姐|姉|👧
bola|child|아이|ребёнок|Kind|niño|enfant|bambino|çocuk|طفل|孩子|子供|🧒
bobo|grandfather|할아버지|дедушка|Großvater|abuelo|grand-père|nonno|dede|جد|爷爷|祖父|👴
buvi|grandmother|할머니|бабушка|Großmutter|abuela|grand-mère|nonna|büyükanne|جدة|奶奶|祖母|👵
ustoz|teacher|선생님|учитель|Lehrer|profesor|professeur|insegnante|öğretmen|معلم|老师|先生|👩‍🏫
shifokor|doctor|의사|врач|Arzt|médico|médecin|medico|doktor|طبيب|医生|医者|🧑‍⚕️
odam|person|사람|человек|Mensch|persona|personne|persona|insan|شخص|人|人|🧍`],
    shahar: ["🚌", "Shahar va yo‘l", `ko‘cha|street|거리|улица|Straße|calle|rue|strada|sokak|شارع|街道|通り|🛣️
avtobus|bus|버스|автобус|Bus|autobús|bus|autobus|otobüs|حافلة|公共汽车|バス|🚌
poyezd|train|기차|поезд|Zug|tren|train|treno|tren|قطار|火车|電車|🚆
samolyot|airplane|비행기|самолёт|Flugzeug|avión|avion|aereo|uçak|طائرة|飞机|飛行機|✈️
mashina|car|자동차|машина|Auto|coche|voiture|macchina|araba|سيارة|汽车|車|🚗
bank|bank|은행|банк|Bank|banco|banque|banca|banka|بنك|银行|銀行|🏦
do‘kon|shop|가게|магазин|Laden|tienda|magasin|negozio|dükkan|متجر|商店|店|🏪
kasalxona|hospital|병원|больница|Krankenhaus|hospital|hôpital|ospedale|hastane|مستشفى|医院|病院|🏥
maktab|school|학교|школа|Schule|escuela|école|scuola|okul|مدرسة|学校|学校|🏫
bozor|market|시장|рынок|Markt|mercado|marché|mercato|pazar|سوق|市场|市場|🛒`],
    ish: ["🛠️", "Ish", `ish|work|일|работа|Arbeit|trabajo|travail|lavoro|iş|عمل|工作|仕事|💼
pul|money|돈|деньги|Geld|dinero|argent|soldi|para|مال|钱|お金|💵
zavod|factory|공장|завод|Fabrik|fábrica|usine|fabbrica|fabrika|مصنع|工厂|工場|🏭
ishchi|worker|노동자|рабочий|Arbeiter|trabajador|ouvrier|operaio|işçi|عامل|工人|労働者|👷
bolg‘a|hammer|망치|молоток|Hammer|martillo|marteau|martello|çekiç|مطرقة|锤子|金槌|🔨
qo‘lqop|gloves|장갑|перчатки|Handschuhe|guantes|gants|guanti|eldiven|قفازات|手套|手袋|🧤
xavf|danger|위험|опасность|Gefahr|peligro|danger|pericolo|tehlike|خطر|危险|危険|⚠️
dam|rest|휴식|отдых|Pause|descanso|repos|riposo|dinlenme|راحة|休息|休憩|😌
kompyuter|computer|컴퓨터|компьютер|Computer|ordenador|ordinateur|computer|bilgisayar|حاسوب|电脑|パソコン|💻
telefon|phone|전화|телефон|Telefon|teléfono|téléphone|telefono|telefon|هاتف|电话|電話|📱`],
    tana: ["🖐️", "Tana", `bosh|head|머리|голова|Kopf|cabeza|tête|testa|baş|رأس|头|頭|🙂
ko‘z|eye|눈|глаз|Auge|ojo|œil|occhio|göz|عين|眼睛|目|👁️
quloq|ear|귀|ухо|Ohr|oreja|oreille|orecchio|kulak|أذن|耳朵|耳|👂
burun|nose|코|нос|Nase|nariz|nez|naso|burun|أنف|鼻子|鼻|👃
og‘iz|mouth|입|рот|Mund|boca|bouche|bocca|ağız|فم|嘴|口|👄
qo‘l|hand|손|рука|Hand|mano|main|mano|el|يد|手|手|✋
oyoq|foot|발|нога|Fuß|pie|pied|piede|ayak|قدم|脚|足|🦶
tish|tooth|이|зуб|Zahn|diente|dent|dente|diş|سن|牙齿|歯|🦷
yurak|heart|심장|сердце|Herz|corazón|cœur|cuore|kalp|قلب|心脏|心臓|❤️
soch|hair|머리카락|волосы|Haare|pelo|cheveux|capelli|saç|شعر|头发|髪|💇`],
    sifat: ["🎨", "Sifatlar", `katta|big|크다|большой|groß|grande|grand|grande|büyük|كبير|大|大きい|🐘
kichik|small|작다|маленький|klein|pequeño|petit|piccolo|küçük|صغير|小|小さい|🐁
yaxshi|good|좋다|хороший|gut|bueno|bon|buono|iyi|جيد|好|良い|👍
yomon|bad|나쁘다|плохой|schlecht|malo|mauvais|cattivo|kötü|سيئ|坏|悪い|👎
issiq|hot|덥다|горячий|heiß|caliente|chaud|caldo|sıcak|حار|热|暑い|🔥
sovuq|cold|춥다|холодный|kalt|frío|froid|freddo|soğuk|بارد|冷|寒い|❄️
yangi|new|새롭다|новый|neu|nuevo|nouveau|nuovo|yeni|جديد|新|新しい|🆕
qimmat|expensive|비싸다|дорогой|teuer|caro|cher|caro|pahalı|غال|贵|高い|💎
arzon|cheap|싸다|дешёвый|billig|barato|bon marché|economico|ucuz|رخيص|便宜|安い|🏷️
chiroyli|beautiful|예쁘다|красивый|schön|hermoso|beau|bello|güzel|جميل|漂亮|美しい|🌹`],
    fel: ["🏃", "Harakatlar", `bormoq|to go|가다|идти|gehen|ir|aller|andare|gitmek|ذهب|去|行く|🚶
kelmoq|to come|오다|приходить|kommen|venir|venir|venire|gelmek|جاء|来|来る|🔙
yemoq|to eat|먹다|есть|essen|comer|manger|mangiare|yemek|أكل|吃|食べる|🍴
ichmoq|to drink|마시다|пить|trinken|beber|boire|bere|içmek|شرب|喝|飲む|🥤
uxlamoq|to sleep|자다|спать|schlafen|dormir|dormir|dormire|uyumak|نام|睡觉|寝る|😴
o‘qimoq|to read|읽다|читать|lesen|leer|lire|leggere|okumak|قرأ|读|読む|📖
yozmoq|to write|쓰다|писать|schreiben|escribir|écrire|scrivere|yazmak|كتب|写|書く|✍️
gapirmoq|to speak|말하다|говорить|sprechen|hablar|parler|parlare|konuşmak|تكلم|说|話す|🗣️
ko‘rmoq|to see|보다|видеть|sehen|ver|voir|vedere|görmek|رأى|看|見る|👀
sotib olmoq|to buy|사다|покупать|kaufen|comprar|acheter|comprare|almak|اشترى|买|買う|🛍️`],
  };
  // Imtihon yo'nalishlari: so'z|o'qilishi|ma'nosi
  const X = {
    topik1: ["ko", "📗", "TOPIK I (1–2-daraja)", `시간|sigan|vaqt;날씨|nalssi|ob-havo;가족|gajok|oila;생일|saengil|tug‘ilgan kun;주말|jumal|dam olish kunlari;여행|yeohaeng|sayohat;취미|chwimi|qiziqish (xobbi);운동|undong|sport;음악|eumak|musiqa;영화|yeonghwa|kino;사진|sajin|surat;편지|pyeonji|xat;선물|seonmul|sovg‘a;약속|yaksok|uchrashuv, va’da;방학|banghak|ta’til (o‘quv);숙제|sukje|uy vazifasi;시험|siheom|imtihon;도서관|doseogwan|kutubxona;우체국|ucheguk|pochta;약국|yakguk|dorixona;배우다|baeuda|o‘rganmoq;가르치다|gareuchida|o‘rgatmoq;만나다|mannada|uchrashmoq;기다리다|gidarida|kutmoq;시작하다|sijakhada|boshlamoq;끝나다|kkeunnada|tugamoq;빌리다|billida|qarzga olmoq;찾다|chatda|qidirmoq;쉽다|swipda|oson;어렵다|eoryeopda|qiyin;가볍다|gabyeopda|yengil;무겁다|mugeopda|og‘ir`],
    topik2: ["ko", "📘", "TOPIK II (3–6-daraja)", `환경|hwangyeong|atrof-muhit;경제|gyeongje|iqtisod;사회|sahoe|jamiyat;문화|munhwa|madaniyat;정부|jeongbu|hukumat;기술|gisul|texnologiya;교육|gyoyuk|ta’lim;영향|yeonghyang|ta’sir;원인|wonin|sabab;결과|gyeolgwa|natija;문제점|munjejeom|muammoli jihat;해결|haegyeol|hal qilish;변화|byeonhwa|o‘zgarish;발전|baljeon|rivojlanish;증가|jeungga|ko‘payish;감소|gamso|kamayish;소비자|sobija|iste’molchi;기업|gieop|korxona;조사|josa|tadqiqot, so‘rov;의견|uigyeon|fikr;경쟁|gyeongjaeng|raqobat;성공|seonggong|muvaffaqiyat;실패|silpae|muvaffaqiyatsizlik;책임|chaegim|mas’uliyat;건강|geongang|sog‘liq;습관|seupgwan|odat;노력|noryeok|harakat, urinish;기회|gihoe|imkoniyat;참여|chamyeo|ishtirok;필요하다|piryohada|kerak bo‘lmoq;중요하다|jungyohada|muhim;다양하다|dayanghada|xilma-xil`],
    ielts: ["en", "🎓", "IELTS so‘zlari", `environment||atrof-muhit;increase||ko‘paymoq;decrease||kamaymoq;advantage||afzallik;disadvantage||kamchilik;research||tadqiqot;evidence||dalil;government||hukumat;society||jamiyat;education||ta’lim;development||rivojlanish;influence||ta’sir;solution||yechim;opportunity||imkoniyat;experience||tajriba;knowledge||bilim;benefit||foyda;purpose||maqsad;require||talab qilmoq;improve||yaxshilamoq;compare||taqqoslamoq;significant||sezilarli;necessary||zarur;reliable||ishonchli;population||aholi;pollution||ifloslanish;employment||bandlik, ish;community||jamoa;challenge||qiyin sinov;achieve||erishmoq;consider||o‘ylab ko‘rmoq;consequence||oqibat`],
  };
  const exams = Object.entries(X).map(([id, [lang, ic, uz, body]]) => ({ id, lang, ic, uz, words: body.split(";").map((r) => { const [t, r2, m] = r.trim().split("|"); return { t, r: r2, m }; }) }));
  const topics = Object.entries(T).map(([id, [ic, uz, body]]) => ({ id, ic, uz, rows: body.split("\n").map((r) => Object.fromEntries(r.trim().split("|").map((v, i) => [L[i], v]))) }));
  /** lang tilidagi mavzu so'zlari: [{t, m, pic}] */
  g.LugatOddiy = { topics, exams, langs: { en: "Inglizcha", ko: "Koreyscha", ru: "Ruscha", de: "Nemischa", es: "Ispancha", fr: "Fransuzcha", it: "Italyancha", tr: "Turkcha", ar: "Arabcha", zh: "Xitoycha", ja: "Yaponcha" },
    words: (id, lang, to = "uz") => topics.find((x) => x.id === id).rows.map((r) => ({ t: r[lang], m: r[to === lang || !r[to] ? "uz" : to], pic: r.pic })), has: (lang) => L.includes(lang) && lang !== "uz" && lang !== "pic" };
})(window);
