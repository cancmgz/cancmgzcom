(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* ------------------------------------------------------------------
     i18n
  ------------------------------------------------------------------ */
  var dict = {
    tr: {
      'meta.title': 'Can Camgöz · Yazılım Geliştirici',
      skip: 'İçeriğe geç',
      'nav.about': 'Hakkımda',
      'nav.elsewhere': 'Bağlantılar',
      'nav.contact': 'İletişim',
      'hero.eyebrow': 'Yazılım geliştirici · Türkiye',
      'hero.hello': 'Merhaba, ben Can.',
      'hero.tagline': 'Karmaşık arayüzler için basit ve güzel şeyler yapıyorum.',
      'hero.cta': 'Bana yaz',
      'hero.secondary': 'Beni nerede bulabilirsin?',
      'about.title': 'Hakkımda',
      'about.p1': 'Karmaşık arayüzler için basit ve güzel şeyler oluşturmak, işimle ilgili en çok keyif aldığım şey. Ayrıca güzel, minimal ürünler üretmek ve yeni dünyalar keşfetmekle ilgileniyorum.',
      'about.listLabel': 'İlkeler',
      'about.k1.t': 'Sadelik',
      'about.k1.d': 'Karmaşıklığı kullanıcıya değil, koda bırakmak.',
      'about.k2.t': 'Zanaat',
      'about.k2.d': 'Küçük detaylar, büyük farklar yaratır.',
      'about.k3.t': 'Merak',
      'about.k3.d': 'Yeni dünyalar keşfetmek; ekranın içinde ve dışında.',
      'elsewhere.title': 'Bağlantılar',
      'elsewhere.sub': 'Yazdığım tweetler, çektiğim fotoğraflar ve bir satranç daveti.',
      'chess.title': 'Benimle satranç oyna',
      'chess.rapid': 'Rapid',
      'chess.best': 'En iyi',
      'chess.tactics': 'Taktik',
      'chess.record': 'G / M / B',
      'chess.loading': 'Canlı istatistikler yükleniyor…',
      'chess.live': 'Chess.com üzerinden canlı · son görülme {ago}',
      'chess.error': 'İstatistiklere şu an ulaşılamıyor; profil yine de bir tık uzakta.',
      'x.title': 'Tweetlerim',
      'photos.title': 'Çektiğim fotoğraflar',
      'linkedin.title': 'Profesyonel geçmiş',
      'github.title': 'Kod ve projeler',
      'facebook.title': 'Facebook',
      'contact.title': 'İletişim',
      'contact.intro': 'Bana herhangi bir sorunuz olursa, bir e-posta uzağımdayım.',
      'contact.copy': 'Kopyala',
      'contact.copied': 'E-posta adresi kopyalandı',
      'footer.note': 'Sade tutuldu. Çerez yok, takip yok.',
      'ui.theme': 'Temayı değiştir',
      'ui.lang': 'Switch to English',
      'ui.langShort': 'EN'
    },
    en: {
      'meta.title': 'Can Camgöz · Software Developer',
      skip: 'Skip to content',
      'nav.about': 'About',
      'nav.elsewhere': 'Elsewhere',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Software developer · Türkiye',
      'hero.hello': "Hi, I'm Can.",
      'hero.tagline': 'I make simple, beautiful things for complex interfaces.',
      'hero.cta': 'Say hello',
      'hero.secondary': 'Where to find me',
      'about.title': 'About',
      'about.p1': 'Building simple and beautiful things for complex interfaces is what I enjoy most about my work. I also love crafting minimal products and exploring new worlds.',
      'about.listLabel': 'Principles',
      'about.k1.t': 'Simplicity',
      'about.k1.d': 'Leave the complexity to the code, not to the user.',
      'about.k2.t': 'Craft',
      'about.k2.d': 'Small details make big differences.',
      'about.k3.t': 'Curiosity',
      'about.k3.d': 'Exploring new worlds, on screen and off.',
      'elsewhere.title': 'Elsewhere',
      'elsewhere.sub': 'Things I tweet, photos I take, and an open invitation to a game of chess.',
      'chess.title': 'Play chess with me',
      'chess.rapid': 'Rapid',
      'chess.best': 'Best',
      'chess.tactics': 'Tactics',
      'chess.record': 'W / L / D',
      'chess.loading': 'Loading live stats…',
      'chess.live': 'Live from Chess.com · last seen {ago}',
      'chess.error': "Stats aren't reachable right now, but the profile is one click away.",
      'x.title': 'My tweets',
      'photos.title': 'Photos I took',
      'linkedin.title': 'Professional background',
      'github.title': 'Code & projects',
      'facebook.title': 'Facebook',
      'contact.title': 'Contact',
      'contact.intro': "If you have any questions, I'm just an email away.",
      'contact.copy': 'Copy',
      'contact.copied': 'Email address copied',
      'footer.note': 'Kept simple. No cookies, no tracking.',
      'ui.theme': 'Toggle theme',
      'ui.lang': 'Türkçeye geç',
      'ui.langShort': 'TR'
    }
  };

  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'tr';
  var chessState = null;

  function t(key) { return (dict[lang] && dict[lang][key]) || dict.tr[key] || key; }

  function applyLang() {
    root.setAttribute('lang', lang);
    document.title = t('meta.title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    var lb = document.getElementById('lang-toggle');
    if (lb) {
      lb.setAttribute('aria-label', t('ui.lang'));
      lb.querySelector('[data-lang-label]').textContent = t('ui.langShort');
    }
    var tb = document.getElementById('theme-toggle');
    if (tb) tb.setAttribute('aria-label', t('ui.theme'));
    renderChess();
  }

  document.getElementById('lang-toggle').addEventListener('click', function () {
    lang = lang === 'tr' ? 'en' : 'tr';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    applyLang();
  });

  /* ------------------------------------------------------------------
     Theme
  ------------------------------------------------------------------ */
  var mql = window.matchMedia('(prefers-color-scheme: dark)');
  function currentTheme() {
    var a = root.getAttribute('data-theme');
    if (a === 'light' || a === 'dark') return a;
    return mql.matches ? 'dark' : 'light';
  }
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ------------------------------------------------------------------
     Header shadow + active nav
  ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var navLinks = {};
    document.querySelectorAll('.site-nav a').forEach(function (a) { navLinks[a.getAttribute('href').slice(1)] = a; });
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = navLinks[e.target.id];
        if (link && e.isIntersecting) {
          Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.remove('is-active'); });
          link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { navObs.observe(s); });

    /* Reveal on scroll */
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      revObs.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------------------------
     Card spotlight
  ------------------------------------------------------------------ */
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (ev) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      card.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  /* ------------------------------------------------------------------
     Copy email
  ------------------------------------------------------------------ */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { showToast(t('contact.copied')); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ------------------------------------------------------------------
     Live chess.com stats (public API, CORS enabled)
  ------------------------------------------------------------------ */
  var CHESS_USER = 'cancmgz';
  var CACHE_KEY = 'chess-cache-v1';
  var CACHE_TTL = 10 * 60 * 1000;

  function timeAgo(sec) {
    var diff = Math.max(0, Date.now() / 1000 - sec);
    var units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }) : null;
    for (var i = 0; i < units.length; i++) {
      if (diff >= units[i][1]) {
        var v = Math.floor(diff / units[i][1]);
        return rtf ? rtf.format(-v, units[i][0]) : v + ' ' + units[i][0];
      }
    }
    return rtf ? rtf.format(0, 'minute') : 'now';
  }

  function renderChess() {
    var box = document.getElementById('chess-stats');
    var meta = document.querySelector('[data-chess-meta]');
    if (!box || !meta || !chessState) return;
    if (chessState === 'error') {
      meta.removeAttribute('data-i18n');
      meta.textContent = t('chess.error');
      return;
    }
    var s = chessState.stats || {};
    var rapid = s.chess_rapid || {};
    var fmt = function (n) { return typeof n === 'number' ? n.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US') : '—'; };
    var set = function (k, v, small) {
      var el = box.querySelector('[data-stat="' + k + '"]');
      if (el) { el.textContent = v; el.classList.toggle('is-small', !!small); }
    };
    set('rapid', fmt(rapid.last && rapid.last.rating));
    set('best', fmt(rapid.best && rapid.best.rating));
    set('tactics', fmt(s.tactics && s.tactics.highest && s.tactics.highest.rating));
    var r = rapid.record;
    set('record', r ? r.win + ' / ' + r.loss + ' / ' + r.draw : '—', true);
    meta.removeAttribute('data-i18n');
    var seen = chessState.profile && chessState.profile.last_online;
    meta.textContent = seen ? t('chess.live').replace('{ago}', timeAgo(seen)) : t('chess.live').replace(' · {ago}', '').replace('{ago}', '');
  }

  function loadChess() {
    try {
      var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.at < CACHE_TTL) { chessState = cached.data; renderChess(); return; }
    } catch (e) {}
    if (!window.fetch) { chessState = 'error'; renderChess(); return; }
    var base = 'https://api.chess.com/pub/player/' + CHESS_USER;
    var get = function (u) { return fetch(u, { headers: { Accept: 'application/json' } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); };
    Promise.all([get(base + '/stats'), get(base).catch(function () { return null; })])
      .then(function (res) {
        chessState = { stats: res[0], profile: res[1] };
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: chessState })); } catch (e) {}
        renderChess();
      })
      .catch(function () { chessState = 'error'; renderChess(); });
  }

  /* ------------------------------------------------------------------
     Init
  ------------------------------------------------------------------ */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  applyLang();
  loadChess();
})();
