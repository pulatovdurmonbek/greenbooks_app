'use strict';{
const API='https://zupzvekirthvknydjjga.supabase.co/functions/v1/greenbooks/site',BOT='https://t.me/green_books_bot';
const L={
uz:{n1:'Dizaynlar',n2:'Qanday ishlaydi',n3:'Narxlar',login:'Kirish',h1:'Mavzuni yozing, taqdimot o‘zi harakatga keladi',sub:'GreenBooks matnni yozadi, rasmlarni chizadi va slaydlarni kinodagidek jonlantiradi. Natija: 4K PowerPoint fayl.',ph:'Mavzu, masalan: Koinot sirlari',go:'Yasash',open:'Shu dizaynni ochish',match:n=>`Mavzuga mos dizayn: ${n}`,auto:'Dizaynni mavzuga qarab o‘zimiz tanlaymiz.',
c1:'110 ta dizayn, har birining videosi bor',c2:'Kartani bosing va slaydlar qanday harakatlanishini ko‘ring. Har birining o‘z raqami bor: raqamni Telegram botga yozib yuborsangiz ham o‘sha dizayn ochiladi. Videodagi matnlar namuna.',find:'Nomi yoki raqami',none:'Bunday dizayn topilmadi. Boshqa so‘z yozing yoki «Hammasi»ni tanlang.',more:n=>`Yana ${n} ta dizaynni ko‘rsatish`,soon:'Tez orada',
w0:'Uch qadamda tayyor',w1:'Dizaynni tanlang',w1b:'Videosini ko‘rib tanlaysiz yoki tanlashni bizga qoldirasiz: dizayn mavzuga qarab topiladi.',w2:'Mavzuni yozing',w2b:'8 dan 20 gacha slayd so‘rashingiz mumkin. Har slaydda 2–4 ta rasm bo‘ladi.',w3:'Faylni Telegramda oling',w3b:'Tayyor PowerPoint fayl GreenBooks botiga keladi. Uni PowerPoint’da ochib, matnini o‘zgartirsa ham bo‘ladi.',
f1:'Bir daqiqada tanishing',f2:'Taqdimot qanday yasalishi va tayyor slaydlar qanday ko‘rinishi. Videoda ovoz bor.',
p0:'Bitta obuna bilan katalogdagi dizaynlardan foydalaning',p1:'Dizaynlar alohida sotilmaydi: bitta obuna barcha ochiq dizaynlarni qamraydi.',p2:'To‘lov Telegram Stars orqali, Telegram ichida o‘tadi. Karta ma’lumotlari bu saytga kiritilmaydi. Obuna shu Telegram hisobingizga ulanadi va saytda ham, botda ham ishlaydi.',
days:n=>`${n} kun`,stars:'Stars',pro:['Kuniga 5 tagacha kino-taqdimot','Saytda va botda ishlaydi','Hujjatlar: konvertatsiya, referat, kurs ishi, xulosa'],prem:['Kuniga 10 tagacha kino-taqdimot','Pro tarifidagi hamma narsa','Ustoz AI: darslar, imtihon xonalari, o‘quv bo‘limi'],buy:n=>`${n} olish`,buytg:'Telegram botda olish',noprice:'Narxlarni hozir yuklab bo‘lmadi. Ularni botda ko‘ring.',seebot:'Botda narxlarni ko‘rish',
q0:'Ko‘p so‘raladigan savollar',faq:[['Slaydlar qaysi dasturda harakatlanadi?','PowerPoint 2019 va undan yangi versiyalarida yoki Microsoft 365 da, «Slayd-shou» rejimida. Eski versiyalarda va boshqa dasturlarda slaydlar ochiladi, lekin o‘tishlar oddiyroq bo‘lishi mumkin.'],['Matnni o‘zgartira olamanmi?','Ha. Bu oddiy PowerPoint fayl: sarlavha, matn va rasmlarni o‘zingiz almashtirasiz.'],['Matndagi ma’lumotlarga ishonsa bo‘ladimi?','Matnni sun’iy intellekt yozadi va u ba’zan sana, ism yoki faktda xato qiladi. Topshirishdan oldin tekshirib chiqing.'],['Sotib olganimdan keyin saytda qanday foydalanaman?','«Kirish» tugmasini bosing va Telegramda tasdiqlang. Shundan keyin mavzuni shu yerning o‘zida yozasiz, tayyor fayl Telegramga keladi.'],['Qaysi tillarda taqdimot yasaydi?','O‘zbek, rus va ingliz tillarida. Til saytda tanlangan tilga qarab olinadi.']],
ft:'Talabalar va o‘qituvchilar uchun taqdimot, hujjat va o‘quv yordamchisi.',bot:'Telegram botni ochish',
use:'Shu dizaynda yasash',tg:'Telegramda ochish',copy:'Havolani nusxalash',copied:'Nusxalandi',num:n=>`Dizayn raqami: ${n}. Botda tanlash uchun shu raqamni yozib yuboring`,soonx:'Bu dizayn hali foydalanuvchilar uchun ochilmagan. Videosini ko‘rishingiz mumkin.',
l1:'Telegram orqali kirish',l2:'Botda xuddi shu kod chiqadi. Kodlar bir xil bo‘lsa, «Tasdiqlash»ni bosing va shu sahifaga qayting.',l3:'Telegramda tasdiqlash',wait:'Tasdiqlashni kutyapmiz…',exp:'Kod eskirdi. Oynani yopib, qayta kiring.',err:'Serverga ulanib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.',busy:'Hozir so‘rovlar ko‘p. Bir daqiqadan keyin urinib ko‘ring.',
hi:n=>`Salom, ${n}`,t_free:'Obuna yo‘q',t_pro:'Pro',t_premium:'Premium',t_admin:'Admin',until:d=>`${d} gacha`,left:(a,b)=>`Bugun ${b} tadan ${a} tasi qoldi`,noj:'Hali taqdimot yo‘q. Mavzuni yozing, birinchisi shu yerda ko‘rinadi.',my:'Oxirgi taqdimotlar',s_queued:'Navbatda',s_running:'Yasalmoqda',s_done:'Telegramga yuborildi',s_failed:'Bajarilmadi',out:'Chiqish',newd:'Yangi taqdimot',
m1:'Yangi taqdimot',mt:'Mavzu',mn:'Slaydlar soni',md:'Dizayn',ma:'Mavzuga qarab o‘zi tanlansin',mk:'Taqdimotni yasash',mok:'Boshlandi. Tayyor fayl bir necha daqiqada Telegramga keladi.',mfree:'Taqdimot yasash uchun Pro yoki Premium obuna kerak.',toplans:'Tariflarni ko‘rish',
e_topic:'Mavzuni kamida 3 ta harf bilan yozing.',e_limit:'Bugungi limit tugadi. Ertaga yana yasay olasiz.',e_busy:'Oldingi taqdimotingiz hali tayyorlanmoqda. U tugagach, yangisini boshlang.',e_design:'Bu dizayn hali ochilmagan. Boshqasini tanlang.',e_start:'Hozir boshlab bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.',
b1:n=>`${n} obunasi`,b2:'To‘lov oynasi Telegramda ochiladi. To‘laganingizdan keyin obuna o‘zi yoqiladi.',b3:n=>`${n} Stars to‘lash`,b4:'To‘lovni kutyapmiz…',b5:'Obuna yoqildi. Endi taqdimot yasashingiz mumkin.',
cat:{all:'Hammasi',uni:'Har qanday mavzu',hum:'Tarix va adabiyot',art:'San’at',soc:'Jamiyat',law:'Huquq',biz:'Iqtisod va biznes',sci:'Tabiiy fanlar',med:'Tibbiyot va sport',tech:'Texnika va IT'}},
ru:{n1:'Дизайны',n2:'Как это работает',n3:'Цены',login:'Войти',h1:'Напишите тему, и презентация оживёт',sub:'GreenBooks напишет текст, нарисует изображения и оживит слайды, как в кино. Результат: файл PowerPoint в 4K.',ph:'Тема, например: Тайны космоса',go:'Создать',open:'Открыть этот дизайн',match:n=>`Подходящий дизайн: ${n}`,auto:'Дизайн подберём сами по теме.',
c1:'110 дизайнов, у каждого есть видео',c2:'Нажмите на карточку и посмотрите, как движутся слайды. У каждого дизайна свой номер: отправьте его в Telegram-бот, и откроется именно он. Тексты в видео показаны для примера.',find:'Название или номер',none:'Такого дизайна нет. Введите другое слово или выберите «Все».',more:n=>`Показать ещё ${n}`,soon:'Скоро',
w0:'Готово за три шага',w1:'Выберите дизайн',w1b:'Посмотрите видео и выберите сами или доверьте выбор нам: дизайн подбирается по теме.',w2:'Напишите тему',w2b:'Можно заказать от 8 до 20 слайдов. На каждом слайде 2–4 изображения.',w3:'Получите файл в Telegram',w3b:'Готовый файл PowerPoint придёт в бот GreenBooks. Текст в нём можно изменить.',
f1:'Знакомство за минуту',f2:'Как создаётся презентация и как выглядят готовые слайды. Видео со звуком, на узбекском языке.',
p0:'Одна подписка открывает дизайны каталога',p1:'Дизайны не продаются по отдельности: подписка включает все открытые дизайны.',p2:'Оплата проходит внутри Telegram через Telegram Stars. Данные карты на этом сайте не вводятся. Подписка привязывается к вашему Telegram и работает и на сайте, и в боте.',
days:n=>`${n} дней`,stars:'Stars',pro:['До 5 кино-презентаций в день','Работает на сайте и в боте','Документы: конвертация, рефераты, курсовые, конспекты'],prem:['До 10 кино-презентаций в день','Всё, что есть в Pro','Ustoz AI: уроки, экзаменационные залы, учебный раздел'],buy:n=>`Купить ${n}`,buytg:'Купить в Telegram-боте',noprice:'Не удалось загрузить цены. Посмотрите их в боте.',seebot:'Цены в боте',
q0:'Частые вопросы',faq:[['В какой программе слайды движутся?','В PowerPoint 2019 и новее или в Microsoft 365, в режиме показа слайдов. В старых версиях и других программах слайды откроются, но переходы могут быть проще.'],['Можно ли изменить текст?','Да. Это обычный файл PowerPoint: заголовки, текст и изображения можно менять.'],['Можно ли доверять фактам в тексте?','Текст пишет искусственный интеллект, и он иногда ошибается в датах, именах и фактах. Проверьте презентацию перед сдачей.'],['Как пользоваться сайтом после покупки?','Нажмите «Войти» и подтвердите вход в Telegram. После этого пишите тему прямо здесь, готовый файл придёт в Telegram.'],['На каких языках создаются презентации?','На узбекском, русском и английском. Язык берётся из выбранного на сайте.']],
ft:'Презентации, документы и помощь в учёбе для студентов и преподавателей.',bot:'Открыть Telegram-бот',
use:'Создать в этом дизайне',tg:'Открыть в Telegram',copy:'Скопировать ссылку',copied:'Скопировано',num:n=>`Номер дизайна: ${n}. Чтобы выбрать его в боте, отправьте этот номер`,soonx:'Этот дизайн пока не открыт для пользователей. Видео уже можно посмотреть.',
l1:'Вход через Telegram',l2:'Бот покажет такой же код. Если коды совпадают, нажмите «Подтвердить» и вернитесь на эту страницу.',l3:'Подтвердить в Telegram',wait:'Ждём подтверждения…',exp:'Код устарел. Закройте окно и войдите снова.',err:'Нет связи с сервером. Проверьте интернет и попробуйте снова.',busy:'Сейчас много запросов. Попробуйте через минуту.',
hi:n=>`Здравствуйте, ${n}`,t_free:'Нет подписки',t_pro:'Pro',t_premium:'Premium',t_admin:'Админ',until:d=>`до ${d}`,left:(a,b)=>`Сегодня осталось ${a} из ${b}`,noj:'Презентаций пока нет. Напишите тему, и первая появится здесь.',my:'Последние презентации',s_queued:'В очереди',s_running:'Создаётся',s_done:'Отправлено в Telegram',s_failed:'Не удалось',out:'Выйти',newd:'Новая презентация',
m1:'Новая презентация',mt:'Тема',mn:'Количество слайдов',md:'Дизайн',ma:'Подобрать по теме',mk:'Создать презентацию',mok:'Началось. Готовый файл придёт в Telegram через несколько минут.',mfree:'Для создания презентаций нужна подписка Pro или Premium.',toplans:'Посмотреть тарифы',
e_topic:'Напишите тему: минимум 3 буквы.',e_limit:'Лимит на сегодня исчерпан. Продолжить можно завтра.',e_busy:'Предыдущая презентация ещё создаётся. Дождитесь её и начните новую.',e_design:'Этот дизайн ещё не открыт. Выберите другой.',e_start:'Не удалось начать. Попробуйте чуть позже.',
b1:n=>`Подписка ${n}`,b2:'Окно оплаты откроется в Telegram. После оплаты подписка включится сама.',b3:n=>`Оплатить ${n} Stars`,b4:'Ждём оплату…',b5:'Подписка включена. Можно создавать презентации.',
cat:{all:'Все',uni:'Любая тема',hum:'История и литература',art:'Искусство',soc:'Общество',law:'Право',biz:'Экономика и бизнес',sci:'Естественные науки',med:'Медицина и спорт',tech:'Техника и IT'}},
en:{n1:'Designs',n2:'How it works',n3:'Pricing',login:'Sign in',h1:'Type a topic and watch the slides move',sub:'GreenBooks writes the text, creates the pictures and animates the slides like a film. You get a 4K PowerPoint file.',ph:'Topic, e.g. Secrets of the universe',go:'Create',open:'Open this design',match:n=>`Matching design: ${n}`,auto:'We will pick a design to fit your topic.',
c1:'110 designs, each with its own video',c2:'Press a card to see how its slides move. Every design has its own number: send it to the Telegram bot and that design opens. The text in the videos is sample text in Uzbek.',find:'Name or number',none:'No design matches. Try another word or choose “All”.',more:n=>`Show ${n} more`,soon:'Coming soon',
w0:'Ready in three steps',w1:'Pick a design',w1b:'Watch the videos and choose, or leave it to us: the design is matched to your topic.',w2:'Type your topic',w2b:'Ask for 8 to 20 slides. Every slide has 2–4 pictures.',w3:'Get the file in Telegram',w3b:'The finished PowerPoint file arrives in the GreenBooks bot. You can edit its text.',
f1:'See it in one minute',f2:'How a deck is made and what the finished slides look like. The video has sound, in Uzbek.',
p0:'One subscription, the designs in the catalogue',p1:'Designs are not sold one by one: a subscription covers every open design.',p2:'You pay inside Telegram with Telegram Stars. No card details are entered on this website. The subscription belongs to your Telegram account and works on the website and in the bot.',
days:n=>`${n} days`,stars:'Stars',pro:['Up to 5 cinematic decks a day','Works on the website and in the bot','Documents: conversion, essays, coursework, summaries'],prem:['Up to 10 cinematic decks a day','Everything in Pro','Ustoz AI: lessons, exam rooms, learning section'],buy:n=>`Get ${n}`,buytg:'Get it in the Telegram bot',noprice:'Prices could not be loaded. See them in the bot.',seebot:'See prices in the bot',
q0:'Common questions',faq:[['Which program plays the motion?','PowerPoint 2019 or later, or Microsoft 365, in slide show mode. Older versions and other programs open the slides, but transitions may be simpler.'],['Can I change the text?','Yes. It is a normal PowerPoint file, so you can replace headings, text and pictures.'],['Can I trust the facts in the text?','The text is written by AI, which sometimes gets dates, names and facts wrong. Check the deck before you hand it in.'],['How do I use the website after buying?','Press “Sign in” and confirm in Telegram. Then type your topic here, and the finished file arrives in Telegram.'],['Which languages can a deck be in?','Uzbek, Russian and English. It follows the language chosen on the website.']],
ft:'Presentations, documents and study help for students and teachers.',bot:'Open the Telegram bot',
use:'Create with this design',tg:'Open in Telegram',copy:'Copy link',copied:'Copied',num:n=>`Design number: ${n}. Send this number to the bot to choose it`,soonx:'This design is not open to users yet. You can already watch its video.',
l1:'Sign in with Telegram',l2:'The bot will show the same code. If the codes match, press “Confirm” and come back to this page.',l3:'Confirm in Telegram',wait:'Waiting for confirmation…',exp:'The code has expired. Close this window and sign in again.',err:'Could not reach the server. Check your connection and try again.',busy:'Too many requests right now. Try again in a minute.',
hi:n=>`Hello, ${n}`,t_free:'No subscription',t_pro:'Pro',t_premium:'Premium',t_admin:'Admin',until:d=>`until ${d}`,left:(a,b)=>`${a} of ${b} left today`,noj:'No decks yet. Type a topic and your first one will show here.',my:'Recent decks',s_queued:'Queued',s_running:'In progress',s_done:'Sent to Telegram',s_failed:'Failed',out:'Sign out',newd:'New deck',
m1:'New deck',mt:'Topic',mn:'Number of slides',md:'Design',ma:'Match to my topic',mk:'Create deck',mok:'Started. The finished file arrives in Telegram in a few minutes.',mfree:'You need a Pro or Premium subscription to create decks.',toplans:'See plans',
e_topic:'Type a topic of at least 3 letters.',e_limit:'You have used today’s limit. You can create more tomorrow.',e_busy:'Your previous deck is still being made. Start a new one when it is done.',e_design:'This design is not open yet. Choose another.',e_start:'Could not start right now. Try again shortly.',
b1:n=>`${n} subscription`,b2:'The payment window opens in Telegram. Your subscription turns on by itself after payment.',b3:n=>`Pay ${n} Stars`,b4:'Waiting for payment…',b5:'Your subscription is on. You can create decks now.',
cat:{all:'All',uni:'Any topic',hum:'History and literature',art:'Arts',soc:'Society',law:'Law',biz:'Economics and business',sci:'Natural sciences',med:'Medicine and sport',tech:'Technology and IT'}}};
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const st={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
const par=new URLSearchParams(location.search),nav=(navigator.language||'').slice(0,2);
let lang=[par.get('lang'),st.get('gb_lang'),nav==='ru'||nav==='en'?nav:'uz'].find(x=>L[x]),t=L[lang];
let key=st.get('gb_key'),user=null,plans=null,open=new Set(DATA.filter(d=>d[0]<=100).map(d=>d[0])),cat='all',shown=16,days=30,cur=5,want=null,poll=0;
const D=n=>DATA[n-1],name=n=>D(n)[{uz:3,ru:4,en:5}[lang]],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const api=async(a,b={})=>{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({a,...(key?{key}:{}),lang,...b})});return r.json()};
const norm=s=>s.toLowerCase().replace(/[ʻʼ’‘`'"]/g,'').replace(/ё/g,'е');

/* katta ekran */
function play(n){cur=n;const v=$('hv'),i=$('hi');i.src=`p/${n}.webp`;i.className='';$('hn').textContent=`№ ${n}. ${name(n)}`;if(!calm){v.src=`v/${n}.mp4`;v.play().catch(()=>{})}
 document.querySelectorAll('#reel button').forEach(b=>{const on=+b.dataset.n===n;b.classList.toggle('on',on);if(on){const p=b.parentNode;p.scrollTo({left:b.offsetLeft-p.offsetLeft-p.clientWidth/2+76,behavior:'smooth'})}})}
$('hv').addEventListener('playing',()=>{$('hi').className='off'});
const REEL=[5,101,23,107,75,109,35,68,2,90,108,32,28,91,79,105,33,82];
$('hv').addEventListener('ended',()=>{const i=REEL.indexOf(cur);play(REEL[(i+1)%REEL.length])});
$('reel').innerHTML=REEL.map(n=>`<button data-n="${n}"><img loading="lazy" src="p/${n}.webp" alt=""><i>${n}</i></button>`).join('');
$('reel').onclick=e=>{const b=e.target.closest('button');b&&play(+b.dataset.n)};
$('hb').onclick=()=>show(cur);
/* mavzuga mos dizayn (qidiruv uchala tilda) */
const STOP=new Set('asoslari sanati tarixi haqida uchun bilan foundations history основы история искусство'.split(' '));
function best(q){const w=norm(q).split(/[^\p{L}\p{N}]+/u).filter(x=>x.length>3);let b=0,s=0;for(const d of DATA){if(!open.has(d[0]))continue;const nm=norm(d.slice(3).join(' ')).split(/[^\p{L}\p{N}]+/u);let k=0;for(const x of w)for(const y of nm)if(y.length>3&&(y.startsWith(x.slice(0,6))||(y.length>4&&x.startsWith(y.slice(0,6))))){k+=STOP.has(x)?.3:1;break}if(k>s){s=k;b=d[0]}}return s>=.9?b:0}
let tm;$('topic').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{const q=$('topic').value.trim(),n=q.length>3?best(q):0;$('match').textContent=n?t.match(`№ ${n}, ${name(n)}`):q.length>3?t.auto:'';if(n&&n!==cur)play(n)},350)};
$('ask').onsubmit=e=>{e.preventDefault();const q=$('topic').value.trim();make(best(q),q)};

/* katalog */
function list(){const q=norm($('q').value.trim());return DATA.filter(d=>(cat==='all'||d[1]===cat)&&(!q||(/^\W*\d+$/.test(q)?d[0]===+q.replace(/\D/g,''):norm(d.slice(3).join(' ')).includes(q))))}
function grid(){const a=list(),q=$('q').value.trim();const n=q?a.length:shown;$('grid').innerHTML=a.slice(0,n).map(d=>`<button class="card" data-n="${d[0]}"><span class="pic"><img loading="lazy" width="640" height="360" src="p/${d[0]}.webp" alt=""><i>${d[0]}</i></span><b>${esc(name(d[0]))}</b><span>${open.has(d[0])?t.cat[d[1]]:t.soon}</span></button>`).join('');
 $('none').hidden=a.length>0;const r=a.length-n;$('more').hidden=r<=0;$('more').textContent=t.more(r);watch()}
function chips(){$('chips').innerHTML=Object.entries(t.cat).map(([k,v])=>`<button data-c="${k}" aria-pressed="${k===cat}">${v}</button>`).join('')}
$('chips').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;shown=16;chips();grid()}};
$('q').oninput=grid;$('more').onclick=()=>{shown=999;grid()};
$('grid').onclick=e=>{const b=e.target.closest('.card');b&&show(+b.dataset.n)};
let live=null;function run(c){if(live===c||calm)return;stop();live=c;const v=document.createElement('video');v.muted=v.playsInline=v.loop=true;v.src=`v/${c.dataset.n}.mp4`;v.style.opacity=0;v.onplaying=()=>v.style.opacity=1;c.firstChild.append(v);v.play().catch(()=>{})}
function stop(){if(live){live.querySelector('video')?.remove();live=null}}
const mouse=matchMedia('(hover:hover)').matches;
if(mouse){$('grid').addEventListener('pointerover',e=>{const c=e.target.closest('.card');c&&run(c)});$('grid').addEventListener('pointerleave',stop)}
let io;function watch(){if(mouse)return;stop();io?.disconnect();io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)run(e.target);else if(e.target===live)stop()},{rootMargin:'-42% 0px -42% 0px'});document.querySelectorAll('.card').forEach(c=>io.observe(c))}

/* bitta dizayn */
function show(n){const v=$('dvv');v.poster=`p/${n}.webp`;v.src=`v/${n}.mp4`;$('dn').textContent=`№ ${n}. ${name(n)}`;$('dt').textContent=t.num(n)+(open.has(n)?'':'. '+t.soonx);
 $('dr').innerHTML=(open.has(n)?`<button class="btn" id="du">${t.use}</button><a class="btn alt" target="_blank" rel="noopener" href="${BOT}?start=d_${n}">${t.tg}</a>`:'')+`<button class="btn alt" id="dc">${t.copy}</button>`;
 if($('du'))$('du').onclick=()=>{$('dv').close();make(n,$('topic').value.trim())};
 $('dc').onclick=async()=>{try{await navigator.clipboard.writeText(`${location.origin}${location.pathname}?lang=${lang}#d${n}`);$('dc').textContent=t.copied}catch{}};
 if(!$('dv').open)$('dv').showModal();if(!calm)v.play().catch(()=>{});history.replaceState(null,'',`#d${n}`)}
$('dv').addEventListener('close',()=>{$('dvv').pause();history.replaceState(null,'',location.pathname+location.search)});
$('dm').addEventListener('close',()=>{clearInterval(poll)});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{e.target===d&&d.close()})});
function modal(h){clearInterval(poll);$('mb').innerHTML=h;if(!$('dm').open)$('dm').showModal()}
function every(f){clearInterval(poll);poll=setInterval(()=>{if(!document.hidden)f()},2500)}

