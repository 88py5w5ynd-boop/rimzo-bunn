/* بنّ — نسخة العميل + حركة خفيفة.
   كل المحتوى ظاهر في تدفق عادي، والحركة على ظهور العناصر بالسكرول
   بدل الفيلم الطويل اللي كان بيخفي المحتوى ورا السكرول. */
(function () {
  'use strict';

  document.documentElement.className += ' js';

  var strip  = document.getElementById('strip');
  var strip2 = document.getElementById('strip2');
  var track  = document.getElementById('railTrack');
  var railName  = document.getElementById('railName');
  var railCat   = document.getElementById('railCat');
  var railSize  = document.getElementById('railSize');
  var railPrice = document.getElementById('railPrice');
  var railItems = [].slice.call(document.querySelectorAll('.rail-item'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- بيانات الأنواع ---------- */
  var MENU = [
    { n: 'إثيوبيا',   c: 'يرقاتشيف',  s: 'فاتح',       p: '340 ج.م' },
    { n: 'كولومبيا',  c: 'هويلا',     s: 'وسط',        p: '300 ج.م' },
    { n: 'البرازيل',  c: 'سانتوس',    s: 'وسط غامق',   p: '280 ج.م' },
    { n: 'كينيا',     c: 'نيري',      s: 'فاتح',       p: '360 ج.م' },
    { n: 'اليمن',     c: 'حراز',      s: 'وسط',        p: '420 ج.م' },
    { n: 'جواتيمالا', c: 'أنتيجوا',   s: 'وسط',        p: '320 ج.م' },
    { n: 'بيتش ميكس', c: 'خلطة البيت', s: 'وسط غامق',  p: '260 ج.م' },
    { n: 'إسبريسو',   c: 'خلطة الحانوت', s: 'غامق',    p: '250 ج.م' }
  ];


  /* الأسعار بتيجي من menu.json — أي تغيير فيها بيظهر هنا على طول */
  window.__setMenuPrices = function (map) {
    if (!map) return;
    for (var i = 0; i < MENU.length; i++) {
      var v = map[MENU[i].n];
      if (v !== undefined && v !== null && v !== '') MENU[i].p = v + ' ج.م';
    }
    lastIndex = -1;
  };

  /* ---------- شريط الفهرس ---------- */
  function buildStrip(listEl) {
    MENU.forEach(function (it, i) {
      var li = document.createElement('li');
      li.innerHTML = '<b>' + (i < 9 ? '0' + (i + 1) : i + 1) + '</b>' + it.n;
      listEl.appendChild(li);
    });
  }
  buildStrip(strip);
  buildStrip(strip2);
  var stripItems  = Array.prototype.slice.call(strip.children);
  var strip2Items = Array.prototype.slice.call(strip2.children);

  var lastIndex = -1;

  /* ---------- حركة خفيفة: كل عنصر بيظهر بهدوء أول ما يدخل الشاشة ---------- */
  function reveal(list) {
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('in');
          io.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: '0px', threshold: 0.06 });
    list.forEach(function (el, i) {
      el.classList.add('rv');
      el.style.transitionDelay = (Math.min(i, 4) * 70) + 'ms';
      /* اللي ظاهر في أول شاشة يبان على طول — مفيش محتوى مستخبي */
      if (el.getBoundingClientRect().top < window.innerHeight * 0.99) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    });
  }

  reveal([].slice.call(document.querySelectorAll(
    '.intro-inner, .reveal-text, .hero-micro, .wordmark, .vitrine, .hero-foot,' +
    ' .rail, .slide, .close-title, .close-micro, .tail-photo, .book, .info, .foot'
  )));

  /* ---------- الرَّف: شريط بيتسحب بالإصبع، والبيانات بتتغير مع اللي في النص ---------- */
  function syncRail() {
    if (!track || !railItems.length) return;
    var box = track.getBoundingClientRect();
    var mid = box.left + box.width / 2;
    var best = 0, bestD = 1e9;
    for (var i = 0; i < railItems.length; i++) {
      var r = railItems[i].getBoundingClientRect();
      var d = Math.abs((r.left + r.width / 2) - mid);
      if (d < bestD) { bestD = d; best = i; }
    }
    if (best === lastIndex) return;
    lastIndex = best;
    var it = MENU[best];
    if (railName) railName.textContent = it.n;
    if (railCat) railCat.textContent = it.c;
    if (railSize) railSize.textContent = it.s;
    if (railPrice) railPrice.textContent = it.p;
    for (var j = 0; j < stripItems.length; j++) {
      stripItems[j].className = j === best ? 'on' : '';
    }
  }
  if (track) {
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; syncRail(); });
    }, { passive: true });
    window.addEventListener('resize', syncRail);
    syncRail();
  }

  /* ---------- زر "اطلبه" ---------- */
  var railCta = document.getElementById('railCta');
  if (railCta) {
    railCta.addEventListener('click', function () {
      var b = document.getElementById('booking');
      if (b) b.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* ---------- النموذج ---------- */
  var form = document.getElementById('bookForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      note.textContent = 'اتسجّل. ده نموذج تجريبي — مفيش بيانات بتتبعت لحد.';
      note.classList.add('ok');
    });
  }
})();
