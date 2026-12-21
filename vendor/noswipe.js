// GreenBooks: o'yin paytida pastga surish Mini App'ni yopib yubormasin.
(function () {
  var tg = window.Telegram && window.Telegram.WebApp;
  function off() { try { tg && tg.disableVerticalSwipes && tg.disableVerticalSwipes(); } catch (e) {} }
  try { tg && tg.ready(); tg && tg.expand(); } catch (e) {}
  off(); window.addEventListener("pageshow", off); document.addEventListener("visibilitychange", function () { if (!document.hidden) off(); });
  // Eski Telegram versiyalari (7.7 dan past) uchun: sahifa eng tepada turganda pastga surish harakati Telegram'ga yetmasin.
  var y0 = 0;
  document.addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener("touchmove", function (e) {
    if (!e.cancelable || e.touches.length > 1) return;
    if (e.touches[0].clientY - y0 <= 0) return; // faqat pastga surish
    for (var el = e.target; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      var s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1 && el.scrollTop > 0) return; // ichki ro'yxat yuqoriga aylansin
    }
    var se = document.scrollingElement || document.documentElement;
    if (se.scrollTop > 0) return;
    e.preventDefault();
  }, { passive: false });
})();