/* kirish */
async function refresh(){if(!key)return null;let r;try{r=await api('me')}catch{return user}if(r.ok)user=r;else if(r.error==='auth'){key=null;user=null;st.set('gb_key',null)}head();return user}
function head(){$('me').textContent=user?user.name||t['t_'+user.tier]:t.login}
async function login(then){want=then;modal(`<h3>${t.l1}</h3><p class="t">…</p>`);let r;try{const k=key;key=null;r=await api('login');key=k}catch{r={error:'err'}}
 if(!r.key)return modal(`<h3>${t.l1}</h3><p class="msg bad">${r.error==='busy'?t.busy:t.err}</p>`);
 modal(`<h3>${t.l1}</h3><p class="pin">${esc(r.pin)}</p><p class="t" style="margin:0">${t.l2}</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="${esc(r.link)}">${t.l3}</a></div><p class="msg" id="ms">${t.wait}</p>`);
 const mine=r.key;every(async()=>{const old=key;key=mine;let m;try{m=await api('me')}catch{key=old;return}
  if(m.ok){clearInterval(poll);st.set('gb_key',mine);user=m;head();const w=want;want=null;w?w():account()}else{key=old;if(m.error==='auth'){clearInterval(poll);if($('ms')){$('ms').className='msg bad';$('ms').textContent=t.exp}}}})}
