// The search bar at the top of every page. Loaded by shell.js. The data is only fetched when someone uses it.
// Written pages: assets/search-index.js. Endpoints, database tables and tests: their own data files.
(function () {
  var main = document.querySelector('main');
  var site = window.HB_SITE;
  if (!main || !site) return;
  var here = location.pathname.split('/').pop() || 'index.html';
  if (here.indexOf('.') < 0) here += '.html';

  var pages = {};
  site.categories.forEach(function (c) {
    c.pages.forEach(function (p) {
      [p].concat(p.sub || []).forEach(function (s) { pages[s.file] = { title: s.title, summary: s.summary, cat: c.title }; });
    });
  });

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  var box = el('div', { 'class': 'search', role: 'search' });
  var input = el('input', { type: 'search', placeholder: 'Search the whole handbook   ( press / )', 'aria-label': 'Search the whole handbook', autocomplete: 'off', 'aria-controls': 'search-results' });
  var out = el('div', { id: 'search-results', 'class': 'search-results', 'aria-live': 'polite' });
  out.hidden = true;
  box.appendChild(input); box.appendChild(out);
  main.insertBefore(box, main.firstChild);

  /* ---- loading ---- */
  var records = null, loading = null;
  function script(src) {
    return new Promise(function (done) {
      if (document.querySelector('script[src="' + src + '"]')) return done();
      var s = el('script', { src: src });
      s.onload = s.onerror = function () { done(); }; // a missing file only means fewer results
      document.head.appendChild(s);
    });
  }
  function load() {
    if (loading) return loading;
    loading = Promise.all([
      script('assets/search-index.js'), script('assets/openapi.js'), script('assets/schema.js'),
      // The test files build on each other, so one after another.
      script('assets/tests-core.js').then(function () { return script('assets/tests-a.js'); })
        .then(function () { return script('assets/tests-b.js'); }).then(function () { return script('assets/tests-c.js'); })
    ]).then(build);
    return loading;
  }
  function plain(s) { return String(s).replace(/\*\*|`/g, ''); }
  function build() {
    records = [];
    // boost: an explanation outranks a list entry with the same words.
    function add(title, where, url, text, extra, boost) {
      records.push({ boost: boost || 0, title: title, where: where, url: url, text: text, low: (title + ' ' + (extra || '') + ' ' + text).toLowerCase(), head: (title + ' ' + (extra || '')).toLowerCase() });
    }
    var seen = {};
    (window.HB_SEARCH || []).forEach(function (e) {
      var p = pages[e.p];
      if (!p) return;
      var first = !seen[e.p];
      seen[e.p] = true;
      add(e.h || p.title, p.cat + (e.h ? ' › ' + p.title : ''), e.p + (e.a ? '#' + e.a : ''), (first ? p.summary + ' ' : '') + e.x, first ? p.title : '', 25);
    });
    var spec = window.HB_OPENAPI;
    if (spec) Object.keys(spec.paths).forEach(function (path) {
      Object.keys(spec.paths[path]).forEach(function (m) {
        var op = spec.paths[path][m], name = m.toUpperCase() + ' ' + path;
        add(name, 'API reference' + (op.tags ? ' › ' + op.tags[0] : ''), 'api.html?op=' + encodeURIComponent(name), (op.summary || '') + '. ' + (op.description || ''));
      });
    });
    (window.HB_SCHEMA || []).forEach(function (t) {
      add(t.name, 'Database table', 'database.html#table-' + t.name, 'Columns: ' + t.cols.map(function (c) { return c.name; }).join(', '));
    });
    (window.TESTS || []).forEach(function (t) {
      add(t.id + ' ' + plain(t.title), 'Tester guide', 'testing-guide.html#t-' + t.id, plain([t.pre].concat(t.steps || [], t.expect || []).join(' ')));
    });
  }

  /* ---- searching ---- */
  function find(words) {
    var found = [];
    records.forEach(function (r, i) {
      var score = r.boost;
      for (var k = 0; k < words.length; k++) {
        var at = r.low.indexOf(words[k]);
        if (at < 0) return;
        if (r.head.indexOf(words[k]) >= 0) score += 10;
        for (var n = 0; at >= 0 && n < 5; n++) { score += 1; at = r.low.indexOf(words[k], at + words[k].length); }
      }
      if (words.length > 1 && r.low.indexOf(words.join(' ')) >= 0) score += 8;
      found.push({ r: r, score: score, i: i });
    });
    found.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    return found.map(function (f) { return f.r; });
  }
  // Text with the searched words marked, built from text nodes so nothing is read as HTML.
  function marked(node, text, words) {
    var low = text.toLowerCase(), i = 0;
    while (i < text.length) {
      var best = -1, len = 0;
      words.forEach(function (w) { var at = low.indexOf(w, i); if (at >= 0 && (best < 0 || at < best)) { best = at; len = w.length; } });
      if (best < 0) break;
      node.appendChild(document.createTextNode(text.slice(i, best)));
      node.appendChild(el('mark', {}, text.slice(best, best + len)));
      i = best + len;
    }
    node.appendChild(document.createTextNode(text.slice(i)));
    return node;
  }
  function snippet(text, words) {
    var low = text.toLowerCase(), at = -1;
    words.forEach(function (w) { var k = low.indexOf(w); if (k >= 0 && (at < 0 || k < at)) at = k; });
    var from = Math.max(0, at - 60);
    return (from ? '…' : '') + text.slice(from, from + 170) + (text.length > from + 170 ? '…' : '');
  }
  var limit = 20;
  function draw() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    out.textContent = '';
    out.hidden = !words.length || input.value.trim().length < 2;
    if (out.hidden) return;
    if (!records) { out.appendChild(el('p', { 'class': 'search-note' }, 'Loading…')); return; }
    var list = find(words);
    out.appendChild(el('p', { 'class': 'search-note' }, list.length ? list.length + (list.length === 1 ? ' result' : ' results') : 'Nothing found. Try fewer or shorter words.'));
    list.slice(0, limit).forEach(function (r) {
      var a = el('a', { href: r.url, 'class': 'hit' });
      a.appendChild(el('span', { 'class': 'where' }, r.where));
      a.appendChild(marked(el('b'), r.title, words));
      a.appendChild(marked(el('span'), snippet(r.text, words), words));
      a.addEventListener('click', function () { out.hidden = true; });
      out.appendChild(a);
    });
    if (list.length > limit) {
      var more = el('button', { type: 'button', 'class': 'more' }, 'Show more');
      more.addEventListener('click', function (e) { e.stopPropagation(); limit += 40; draw(); });
      out.appendChild(more);
    }
  }
  function start() { load().then(draw); }
  var quiet = false;
  input.addEventListener('focus', function () { if (!quiet) { start(); draw(); } });
  input.addEventListener('input', function () { limit = 20; start(); draw(); });
  box.addEventListener('keydown', function (e) {
    var hits = [].slice.call(out.querySelectorAll('.hit')), at = hits.indexOf(document.activeElement);
    if (e.key === 'Escape') { quiet = true; input.focus(); quiet = false; out.hidden = true; e.preventDefault(); }
    else if (e.key === 'ArrowDown' && hits.length) { hits[Math.min(at + 1, hits.length - 1)].focus(); e.preventDefault(); }
    else if (e.key === 'ArrowUp' && at >= 0) { (at ? hits[at - 1] : input).focus(); e.preventDefault(); }
    else if (e.key === 'Enter' && document.activeElement === input && hits.length) { hits[0].click(); e.preventDefault(); }
  });
  document.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); input.focus(); input.select(); }
  });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) out.hidden = true; });

  /* ---- arriving at a result ---- */
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function go() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    var target = document.getElementById(h);
    if (!target && h.charAt(0) === '~') {
      target = [].filter.call(main.querySelectorAll('section h2, section h3'), function (n) { return slug(n.textContent) === h.slice(1); })[0];
      if (target) target = target.closest('section');
    }
    if (!target) return;
    for (var d = target; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
    target.scrollIntoView();
  }
  window.addEventListener('hashchange', go);
  window.addEventListener('load', function () { setTimeout(go, 80); });
})();
