(function () {
  var root = document.documentElement;

  /* ── 다크 모드 전환 ── */
  var btn = document.getElementById('themeBtn');
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function renderLabel() {
    if (!btn) return;
    btn.innerHTML = currentTheme() === 'dark'
      ? '◑ <span class="txt">LIGHT</span>'
      : '◐ <span class="txt">DARK</span>';
  }
  if (btn) {
    renderLabel();
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      renderLabel();
    });
  }

  /* ── Blog 페이지 태그 필터 (/blog/?tag=이름 으로도 열 수 있다) ── */
  var chips = document.querySelectorAll('.chip[data-filter]');
  if (!chips.length) return;

  function applyFilter(tag) {
    var found = false;
    chips.forEach(function (c) {
      var on = c.getAttribute('data-filter') === tag;
      if (on) found = true;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!found) { tag = 'all'; chips[0].setAttribute('aria-pressed', 'true'); }

    document.querySelectorAll('.posts li').forEach(function (li) {
      var tags = (li.getAttribute('data-tags') || '').split(' ');
      li.hidden = tag !== 'all' && tags.indexOf(tag) === -1;
    });
    document.querySelectorAll('.year-block').forEach(function (block) {
      block.hidden = !block.querySelector('li:not([hidden])');
    });
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var tag = c.getAttribute('data-filter');
      applyFilter(tag);
      try {
        var url = new URL(window.location.href);
        if (tag === 'all') url.searchParams.delete('tag'); else url.searchParams.set('tag', tag);
        history.replaceState(null, '', url);
      } catch (e) {}
    });
  });

  var initial = new URLSearchParams(window.location.search).get('tag');
  if (initial) applyFilter(initial);
})();