const date=s=>{const d=new Date(s);return [d.getDate(),d.getMonth()+1].map(x=>String(x).padStart(2,'0')).join('.')+'.'+d.getFullYear()};
function account(){const u=user;const j=u.jobs.map(x=>`<li><span>${esc(x.topic)}</span><i>${t['s_'+x.status]||esc(x.status)}</i></li>`).join('');
 modal(`<h3>${esc(t.hi(u.name||''))}</h3><div class="kv"><b>${t['t_'+u.tier]}</b>${u.until?' '+t.until(date(u.until)):''}${u.limit?`<br>${t.left(Math.max(0,u.limit-u.used),u.limit)}`:''}</div>
 <div class="row">${u.tier==='free'?`<button class="btn" id="ap">${t.toplans}</button>`:`<button class="btn" id="an">${t.newd}</button>`}</div><label>${t.my}</label>${j?`<ul class="jobs">${j}</ul>`:`<p class="t">${t.noj}</p>`}<div class="row"><button class="btn alt" id="ao">${t.out}</button></div>`);
 if($('ap'))$('ap').onclick=toPlans;if($('an'))$('an').onclick=()=>make(0,'');
 $('ao').onclick=async()=>{api('logout').catch(()=>{});key=null;user=null;st.set('gb_key',null);head();$('dm').close()};
 if(u.jobs.some(x=>x.status==='queued'||x.status==='running'))every(async()=>{const was=JSON.stringify(user?.jobs);await refresh();if(user&&JSON.stringify(user.jobs)!==was&&$('ao'))account()})}
