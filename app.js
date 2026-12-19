/* ============================================================
   بنّ — محرّك المشهد
   السكرول = شريط زمني 0 → 26 ثانية
   ============================================================ */
(function () {
  'use strict';

  var TOTAL = 26; // ثواني المرجع

  var film   = document.getElementById('film');
  var stage  = document.getElementById('stage');
  var site   = document.getElementById('site');
  var nav    = document.getElementById('nav');
  var hero   = document.getElementById('hero');
  var heroMicro = document.querySelector('.hero-micro');
  var wordmark  = document.querySelector('.wordmark');
  var vitrine   = document.querySelector('.vitrine');
  var stepin    = document.querySelector('.stepin');
  var stepinBar = stepin ? stepin.querySelector('i') : null;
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

  /* ---------- الصور اللي تحت الشاشة الأولى ----------
     مش بنحمّلها مع أول رسم: الغلاف بس هو اللي بيستاهل النت في البداية.
     الرف بيتحمّل بعد load، والتفاصيل والإغلاق لما السكرول يوصلهم. */
  var deferredImgs = Array.prototype.slice.call(document.querySelectorAll('img[data-src]'));
  var groupDone = {};
  function loadGroup(name) {
    if (groupDone[name]) return;
    groupDone[name] = 1;
    for (var i = 0; i < deferredImgs.length; i++) {
      var im = deferredImgs[i];
      if (im.getAttribute('data-group') !== name || im.getAttribute('data-loaded')) continue;
      im.setAttribute('data-loaded', '1');
      var ss = im.getAttribute('data-srcset');
      if (ss) im.srcset = ss;
      im.src = im.getAttribute('data-src');
      im.removeAttribute('data-src');
      im.removeAttribute('data-srcset');
    }
  }

  /* ---------- بيانات الأنواع ---------- */
  var WA_NUMBER = '201000000000';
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

  /* لوحة الإدارة: الأسماء والأسعار بتيجي من السحابة لو موجودة */
  (function () {
    var c = window.__CLOUD_MENU;
    if (!c || !c.length) return;
    for (var i = 0; i < MENU.length && i < c.length; i++) {
      if (c[i].n) MENU[i].n = c[i].n;
      if (c[i].p) MENU[i].p = c[i].p;
    }
  })();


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
  var railW = 0, itemW = 0, stepW = 0, filmH = 0;
  function measure() {
    filmH = film.offsetHeight;
    if (!railItems.length) return;
    railW = rail.clientWidth;
    itemW = railItems[0].offsetWidth;
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 14;
    stepW = itemW + gap;
  }
  measure();
  window.addEventListener('resize', function () {
    measure();
    isMobile = window.matchMedia('(max-width: 759px)').matches;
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
    var total = filmH - window.innerHeight;
    if (total <= 0) { target = 0; return; }
    target = clamp((window.scrollY - film.offsetTop) / total, 0, 1);
  }

  /* ---------- الرسم ---------- */
  function render(p) {
    /* الفيلم بيبدأ من الغلاف على طول — مفيش مقدمة ولا شاشة افتتاحية */
    var s = 6.95 + p * (TOTAL - 6.95);

    /* ===== 4.9+ : نافذة الموقع بتطلع من تحت ===== */
    var rise = ease(seg(s, 4.9, 5.95));
    site.style.transform = 'translateY(' + ((1 - rise) * 100) + '%)';
    show(site, s > 4.85);

    if (s <= 4.85) return;

    nav.style.opacity = ease(seg(s, 5.7, 6.1));

    /* ===== 5.6–7.6 : الغلاف ===== */
    var heroOn = s < 8.0;
    show(hero, heroOn);
    if (heroOn) {
      var hin = 1 - ease(seg(s, 7.4, 7.9));
      hero.style.opacity = hin;
      hero.style.transform = 'translateY(' + (-24 * (1 - hin)) + 'px)';

      var m1 = ease(seg(s, 5.25, 5.75));
      heroMicro.style.opacity = m1;
      heroMicro.style.transform = 'translateY(' + (10 * (1 - m1)) + 'px)';

      var w1 = ease(seg(s, 5.35, 6.05));
      wordmark.style.opacity = w1;
      wordmark.style.transform = 'translateY(' + (26 * (1 - w1)) + 'px) scale(' + (1.04 - 0.04 * w1) + ')';

      var v1 = ease(seg(s, 5.55, 6.5));
      vitrine.style.opacity = v1;
      vitrine.style.transform = 'translateY(' + (36 * (1 - v1)) + 'px) scale(' + (0.96 + 0.04 * v1) + ')';

      var st1 = ease(seg(s, 6.15, 6.95));
      stepin.style.opacity = st1;
      if (stepinBar) stepinBar.style.height = (10 + 40 * st1) + 'px';
      heroFoot.style.opacity = ease(seg(s, 6.0, 6.6));
    }

    /* ===== 7.6–12.0 : الرَّف ===== */
    if (s > 7.2) loadGroup('rail');
    if (s > 11.85) loadGroup('detail');
    if (s > 20.4) loadGroup('close');

    var railOn = s > 7.5 && s < 12.1;
    show(rail, railOn);
    if (railOn) {
      var rin2 = ease(seg(s, 7.6, 8.1));
      var rout2 = 1 - ease(seg(s, 11.7, 12.05));
      rail.style.opacity = rin2 * rout2;
      rail.style.transform = 'translateY(' + (26 * (1 - rin2)) + 'px)';

      var railP = seg(s, 7.7, 11.6);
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

    /* ===== 12.0–20.5 : تفاصيل الطبق ===== */
    var detOn = s > 11.95 && s < 20.6;
    show(detail, detOn);
    if (detOn) {
      var din = ease(seg(s, 12.0, 12.6));
      var dout = 1 - ease(seg(s, 20.2, 20.55));
      detail.style.opacity = din * dout;
      detail.style.transform = 'translateX(' + (34 * (1 - din) - 34 * (1 - dout)) + 'px)';

      var sub = seg(s, 12.55, 20.2) * (slides.length - 1);
      for (var k = 0; k < slides.length; k++) {
        var local = sub - k;
        var vis = clamp(1 - Math.max(0, Math.abs(local) - 0.4) * 2.4, 0, 1);
        slides[k].style.opacity = vis;
        slides[k].style.transform = 'translateX(' + (-local * 60) + 'px)';
        slides[k].style.pointerEvents = Math.abs(local) < 0.5 ? 'auto' : 'none';
      }
    }

    /* ===== 20.5–26 : الإغلاق ===== */
    var closeOn = s > 20.45;
    show(close, closeOn);
    if (closeOn) {
      close.style.opacity = ease(seg(s, 20.5, 21.1));
      var cs = 1.12 - 0.12 * ease(seg(s, 20.5, 26));
      closeImg.style.transform = 'scale(' + cs + ')';
      var ct = ease(seg(s, 21.0, 21.9));
      closeTitle.style.opacity = ct;
      closeTitle.style.transform = 'translateY(' + (26 * (1 - ct)) + 'px)';
      closeMicro.style.opacity = ease(seg(s, 21.4, 22.0));
      strip2.style.opacity = ease(seg(s, 21.2, 21.8));
      if (closeOn) {
        for (var q = 0; q < strip2Items.length; q++) {
          strip2Items[q].className = q === MENU.length - 1 ? 'on' : '';
        }
      }
    }

    /* ===== النافبار: التنقّل النشط ===== */
    var active = s < 12.0 ? 'rail' : (s < 20.6 ? 'index' : 'rail');
    if (active !== lastActive) {
      lastActive = active;
      navRail.className = active === 'rail' ? 'on' : '';
      navIndex.className = active === 'index' ? 'on' : '';
    }
  }

  /* ---------- الربط بالسكرول ---------- */
  function update() {
    readScroll();
    render(target);
  }

  function warm() {
    if (document.documentElement.classList.contains('reduced')) {
      loadGroup('rail'); loadGroup('detail'); loadGroup('close');
      return;
    }
    loadGroup('rail');
  }
  if (reduce) {
    document.documentElement.classList.add('reduced');
    loadGroup('rail'); loadGroup('detail'); loadGroup('close');
  } else {
    var qp = new URLSearchParams(location.search).get('p');
    if (qp !== null && !isNaN(parseFloat(qp))) {
      /* وضع المعاينة: يثبّت المشهد على لحظة معيّنة من الفيديو */
      document.documentElement.classList.add('preview');
      render(clamp(parseFloat(qp), 0, 1));
    } else {
      var ticking = false;
      function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { ticking = false; update(); });
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      update();
      if (document.readyState === 'complete') setTimeout(warm, 0);
      else window.addEventListener('load', function () { setTimeout(warm, 0); }, { once: true });
    }
  }

  /* ---------- النافبار يختفي لمّا نوصل للحجز ---------- */
  var booking = document.getElementById('booking');
  if (booking && window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle('at-tail', entries[0].isIntersecting);
    }, { threshold: 0.02 }).observe(booking);
  }

  /* ---------- الاشتراك ---------- */
  var form = document.getElementById('bookForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nm = form.name.value.trim();
      var ph = form.phone.value.trim();
      note.classList.remove('ok');
      if (nm.length < 2) { note.textContent = 'اكتب اسمك الأول.'; return; }
      if (!/^[0-9+\s()-]{8,}$/.test(ph)) { note.textContent = 'الرقم ناقص — اكتبه كامل.'; return; }
      var lines = ['اشتراك بنّ', 'الاسم: ' + nm, 'الموبايل: ' + ph,
        'الطحنة: ' + form.grind.value, 'التحميص: ' + form.roast.value, 'الكمية: ' + form.bags.value];
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      note.textContent = 'بنفتح واتساب بالاشتراك…';
      note.classList.add('ok');
      var win = window.open(url, '_blank');
      if (!win) window.location.href = url;
      form.reset();
    });
  }

  /* ---------- زر "اطلبه" يودّي على الحجز ---------- */
  /* ---------- طلب سريع: خطوة واحدة بدل التنقّل لآخر الصفحة ---------- */
  var railCta = document.getElementById('railCta');
  var order = document.getElementById('order');
  var orderForm = document.getElementById('orderForm');
  var orderName = document.getElementById('orderName');
  var orderMeta = document.getElementById('orderMeta');
  var orderNote = document.getElementById('orderNote');

  function openOrder() {
    if (!order) return;
    var it = MENU[lastIndex < 0 ? 0 : lastIndex];
    orderName.textContent = it.n;
    orderMeta.innerHTML = it.c + ' · ' + it.s + ' · <b>' + it.p + '</b>';
    order.hidden = false;
    requestAnimationFrame(function () { order.classList.add('in'); });
    var f = orderForm.querySelector('input[name=name]');
    if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 280);
  }
  function closeOrder() {
    if (!order) return;
    order.classList.remove('in');
    setTimeout(function () { order.hidden = true; }, 220);
  }
  if (railCta) railCta.addEventListener('click', openOrder);
  if (order) {
    order.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) closeOrder();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !order.hidden) closeOrder();
    });
  }
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = orderForm.name.value.trim();
      var phone = orderForm.phone.value.trim();
      if (name.length < 2) { orderNote.className = 'order__note'; orderNote.textContent = 'اكتب اسمك الأول.'; return; }
      if (!/^[0-9+\s()-]{8,}$/.test(phone)) { orderNote.className = 'order__note'; orderNote.textContent = 'الرقم ناقص — اكتبه كامل.'; return; }
      var it = MENU[lastIndex < 0 ? 0 : lastIndex];
      var lines = ['طلب من موقع بنّ', 'المنتج: ' + it.n + ' — ' + it.c + ' (' + it.s + ')', 'السعر: ' + it.p,
        'الاسم: ' + name, 'الموبايل: ' + phone];
      var addr = orderForm.addr ? orderForm.addr.value.trim() : '';
      if (addr) lines.push('العنوان: ' + addr);
      var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      orderNote.className = 'order__note ok';
      orderNote.textContent = 'بنفتح واتساب بالطلب…';
      var win = window.open(url, '_blank');
      if (!win) window.location.href = url;
      orderForm.reset();
      setTimeout(closeOrder, 1600);
    });
  }
})();
