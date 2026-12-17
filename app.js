/* ============================================================
   بنّ — محرّك المشهد
   السكرول = شريط زمني 0 → 26 ثانية
   ============================================================ */
(function () {
  'use strict';

  var TOTAL = 18.5; // طول الشريط الزمني بالثواني

  var film   = document.getElementById('film');
  var stage  = document.getElementById('stage');
  var nav    = document.getElementById('nav');
  var hero   = document.getElementById('hero');
  var heroMicro = document.querySelector('.hero-micro');
  var wordmark  = document.querySelector('.wordmark');
  var vitrine   = document.querySelector('.vitrine');
  var stepin    = document.querySelector('.stepin');
  var heroFoot  = document.querySelector('.hero-foot');
  var rail   = document.getElementById('rail');
  var track  = document.getElementById('railTrack');
  var railName  = document.getElementById('railName');
  var railCat   = document.getElementById('railCat');
  var railSize  = document.getElementById('railSize');
  var railPrice = document.getElementById('railPrice');
  var strip  = document.getElementById('strip');
  var strip2 = document.getElementById('strip2');
  var detail = document.getElementById('detail');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var close  = document.getElementById('close');
  var closeImg = document.getElementById('closeImg');
  var closeTitle = document.querySelector('.close-title');
  var closeMicro = document.querySelector('.close-micro');
  var navRail  = document.getElementById('navRail');
  var navIndex = document.getElementById('navIndex');
  var railItems = Array.prototype.slice.call(document.querySelectorAll('.rail-item'));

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

  /* ---------- أدوات ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function seg(s, a, b) { return clamp((s - a) / (b - a), 0, 1); }
  function ease(t) { return t * t * (3 - 2 * t); }
  function show(el, on) {
    if (!el) return;
    var d = on ? '' : 'none';
    if (el.style.display !== d) el.style.display = d;
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = window.matchMedia('(max-width: 759px)').matches;

  /* ---------- قياسات ---------- */
  var railW = 0, itemW = 0, stepW = 0, svhPx = 0;

  /* ارتفاع الفيو-بورت الصغير (svh) ثابت ومش بيتغير لما شريط سفاري يختفي،
     فبنقيسه مرة واحدة ونحسب بيه تقدّم المشهد بدل window.innerHeight. */
  var probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none;z-index:-1';
  document.documentElement.appendChild(probe);

  function measureViewport() {
    var h = probe.offsetHeight;
    svhPx = h > 0 ? h : window.innerHeight;
  }

  function measure() {
    measureViewport();
    if (!railItems.length) return;
    var w = railItems[0].offsetWidth;
    if (!w) return;               /* الرَّف مخفي دلوقتي — نسيب القياسات اللي معانا */
    railW = rail.clientWidth;
    itemW = w;
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 14;
    stepW = itemW + gap;
  }
  measure();
  /* شريط سفاري لما بيفتح/يقفل بيغيّر الارتفاع بس. إعادة الرسم وقتها كانت
     بتعمل قفزة في المشهد، فبنتجاهل تغيّر الارتفاع ونرسم لما العرض يتغيّر. */
  var lastW = window.innerWidth;
  window.addEventListener('resize', function () {
    if (Math.abs(window.innerWidth - lastW) < 1) return;
    lastW = window.innerWidth;
    measure();
    isMobile = window.matchMedia('(max-width: 759px)').matches;
    update();
  });
  if (window.ResizeObserver) {
    new ResizeObserver(function () { measure(); if (!document.documentElement.classList.contains('preview')) update(); }).observe(rail);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { measure(); if (!document.documentElement.classList.contains('preview')) update(); });
  }
  requestAnimationFrame(function () { measure(); });

  /* ---------- حالة ---------- */
  var target = 0, lastIndex = -1, lastActive = '';

  function readScroll() {
    var vh = svhPx || window.innerHeight;
    var total = film.offsetHeight - vh;
    if (total <= 0) { target = 0; return; }
    target = clamp((window.scrollY - film.offsetTop) / total, 0, 1);
  }

  /* ---------- الرسم ---------- */
    function render(p) {
    var s = p * TOTAL;

    /* ===== 0–2.6 : الغلاف — ظاهر كامل من أول لحظة ===== */
    var heroOn = s < 2.5;
    show(hero, heroOn);
    if (heroOn) {
      var drift = ease(seg(s, 0, 1.7));
      var hOut = ease(seg(s, 2.25, 2.45));
      hero.style.opacity = 1 - hOut;
      hero.style.transform = 'translateY(' + (-26 * hOut) + 'px)';
      heroMicro.style.transform = 'translateY(' + (-6 * drift) + 'px)';
      wordmark.style.transform = 'translateY(' + (-14 * drift) + 'px)';
      vitrine.style.transform = 'translateY(' + (-8 * drift) + 'px) scale(' + (1 + 0.015 * drift) + ')';
      var cue = 1 - ease(seg(s, 0.12, 0.8));
      stepin.style.opacity = cue;
      heroFoot.style.opacity = cue;
    }

    /* ===== 2.3–6.6 : الرَّف ===== */
    var railOn = s > 1.85 && s < 6.6;
    show(rail, railOn);
    if (railOn) {
      var rin2 = ease(seg(s, 1.9, 2.4));
      var rout2 = 1 - ease(seg(s, 6.45, 6.58));
      rail.style.opacity = rin2 * rout2;
      rail.style.transform = 'translateY(' + (26 * (1 - rin2)) + 'px)';

      var railP = seg(s, 2.05, 5.85);
      var posRaw = railP * (MENU.length - 1);
      var iR = Math.floor(posRaw), frR = posRaw - iR;
      var frE = clamp((frR - 0.12) / 0.76, 0, 1);
      var pos = iR + ease(frE);
      var tx = pos * stepW - (railW - itemW) / 2;
      track.style.transform = 'translateX(' + tx + 'px)';

      for (var i = 0; i < railItems.length; i++) {
        var d = Math.abs(i - pos);
        var sc = 1 - Math.min(d, 1) * 0.13;
        var op = 1 - Math.min(d, 2) * 0.26;
        var ty = -Math.min(d, 1) * 8;
        railItems[i].style.transform = 'scale(' + sc + ') translateY(' + ty + 'px)';
        railItems[i].style.opacity = op;
      }

      var idx = clamp(Math.round(pos), 0, MENU.length - 1);
      if (idx !== lastIndex) {
        lastIndex = idx;
        var it = MENU[idx];
        railName.textContent = it.n;
        railCat.textContent = it.c;
        railSize.textContent = it.s;
        railPrice.textContent = it.p;
        for (var j = 0; j < stripItems.length; j++) {
          stripItems[j].className = j === idx ? 'on' : '';
        }
      }
    }

    /* ===== 6.4–15 : تفاصيل النوع ===== */
    var detOn = s > 5.95 && s < 14.72;
    show(detail, detOn);
    if (detOn) {
      var din = ease(seg(s, 6.0, 6.5));
      detail.style.opacity = din;
      detail.style.transform = 'translateX(' + (34 * (1 - din)) + 'px)';

      var sub = seg(s, 6.7, 14.0) * (slides.length - 1);
      for (var k = 0; k < slides.length; k++) {
        var local = sub - k;
        /* اللي جاي بيطفى فوق اللي قبله وهو كامل، فمفيش لحظة المشهد بيعتم */
        var vis = clamp((local + 0.16) / 0.16, 0, 1) * (1 - clamp((local - 0.92) / 0.2, 0, 1));
        slides[k].style.opacity = vis;
        slides[k].style.transform = 'translateX(' + (-local * 60) + 'px)';
        slides[k].style.pointerEvents = Math.abs(local) < 0.5 ? 'auto' : 'none';
      }
    }

    /* ===== 14.9–20.5 : الإغلاق ===== */
    var closeOn = s > 14.05;
    show(close, closeOn);
    if (closeOn) {
      close.style.opacity = ease(seg(s, 14.1, 14.7));
      var cs = 1.12 - 0.12 * ease(seg(s, 14.5, 18.5));
      closeImg.style.transform = 'scale(' + cs + ')';
      var ct = ease(seg(s, 14.9, 15.7));
      closeTitle.style.opacity = ct;
      closeTitle.style.transform = 'translateY(' + (26 * (1 - ct)) + 'px)';
      closeMicro.style.opacity = ease(seg(s, 15.3, 15.9));
      strip2.style.opacity = ease(seg(s, 15.1, 15.7));
      for (var q = 0; q < strip2Items.length; q++) {
        strip2Items[q].className = q === MENU.length - 1 ? 'on' : '';
      }
    }

    /* ===== النافبار: التنقّل النشط ===== */
    var active = s < 6.55 ? 'rail' : (s < 14.4 ? 'index' : 'rail');
    if (active !== lastActive) {
      lastActive = active;
      navRail.className = active === 'rail' ? 'on' : '';
      navIndex.className = active === 'index' ? 'on' : '';
    }
  }

  function update() {
    readScroll();
    render(target);
  }

  if (reduce) {
    document.documentElement.classList.add('reduced');
  } else {
    var qp = new URLSearchParams(location.search).get('p');
    if (qp !== null && !isNaN(parseFloat(qp))) {
      /* وضع المعاينة: يثبّت المشهد على لحظة معيّنة من الفيديو */
      document.documentElement.classList.add('preview');
      render(clamp(parseFloat(qp), 0, 1));
    } else {
      /* رسمة واحدة لكل فريم بدل رسمة على كل حدث سكرول (ده كان بيهنّج الآيفون) */
      var ticking = false;
      function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { ticking = false; update(); });
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      update();
    }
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

  /* ---------- زر "اطلبه" يودّي على الحجز ---------- */
  var railCta = document.getElementById('railCta');
  if (railCta) {
    railCta.addEventListener('click', function () {
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