$('me').onclick=async()=>{if(user){account();await refresh();if(user&&$('ao')&&$('dm').open)account()}else login()};
function toPlans(){$('dm').close();$('dv').close();$('narx').scrollIntoView()}

/* yasash */
function make(n,q){if(!user)return login(()=>make(n,q));
 if(user.tier==='free'){modal(`<h3>${t.m1}</h3><p class="t">${t.mfree}</p><div class="row"><button class="btn" id="ap">${t.toplans}</button></div>`);$('ap').onclick=toPlans;return}
 const o=DATA.filter(d=>open.has(d[0])||user.tier==='admin').map(d=>`<option value="${d[0]}"${d[0]===n?' selected':''}>${d[0]}. ${esc(name(d[0]))}</option>`).join('');
 modal(`<h3>${t.m1}</h3><form id="mf"><label>${t.mt}<textarea id="mq" maxlength="600">${esc(q)}</textarea></label><label>${t.md}<select id="mt"><option value="0">${t.ma}</option>${o}</select></label><label>${t.mn}<select id="mn">${[8,10,12,15,20].map(x=>`<option${x===10?' selected':''}>${x}</option>`).join('')}</select></label><div class="row"><button class="btn" id="mg">${t.mk}</button></div><p class="msg" id="ms"></p></form>`);
 $('mf').onsubmit=async e=>{e.preventDefault();const s=$('ms'),b=$('mg');if(b.disabled)return;const topic=$('mq').value.trim();s.className='msg';if(topic.length<3){s.className='msg bad';s.textContent=t.e_topic;return}
  b.disabled=true;s.textContent='…';let r;try{r=await api('make',{topic,tpl:+$('mt').value,n:+$('mn').value})}catch{r={error:'err'}}
  if(r.ok){s.textContent=t.mok;$('topic').value='';refresh();return}b.disabled=false;if(r.error==='auth'){key=null;user=null;st.set('gb_key',null);head();return login(()=>make(+n,topic))}s.className='msg bad';s.textContent=r.error==='tier'?t.mfree:t['e_'+r.error]||t.err}}

