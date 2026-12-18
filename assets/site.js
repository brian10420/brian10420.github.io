// Shared by every page: scroll reveal, dark mode, EN/中文 switch, BibTeX copy.
// The inline head script has already set data-theme and data-lang before first paint.
(function () {
  var root = document.documentElement;
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.07 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // Dark mode
  var tbtn = document.getElementById('theme-toggle');
  function syncTheme() { if (tbtn) tbtn.textContent = root.getAttribute('data-theme') === 'dark' ? '🌙' : '☀️'; }
  syncTheme();
  if (tbtn) tbtn.addEventListener('click', function () {
    if (root.getAttribute('data-theme') === 'dark') { root.removeAttribute('data-theme'); store('theme', 'light'); }
    else { root.setAttribute('data-theme', 'dark'); store('theme', 'dark'); }
    syncTheme();
  });

  // Language
  var lbtn = document.getElementById('lang-toggle');
  var titleEn = document.title, titleZh = document.body.getAttribute('data-title-zh');
  function applyLang(l) {
    root.setAttribute('data-lang', l);
    root.lang = l === 'zh' ? 'zh-Hant' : 'en';
    if (titleZh) document.title = l === 'zh' ? titleZh : titleEn;
    if (lbtn) {
      lbtn.textContent = l === 'zh' ? 'EN' : '中文';
      lbtn.setAttribute('aria-label', l === 'zh' ? 'Switch to English' : '切換為中文');
      lbtn.title = lbtn.getAttribute('aria-label');
    }
  }
  applyLang(root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en');
  if (lbtn) lbtn.addEventListener('click', function () {
    var l = root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
    store('lang', l);
    applyLang(l);
    if (window.URL && window.history && history.replaceState) {
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u); }
    }
  });

  // Copy BibTeX
  document.querySelectorAll('.copy-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var pre = document.getElementById(b.getAttribute('data-target'));
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent).then(function () {
        var old = b.innerHTML; b.textContent = '✓'; setTimeout(function () { b.innerHTML = old; }, 1200);
      });
    });
  });
})();
