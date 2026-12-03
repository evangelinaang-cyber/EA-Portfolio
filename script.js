(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme');

  // Theme: saved choice, else system preference
  function systemDark() { return window.matchMedia('(prefers-color-scheme: dark)').matches; }
  function apply(mode) {
    root.setAttribute('data-theme', mode);
    btn.setAttribute('aria-pressed', mode === 'dark');
    btn.textContent = mode === 'dark' ? 'Light mode' : 'Dark mode';
  }
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  apply(saved || (systemDark() ? 'dark' : 'light'));
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Experience filter
  var chips = document.querySelectorAll('.chip');
  var items = document.querySelectorAll('.timeline > li');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip); });
      items.forEach(function (li) {
        var cats = li.getAttribute('data-cat').split(' ');
        li.hidden = !(f === 'all' || cats.indexOf(f) !== -1);
      });
    });
  });

  // Highlight current section in nav
  var links = document.querySelectorAll('nav a');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(function (a) { a.classList.remove('active'); });
        map[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