/* narxlar */
const ORD={free:0,pro:1,premium:2,admin:3};
function price(){const ds=[...new Set((plans||[]).map(p=>p.days))].sort((a,b)=>a-b);if(ds.length&&!ds.includes(days))days=ds[0];
 $('seg').hidden=!ds.length;$('seg').innerHTML=ds.map(d=>`<button data-d="${d}" aria-pressed="${d===days}">${t.days(d)}</button>`).join('');
 $('two').innerHTML=['pro','premium'].map(k=>{const p=(plans||[]).find(x=>x.tier===k&&x.days===days),nm=k==='pro'?'Pro':'Premium';if(plans&&!p)return'';
  return `<div class="plan${k==='premium'?' big':''}"><h3>${nm}</h3>${p?`<p class="price">${p.pct?`<s>${p.full}</s>`:''}${p.stars} <small>${t.stars}, ${t.days(p.days)}</small></p>`:`<p style="margin-top:18px">${t.noprice}</p>`}<ul>${(k==='pro'?t.pro:t.prem).map(x=>`<li>${x}</li>`).join('')}</ul><div class="btns">${p?`<button class="btn" data-b="${p.id}">${t.buy(nm)}</button><a class="btn alt" target="_blank" rel="noopener" href="${BOT}?start=buy_${p.id}">${t.buytg}</a>`:`<a class="btn" target="_blank" rel="noopener" href="${BOT}">${t.seebot}</a>`}</div></div>`}).join('')}
