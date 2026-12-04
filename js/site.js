(function () {
  var root = document.documentElement;
  function label() {
    var b = document.querySelector('.theme-toggle');
    if (!b) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    b.querySelector('.tt-icon').textContent = dark ? '☀' : '☾';
    b.querySelector('.tt-label').textContent = dark ? 'Day' : 'Night';
  }
  // Links that scripts add after the page loads (the visitor globe) follow the build's tab rule: another website or
  // a PDF opens in a new tab, a page of this site stays in this tab. The build already marks the page's own links.
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.target || a.closest('.topbar')) return;
    var h = a.getAttribute('href') || '';
    if (h.charAt(0) === '#' || h.indexOf('mailto:') === 0) return;
    if (a.origin === location.origin && !/\.pdf$/i.test(a.pathname)) return;
    a.target = '_blank';
    a.rel = (a.rel ? a.rel + ' ' : '') + 'noopener';
  });
  document.addEventListener('DOMContentLoaded', function () {
    label();
    var b = document.querySelector('.theme-toggle');
    if (b) b.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) {}
      label();
    });
    // highlight the current section in the contents list
    var links = [].slice.call(document.querySelectorAll('.toc a[href^="#"]'));
    if (links.length && 'IntersectionObserver' in window) {
      var byId = {};
      links.forEach(function (a) { byId[decodeURIComponent(a.getAttribute('href').slice(1))] = a; });
      var heads = [].slice.call(document.querySelectorAll('.article h2[id]'));
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) { l.classList.remove('active'); });
          var a = byId[e.target.id];
          if (a) a.classList.add('active');
        });
      }, { rootMargin: '-80px 0px -70% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
    // copy buttons on code blocks
    document.querySelectorAll('pre.code').forEach(function (pre) {
      var btn = document.createElement('button');
      btn.className = 'copy-btn'; btn.type = 'button'; btn.textContent = 'Copy';
      btn.addEventListener('click', function () {
        var text = pre.querySelector('code').innerText;
        var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1400); };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { btn.textContent = 'Press Ctrl+C'; });
      });
      pre.appendChild(btn);
    });
  });
})();
