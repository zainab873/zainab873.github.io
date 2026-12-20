(function () {
  var roles = ['Computer Science Student', 'Web Developer', 'Software Developer', 'AI & IoT Enthusiast'];
  var el = document.getElementById('typed');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var r = 0, c = roles[0].length, del = true;
  function tick() {
    var w = roles[r], d = del ? 40 : 85;
    el.textContent = w.slice(0, c);
    if (!del && c === w.length) { del = true; d = 1500; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; d = 350; }
    else { c += del ? -1 : 1; }
    setTimeout(tick, d);
  }
  if (!reduce) setTimeout(tick, 1800);

  var b = document.getElementById('burger'), m = document.getElementById('menu');
  function set(o) { m.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); b.innerHTML = o ? '&#10005;' : '&#9776;'; }
  b.addEventListener('click', function () { set(!m.classList.contains('open')); });
  m.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });

  var note = document.getElementById('note'), addr = document.getElementById('addr');
  function select() { var s = window.getSelection(), g = document.createRange(); g.selectNodeContents(addr); s.removeAllRanges(); s.addRange(g); }
  document.getElementById('copy').addEventListener('click', function () {
    var t = addr.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function () { note.textContent = 'Email address copied.'; }, function () { select(); note.textContent = 'Press Ctrl+C or long-press to copy.'; });
    } else { select(); note.textContent = 'Press Ctrl+C or long-press to copy.'; }
  });
  var root = document.documentElement, tb = document.getElementById('theme');
  function eff() { var a = root.getAttribute('data-theme'); if (a) return a; return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function paint() { var d = eff() === 'dark'; tb.innerHTML = d ? '&#9728;' : '&#9790;'; tb.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme'); }
  tb.addEventListener('click', function () { var n = eff() === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', n); try { localStorage.setItem('zs-theme', n); } catch (e) {} paint(); });
  paint();
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
