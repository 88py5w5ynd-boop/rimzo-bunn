/* ============================================================
   فَحْم / FAHM — app.js
   كل حاجة هنا جافاسكريبت عادي، من غير أي مكتبة.
   المنيو كله في مصفوفة MENU تحت — ضيف صنف أو غيّر سعر من هنا.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- ١) بيانات المنيو ---------- */
  var GROUPS = [
    { id: 'beef',    num: '01', name: 'برجر ولحم',   desc: 'لحم بلدي مفروم يوميًا، بيتشوى على الفحم عند الطلب.', img: 'img/burger-black.jpg' },
    { id: 'chicken', num: '02', name: 'فراخ',        desc: 'دجاج بيتتبّل من الليل، ويتشوى على الفحم أو يتقلى كرسبي.', img: 'img/burger-white.jpg' },
    { id: 'sides',   num: '03', name: 'أطباق جانبية', desc: 'حاجات صغيرة بتكمّل الساندوتش من غير ما تسرق منه.', img: 'img/fries-basket.jpg' },
    { id: 'sauces',  num: '04', name: 'صوصات',        desc: 'بتتعمل في المطبخ كل يوم، وبتتقدم في برطمانات صغيرة.', img: 'img/sauce-bowls.jpg' },
    { id: 'drinks',  num: '05', name: 'مشروبات',      desc: 'ساقعة، وبتتقدم في كوب متلج.', img: 'img/cola-glass.jpg' }
  ];

  var MENU = [
    { id: 'fahm-double', group: 'beef', name: 'فَحْم دبل', en: 'DOUBLE', price: 145, kcal: 840, img: 'img/hero-double.jpg', badge: 'الأكثر طلبًا',
      desc: 'شريحتين لحم بلدي ١٣٠ جم، بيتشووا على الفحم لحد ما ياخدوا لون الفحم، وبعدها شيدر سايح وبصل مكرمل ومخلل.',
      ingredients: ['لحم بلدي ١٣٠ جم', 'شيدر', 'بصل مكرمل', 'مخلل', 'صوص فحم', 'عيش بريوش'] },
    { id: 'smoky-fahm', group: 'beef', name: 'سموكي فَحْم', en: 'SMOKY', price: 155, kcal: 729, img: 'img/burger-bacon.jpg',
      desc: 'لحم مدخّن، جبن مونتيري جاك، صوص سموكي، خس أمريكي، وطماطم مشوية على نفس الشبكة.',
      ingredients: ['لحم مدخّن', 'مونتيري جاك', 'صوص سموكي', 'خس أمريكي', 'طماطم مشوية'] },
    { id: 'fahm-classic', group: 'beef', name: 'فَحْم كلاسيك', en: 'CLASSIC', price: 115, kcal: 564, img: 'img/burger-sesame.jpg',
      desc: 'شريحة لحم ١٠٠ جم، خس، طماطم، بصل، مخلل، وصوص فحم الخاص. البداية الصح لو أول مرة.',
      ingredients: ['لحم بلدي ١٠٠ جم', 'خس', 'طماطم', 'بصل', 'مخلل', 'صوص فحم'] },
    { id: 'fahm-hot', group: 'beef', name: 'فَحْم حار', en: 'HOT', price: 135, kcal: 690, img: 'img/burger-board.jpg', badge: 'حار',
      desc: 'لحم ١٣٠ جم، جبن بيبر جاك، هالبينو، وصوص حار بالعسل. حلاوة في الأول ونار في الآخر.',
      ingredients: ['لحم بلدي ١٣٠ جم', 'بيبر جاك', 'هالبينو', 'صوص عسلي حار'] },
    { id: 'fahm-black', group: 'beef', name: 'فَحْم بلاك', en: 'BLACK', price: 165, kcal: 950, img: 'img/burger-smoke.jpg',
      desc: 'لحم ٢٠٠ جم على الفحم، شيدر مدخّن، بصل مقرمش، وصوص فحم. ساندوتش تقيل بالمعنى الحلو.',
      ingredients: ['لحم بلدي ٢٠٠ جم', 'شيدر مدخّن', 'بصل مقرمش', 'صوص فحم'] },
    { id: 'crispy-fahm', group: 'chicken', name: 'كرسبي فَحْم', en: 'CRISPY', price: 125, kcal: 693, img: 'img/burger-white.jpg', badge: 'مفضّل',
      desc: 'دجاج متبّل من الليل، مغطّى بخلطة مقرشة، ومقلي على حرارة واحدة لحد ما يبقى مقرمش من برّه وطري من جوّه.',
      ingredients: ['دجاج كرسبي', 'كول سلو', 'صوص عسلي حار', 'مخلل'] },
    { id: 'grilled-chicken', group: 'chicken', name: 'جريلد تشيكن', en: 'GRILLED', price: 130, kcal: 610, img: 'img/burger-hand.jpg',
      desc: 'صدر دجاج مشوي على الفحم، شيدر، خس أمريكي، وصوص ماسترد.',
      ingredients: ['صدر دجاج مشوي', 'شيدر', 'خس أمريكي', 'صوص ماسترد'] },
    { id: 'wings-6', group: 'chicken', name: 'وينجز سموكي — ٦ قطع', en: 'WINGS', price: 95, kcal: 890, img: 'img/wings-tray.jpg',
      desc: 'أجنحة مشوية على الفحم، مغطّاة بصوص سموكي، وجنبها رانش شيبوتلي.',
      ingredients: ['٦ أجنحة', 'صوص سموكي', 'رانش شيبوتلي'] },
    { id: 'fahm-fries', group: 'sides', name: 'بطاطس فَحْم', en: 'FRIES', price: 45, kcal: 344, img: 'img/fries-basket.jpg',
      desc: 'بطاطس مقرمشة بالملح والروزماري، مقليّة مرتين.',
      ingredients: ['بطاطس', 'ملح', 'روزماري'] },
    { id: 'loaded-fries', group: 'sides', name: 'فرايز لودد', en: 'LOADED', price: 85, kcal: 1288, img: 'img/fries-cups.jpg', badge: 'للمشاركة',
      desc: 'بطاطس، لحم مفروم، جبن شيدر سايح، صوص فحم، وبصل أخضر.',
      ingredients: ['بطاطس', 'لحم مفروم', 'شيدر سايح', 'صوص فحم', 'بصل أخضر'] },
    { id: 'fries-dip', group: 'sides', name: 'بطاطس بالصوص', en: 'DIPPED', price: 55, kcal: 410, img: 'img/fries-dip.jpg',
      desc: 'بطاطس مقلية مع أي صوص من اختيارك.',
      ingredients: ['بطاطس', 'صوص من اختيارك'] },
    { id: 'fahm-sauce', group: 'sauces', name: 'صوص فَحْم', en: 'SAUCE', price: 20, kcal: 90, img: 'img/sauce-bowls.jpg',
      desc: 'مايونيز مدخّن، فلفل أسود، ورشة فحم. الصوص اللي بيمشي مع كل حاجة.',
      ingredients: ['مايونيز مدخّن', 'فلفل أسود', 'رشة فحم'] },
    { id: 'smoky-sauce', group: 'sauces', name: 'سموكي صوص', en: 'SMOKY', price: 20, kcal: 110, img: 'img/sauce-bowls.jpg',
      desc: 'صوص باربكيو مدخّن بالعسل الأسود.',
      ingredients: ['باربكيو', 'عسل أسود', 'دخان'] },
    { id: 'honey-hot', group: 'sauces', name: 'عسلي حار', en: 'HONEY', price: 20, kcal: 120, img: 'img/sauce-bowls.jpg', badge: 'حار',
      desc: 'عسل، شطة، وليمون. حلو في الأول وحار في الآخر.',
      ingredients: ['عسل', 'شطة', 'ليمون'] },
    { id: 'cola', group: 'drinks', name: 'كولا', en: 'COLA', price: 25, kcal: 152, img: 'img/cola-glass.jpg',
      desc: 'كوب كبير مليان تلج. تحتوي على كافيين.',
      ingredients: ['كولا', 'تلج', 'شريحة ليمون'] },
    { id: 'choc-shake', group: 'drinks', name: 'ميلك شيك شوكولاتة', en: 'SHAKE', price: 65, kcal: 640, img: 'img/shake-cookie.jpg',
      desc: 'آيس كريم شوكولاتة، كريمة، وكوكيز مفتّت فوقه.',
      ingredients: ['آيس كريم شوكولاتة', 'كريمة', 'كوكيز'] },
    { id: 'vanilla-shake', group: 'drinks', name: 'ميلك شيك فانيلا', en: 'VANILLA', price: 60, kcal: 520, img: 'img/shake-bokeh.jpg',
      desc: 'فانيلا بوردوان، لبن طازة، وكريمة مخفوظة.',
      ingredients: ['فانيلا', 'لبن طازة', 'كريمة'] }
  ];

  var FEATURED = ['fahm-double', 'smoky-fahm', 'crispy-fahm', 'loaded-fries'];

  /* ---------- ٢) أدوات صغيرة ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (id) { for (var i = 0; i < MENU.length; i++) { if (MENU[i].id === id) return MENU[i]; } return null; };
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------- ٣) السلة ---------- */
  var CART_KEY = 'fahm-cart-v1';
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '{}') || {}; } catch (e) { cart = {}; }

  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function cartCount() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function cartTotal() { var t = 0; for (var k in cart) { var it = byId(k); if (it) t += it.price * cart[k]; } return t; }

  function addToCart(id, qty) {
    var it = byId(id); if (!it) return;
    cart[id] = (cart[id] || 0) + (qty || 1);
    saveCart(); paintCart();
    toast('اتضاف «' + it.name + '» للسلة');
  }
  function setQty(id, qty) {
    if (qty <= 0) { delete cart[id]; } else { cart[id] = qty; }
    saveCart(); paintCart();
  }

  function paintCart() {
    var count = cartCount();
    $$('.cart-count').forEach(function (el) {
      el.textContent = ar(count);
      el.classList.toggle('is-on', count > 0);
    });
    var body = $('#cartBody'); if (!body) return;
    var keys = Object.keys(cart);
    if (!keys.length) {
      body.innerHTML = '<p class="cart-empty">السلة فاضية لسه.<br>اختار من المنيو اللي يعجبك.</p>';
    } else {
      body.innerHTML = keys.map(function (id) {
        var it = byId(id); if (!it) return '';
        return '<div class="line-item">' +
          '<img src="' + it.img + '" alt="" width="56" height="56" loading="lazy">' +
          '<div><h4>' + it.name + '</h4><p class="li-price">' + it.price + ' ج.م × ' + ar(cart[id]) + '</p></div>' +
          '<div class="qty"><button type="button" data-qty="-" data-id="' + id + '" aria-label="قلل">−</button>' +
          '<span>' + ar(cart[id]) + '</span>' +
          '<button type="button" data-qty="+" data-id="' + id + '" aria-label="زود">+</button></div>' +
        '</div>';
      }).join('');
    }
    var totalEl = $('#cartTotal');
    if (totalEl) totalEl.textContent = cartTotal() + ' ج.م';
    var checkout = $('#cartCheckout');
    if (checkout) checkout.disabled = !keys.length;
  }

  /* ---------- ٤) رسم المنيو ---------- */
  function cardHTML(it) {
    return '<article class="card tilt reveal" data-id="' + it.id + '">' +
      '<div class="card-media"><img src="' + it.img + '" alt="' + it.name + '" width="400" height="400" loading="lazy"></div>' +
      '<div class="card-body">' +
        '<h4>' + it.name + (it.badge ? ' <span class="badge">' + it.badge + '</span>' : '') + '</h4>' +
        '<p>' + it.desc + '</p>' +
        '<div class="card-meta"><span class="kcal">' + ar(it.kcal) + ' سعرة حرارية</span>' +
        '<span class="price">' + it.price + ' <i>ج.م</i></span>' +
        '<button class="card-add" type="button" data-add="' + it.id + '" aria-label="ضيف ' + it.name + ' للسلة">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>' +
        '</button></div>' +
      '</div>' +
      '<a class="card-link" href="item.html?id=' + it.id + '" aria-label="تفاصيل ' + it.name + '"></a>' +
      '<span class="card-glare" aria-hidden="true"></span>' +
    '</article>';
  }

  function renderMenu() {
    var root = $('#menuRoot'); if (!root) return;
    root.innerHTML = GROUPS.map(function (g) {
      var items = MENU.filter(function (it) { return it.group === g.id; });
      return '<section class="menu-group" id="g-' + g.id + '" data-group="' + g.id + '">' +
        '<header class="group-head"><span class="group-num">' + g.num + '</span>' +
        '<h3>' + g.name + '</h3><p>' + g.desc + '</p></header>' +
        '<div class="cards">' + items.map(cardHTML).join('') + '</div>' +
      '</section>';
    }).join('');
  }

  function renderCats() {
    var nav = $('#cats'); if (!nav) return;
    var html = '<button class="cat is-active" type="button" data-filter="all">' +
      '<span class="cat-ring"><span class="cat-all">الكل</span></span><span class="cat-name">الكل</span></button>';
    html += GROUPS.map(function (g) {
      return '<button class="cat" type="button" data-filter="' + g.id + '">' +
        '<span class="cat-ring"><img src="' + g.img + '" alt="" width="200" height="200" loading="lazy"></span>' +
        '<span class="cat-name">' + g.name + '</span></button>';
    }).join('');
    nav.innerHTML = html;
  }

  function applyFilter(group) {
    $$('.cat').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-filter') === group); });
    $$('.menu-group').forEach(function (sec) {
      sec.hidden = !(group === 'all' || sec.getAttribute('data-group') === group);
    });
  }

  /* ---------- ٥) استعراض الأصناف 3D ---------- */
  function renderShowcase() {
    var root = $('#showcaseList'); if (!root) return;
    root.innerHTML = FEATURED.map(function (id, i) {
      var it = byId(id);
      return '<section class="scene" data-scene>' +
        '<span class="ghost-text" data-ghost aria-hidden="true">' + it.en + '</span>' +
        '<div class="scene-inner">' +
          '<div class="scene-visual">' +
            '<div class="scene-blob" aria-hidden="true"></div>' +
            '<img class="scene-img" src="' + it.img + '" alt="' + it.name + '" width="720" height="720" loading="lazy" data-spin>' +
          '</div>' +
          '<div class="scene-copy reveal">' +
            '<p class="scene-index">الصنف رقم ' + ar(i + 1) + '</p>' +
            '<h2 class="scene-name">' + it.name + '</h2>' +
            '<p class="scene-desc">' + it.desc + '</p>' +
            '<div class="scene-facts">' +
              '<span><strong>' + ar(it.kcal) + '</strong> سعرة حرارية</span>' +
              '<span><strong>' + it.price + ' ج.م</strong></span>' +
              '<span>' + it.ingredients.slice(0, 2).join(' · ') + '</span>' +
            '</div>' +
            '<div class="scene-buy">' +
              '<a class="btn btn-solid" href="item.html?id=' + it.id + '">شوف الصنف</a>' +
              '<button class="btn btn-outline" type="button" data-add="' + it.id + '">ضيفه للسلة</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
    }).join('');
  }

  /* ---------- ٦) الميلان 3D على الكروت ---------- */
  function bindTilt() {
    if (reduceMotion || isTouch) return;
    $$('.tilt').forEach(function (el) {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        el.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 9).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 11).toFixed(2) + 'deg) translateY(-3px)';
        el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- ٧) بارالاكس الهيرو + دوران الاستعراض ---------- */
  function bindMotion() {
    if (reduceMotion) return;
    var hero = $('.hero');
    var heroImg = $('.hero-img');
    var blob = $('.hero-blob');
    var ghost = $('.hero .ghost-text');

    if (hero && heroImg && !isTouch) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        heroImg.style.transform = 'translateZ(60px) rotateY(' + (dx * 12).toFixed(2) + 'deg) rotateX(' + (-dy * 10).toFixed(2) + 'deg)';
        if (blob) blob.style.transform = 'translate3d(' + (dx * -18).toFixed(1) + 'px,' + (dy * -18).toFixed(1) + 'px,0)';
        if (ghost) ghost.style.transform = 'translate(' + (50 + dx * 3).toFixed(2) + '%,-50%)';
      });
      hero.addEventListener('pointerleave', function () {
        heroImg.style.transform = '';
        if (blob) blob.style.transform = '';
        if (ghost) ghost.style.transform = '';
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || window.pageYOffset;
        if (heroImg && !isTouch) {
          var hp = Math.min(1, y / Math.max(1, window.innerHeight));
          heroImg.style.translate = '0 ' + (hp * -26).toFixed(1) + 'px';
        }
        $$('[data-scene]').forEach(function (scene) {
          var r = scene.getBoundingClientRect();
          var p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
          p = Math.max(0, Math.min(1, p));
          var img = $('[data-spin]', scene);
          var g = $('[data-ghost]', scene);
          if (img) {
            img.style.transform = 'rotateY(' + ((p - 0.5) * 16).toFixed(1) + 'deg) translateY(' + ((0.5 - p) * 22).toFixed(1) + 'px) scale(' + (0.95 + p * 0.1).toFixed(3) + ')';
          }
          if (g) g.style.transform = 'translate(' + (50 + (p - 0.5) * 8).toFixed(2) + '%,-50%)';
        });
        var bar = $('.topbar'); if (bar) bar.classList.toggle('is-stuck', (window.scrollY || 0) > 12);
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- ٨) الظهور التدريجي ---------- */
  function bindReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    els.forEach(function (e) { if (!e.classList.contains('is-in')) io.observe(e); });
    setTimeout(function () { $$('.reveal').forEach(function (e) { e.classList.add('is-in'); }); }, 2000);
  }

  /* ---------- ٩) التوست ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  /* ---------- ١٠) السلة: الفتح والإغلاق والدفع ---------- */
  function openDrawer() { var d = $('#drawer'); if (d) { d.classList.add('is-open'); document.body.classList.add('is-locked'); } }
  function closeDrawer() { var d = $('#drawer'); if (d) { d.classList.remove('is-open'); document.body.classList.remove('is-locked'); } }
  function openModal() { var m = $('#checkout'); if (m) { m.classList.add('is-open'); document.body.classList.add('is-locked'); paintOrder(); } }
  function closeModal() { var m = $('#checkout'); if (m) { m.classList.remove('is-open'); document.body.classList.remove('is-locked'); } }

  function paintOrder() {
    var lines = $('#orderLines'); if (!lines) return;
    var keys = Object.keys(cart);
    lines.innerHTML = keys.map(function (id) {
      var it = byId(id); if (!it) return '';
      return '<div><span>' + it.name + ' × ' + ar(cart[id]) + '</span><span>' + (it.price * cart[id]) + ' ج.م</span></div>';
    }).join('') + '<div><strong>الإجمالي</strong><strong>' + cartTotal() + ' ج.م</strong></div>';
    var wa = $('#waLink');
    if (wa) {
      var text = 'طلب من فَحْم:\n' + keys.map(function (id) {
        var it = byId(id); return '• ' + it.name + ' × ' + cart[id];
      }).join('\n') + '\nالإجمالي: ' + cartTotal() + ' ج.م';
      wa.href = 'https://wa.me/?text=' + encodeURIComponent(text);
    }
  }

  /* ---------- ١١) صفحة الصنف ---------- */
  function renderItemPage() {
    var wrap = $('#itemRoot'); if (!wrap) return;
    var id = new URLSearchParams(location.search).get('id');
    var it = byId(id) || byId('fahm-double');
    document.title = it.name + ' — فَحْم';

    var group = GROUPS.filter(function (g) { return g.id === it.group; })[0] || GROUPS[0];

    $('#itemCrumb').textContent = it.name;
    $('#itemEyebrow').textContent = group.name;
    $('#itemName').textContent = it.name;
    $('#itemEn').textContent = it.en;
    $('#itemGhost').textContent = it.en;
    $('#itemDesc').textContent = it.desc;
    $('#itemPrice').innerHTML = it.price + ' <i>ج.م</i>';
    $('#itemImg').src = it.img;
    $('#itemImg').alt = it.name;

    var badge = $('#itemBadge');
    if (badge) {
      if (it.badge) { badge.textContent = it.badge; badge.hidden = false; }
      else { badge.hidden = true; }
    }

    $('#itemIngredients').innerHTML = it.ingredients.map(function (x) { return '<li>' + x + '</li>'; }).join('');

    $('#itemSpecs').innerHTML =
      '<div><dt>السعرات الحرارية</dt><dd>' + ar(it.kcal) + ' سعرة</dd></div>' +
      '<div><dt>القسم</dt><dd>' + group.name + '</dd></div>' +
      '<div><dt>وقت التحضير</dt><dd>١٠–١٥ دقيقة</dd></div>' +
      '<div><dt>حساسية محتملة</dt><dd>ممكن يحتوي على جلوتين وألبان</dd></div>';

    var addBtn = $('#itemAdd');
    addBtn.setAttribute('data-add', it.id);
    addBtn.textContent = 'ضيفه للسلة';

    /* الصنف اللي قبله واللي بعده — زي تنقّل الفيديو بين الأصناف */
    var idx = MENU.indexOf(it);
    var prev = MENU[(idx - 1 + MENU.length) % MENU.length];
    var next = MENU[(idx + 1) % MENU.length];
    var pv = $('#itemPrev'), nx = $('#itemNext');
    if (pv) { pv.href = 'item.html?id=' + prev.id; pv.querySelector('strong').textContent = prev.name; }
    if (nx) { nx.href = 'item.html?id=' + next.id; nx.querySelector('strong').textContent = next.name; }

    var rel = MENU.filter(function (x) { return x.group === it.group && x.id !== it.id; }).slice(0, 3);
    if (rel.length < 3) {
      MENU.forEach(function (x) {
        if (rel.length < 3 && x.id !== it.id && rel.indexOf(x) === -1) rel.push(x);
      });
    }
    $('#relatedGrid').innerHTML = rel.map(cardHTML).join('');

    /* الصينية بتتمايل في مساحة 3D: انحراف هادي + استجابة للماوس */
    var tray = $('#itemPlate');
    var stage = $('.item-stage');
    if (tray && stage && !reduceMotion) {
      var t0 = performance.now(), tx = 0, ty = 0, cx = 0, cy = 0;
      (function tick() {
        var t = (performance.now() - t0) / 1000;
        var ax = Math.sin(t * 0.55) * 3.4;
        var ay = Math.cos(t * 0.42) * 2.6;
        cx += (tx - cx) * 0.07;
        cy += (ty - cy) * 0.07;
        tray.style.transform = 'rotateY(' + (ax + cx).toFixed(2) + 'deg) rotateX(' + (ay + cy).toFixed(2) + 'deg) rotateZ(-1.5deg)';
        requestAnimationFrame(tick);
      })();
      if (!isTouch) {
        stage.addEventListener('pointermove', function (e) {
          var r = stage.getBoundingClientRect();
          tx = ((e.clientX - r.left) / r.width - 0.5) * 13;
          ty = -((e.clientY - r.top) / r.height - 0.5) * 10;
        });
        stage.addEventListener('pointerleave', function () { tx = 0; ty = 0; });
      }
    }

    bindTilt();
    bindReveal();
  }

  /* ---------- ١٢) الإنترو ---------- */
  function bindIntro() {
    var intro = $('#intro'); if (!intro) return;
    if (reduceMotion) { intro.classList.add('is-done'); return; }
    var done = false;
    function finish() {
      if (done) return; done = true;
      intro.classList.add('is-split');
      setTimeout(function () { intro.classList.add('is-done'); }, 900);
    }
    setTimeout(finish, 1700);
    intro.addEventListener('click', finish);
    window.addEventListener('wheel', finish, { once: true, passive: true });
    window.addEventListener('touchstart', finish, { once: true, passive: true });
  }

  /* ---------- ١٣) التشغيل ---------- */
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) { e.preventDefault(); addToCart(add.getAttribute('data-add'), 1); return; }

      var q = e.target.closest('[data-qty]');
      if (q) {
        var id = q.getAttribute('data-id');
        setQty(id, (cart[id] || 0) + (q.getAttribute('data-qty') === '+' ? 1 : -1));
        return;
      }

      var f = e.target.closest('[data-filter]');
      if (f) { applyFilter(f.getAttribute('data-filter')); return; }

      if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openDrawer(); return; }
      if (e.target.closest('[data-close-cart]') || e.target.closest('.drawer-backdrop')) { closeDrawer(); return; }
      if (e.target.closest('[data-open-checkout]')) { e.preventDefault(); closeDrawer(); openModal(); return; }
      if (e.target.closest('[data-close-modal]')) { closeModal(); return; }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDrawer(); closeModal(); }
    });

    var m = $('#checkout');
    if (m) m.addEventListener('click', function (e) { if (e.target === m) closeModal(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCats();
    renderMenu();
    renderShowcase();
    paintCart();
    bindGlobal();
    bindIntro();
    bindTilt();
    bindMotion();
    bindReveal();
    if (document.body.hasAttribute('data-page-item')) renderItemPage();
  });
})();