$('seg').onclick=e=>{const b=e.target.closest('button');if(b){days=+b.dataset.d;price()}};
$('two').onclick=e=>{const b=e.target.closest('[data-b]');b&&buy(+b.dataset.b)};
async function buy(id){if(!user)return login(()=>buy(id));const p=plans.find(x=>x.id===id),nm=p.tier==='pro'?'Pro':'Premium',was=user.until,wt=user.tier;modal(`<h3>${t.b1(nm)}</h3><p class="t">…</p>`);let r;try{r=await api('buy',{plan:id})}catch{r={}}
 if(!r.link)return modal(`<h3>${t.b1(nm)}</h3><p class="msg bad">${t.err}</p>`);
 modal(`<h3>${t.b1(nm)}</h3><p class="t">${t.days(p.days)}. ${t.b2}</p><div class="row"><a class="btn" id="bp" target="_blank" rel="noopener" href="${esc(r.link)}">${t.b3(p.stars)}</a></div><p class="msg" id="ms"></p>`);
 $('bp').onclick=()=>{$('ms').textContent=t.b4;every(async()=>{await refresh();if(user&&(user.until!==was||ORD[user.tier]>ORD[wt])){clearInterval(poll);modal(`<h3>${t.b1(nm)}</h3><p class="msg">${t.b5}</p><div class="row"><button class="btn" id="an">${t.newd}</button></div>`);$('an').onclick=()=>make(0,$('topic').value.trim())}})}}

/* til */
function draw(){t=L[lang];document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$('topic').placeholder=t.ph;$('topic').setAttribute('aria-label',t.mt);$('q').placeholder=t.find;$('q').setAttribute('aria-label',t.find);
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));document.querySelectorAll('#reel button').forEach(b=>b.setAttribute('aria-label',name(+b.dataset.n)));
 $('faq').innerHTML=t.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');$('hn').textContent=`№ ${cur}. ${name(cur)}`;$('match').textContent='';chips();grid();price();head()}
document.querySelector('.lang').onclick=e=>{const b=e.target.closest('button');if(b){lang=b.dataset.l;st.set('gb_lang',lang);draw()}};
draw();play(REEL[0]);
api('plans').then(r=>{if(!Array.isArray(r.plans))return;plans=r.plans;if(r.open?.length)open=new Set(r.open);price();grid()}).catch(()=>{});
refresh();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&key&&!$('dm').open)refresh()});
const m=/^#d(\d{1,3})$/.exec(location.hash);if(m&&D(+m[1]))show(+m[1]);
}
