// Draws the menu, breadcrumbs, next/previous links, the Index and the plan board from assets/site.js.
(function () {
  var site = window.HB_SITE;
  var here = location.pathname.split('/').pop() || 'index.html';
  if (here.indexOf('.') < 0) here += '.html';
  var STATUS = { idea: ['Idea', ''], proposed: ['Proposed', 'c-info'], approved: ['Approved', 'c-ok'], building: ['Being built', 'c-warn'] };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    [].concat(kids == null ? [] : kids).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function link(p, cls) { return el('a', { href: p.file, 'class': cls, 'aria-current': p.file === here ? 'page' : null }, p.title); }
  function chip(status) { var s = STATUS[status] || [status, '']; return el('span', { 'class': 'chip ' + s[1] }, s[0]); }

  // Every page in reading order, each with its category and parent.
  var flat = [];
  site.categories.forEach(function (c) {
    c.pages.forEach(function (p) {
      flat.push({ page: p, cat: c });
      (p.sub || []).forEach(function (s) { flat.push({ page: s, cat: c, parent: p }); });
    });
  });
  var at = -1;
  flat.forEach(function (f, i) { if (f.page.file === here) at = i; });

  function menu() {
    var side = document.querySelector('.side');
    if (!side) return;
    var nav = el('nav', { 'class': 'nav', id: 'menu', 'aria-label': 'Handbook pages' });
    site.categories.forEach(function (c) {
      nav.appendChild(el('div', { 'class': 'grp' }, c.title));
      c.pages.forEach(function (p) {
        if (!p.sub) { nav.appendChild(link(p)); return; }
        var open = p.file === here || p.sub.some(function (s) { return s.file === here; });
        var box = el('div', { 'class': 'sub', id: 'sub-' + p.file.replace('.html', '') }, p.sub.map(function (s) { return link(s); }));
        box.hidden = !open;
        var btn = el('button', { type: 'button', 'class': 'twist', 'aria-expanded': String(open), 'aria-controls': box.id, 'aria-label': 'Pages under ' + p.title }, '▸');
        btn.addEventListener('click', function () { box.hidden = !box.hidden; btn.setAttribute('aria-expanded', String(!box.hidden)); });
        nav.appendChild(el('div', { 'class': 'row' }, [link(p), btn]));
        nav.appendChild(box);
      });
    });
    var toggle = el('button', { type: 'button', 'class': 'menu-btn', 'aria-expanded': 'false', 'aria-controls': 'menu' }, 'Menu');
    toggle.addEventListener('click', function () { toggle.setAttribute('aria-expanded', String(side.classList.toggle('open'))); });
    var brand = el('a', { 'class': 'brand', href: 'index.html' });
    brand.innerHTML = '<b>St<i></i>reEase</b><span>Handbook</span>';
    side.textContent = '';
    side.appendChild(brand); side.appendChild(toggle); side.appendChild(nav);
    var cur = nav.querySelector('[aria-current]');
    if (cur && side.scrollHeight > side.clientHeight) side.scrollTop = Math.max(0, cur.offsetTop - side.clientHeight / 2);
  }

  function crumbs() {
    var main = document.querySelector('main');
    if (!main || at < 1) return;
    var f = flat[at];
    var bar = el('nav', { 'class': 'crumbs', 'aria-label': 'Where you are' }, [el('a', { href: 'contents.html#' + f.cat.id }, f.cat.title)]);
    if (f.parent) { bar.appendChild(el('span', {}, '›')); bar.appendChild(link(f.parent)); }
    bar.appendChild(el('span', {}, '›'));
    bar.appendChild(el('b', {}, f.page.title));
    if (f.page.status) bar.appendChild(chip(f.page.status));
    main.insertBefore(bar, main.firstChild);
  }

  function pager() {
    var p = document.querySelector('.pager');
    if (!p || at < 0) return;
    var prev = flat[at - 1], next = flat[at + 1];
    p.setAttribute('aria-label', 'Next and previous page');
    p.textContent = '';
    p.appendChild(prev ? el('a', { href: prev.page.file }, '← ' + prev.page.title) : el('span'));
    if (next) p.appendChild(el('a', { href: next.page.file }, next.page.title + ' →'));
  }

  function card(p) {
    var kids = [el('h3', {}, p.title), el('p', {}, p.summary)];
    if (p.status) kids.push(el('div', {}, [chip(p.status)]));
    return el('a', { 'class': 'card', href: p.file }, kids);
  }

  function contents() {
    var out = document.getElementById('contents');
    if (!out) return;
    var jump = el('div', { 'class': 'chips' });
    out.appendChild(jump);
    site.categories.forEach(function (c, i) {
      jump.appendChild(el('a', { 'class': 'chip', href: '#' + c.id }, (i + 1) + '. ' + c.title));
      var rows = [];
      c.pages.forEach(function (p, j) {
        var n = (i + 1) + '.' + (j + 1);
        rows.push(row(n, p, ''));
        (p.sub || []).forEach(function (s, k) { rows.push(row(n + '.' + (k + 1), s, 'child')); });
      });
      out.appendChild(el('section', { id: c.id }, [
        el('div', { 'class': 'sec-head' }, [el('h2', {}, (i + 1) + '. ' + c.title), el('p', {}, c.summary)]),
        el('ul', { 'class': 'toc' }, rows)]));
    });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
  function row(n, p, cls) {
    var head = [link(p)];
    if (p.status) head.push(chip(p.status));
    return el('li', { 'class': cls }, [el('span', { 'class': 'num' }, n), el('div', {}, [el('div', { 'class': 'head' }, head), el('p', {}, p.summary)])]);
  }

  function planBoard() {
    var out = document.getElementById('plan-board');
    if (!out) return;
    var all = flat.filter(function (f) { return f.cat.id === 'plans' && f.page.status; }).map(function (f) { return f.page; });
    ['building', 'approved', 'proposed', 'idea'].forEach(function (s) {
      var list = all.filter(function (p) { return p.status === s; });
      if (!list.length) return;
      out.appendChild(el('h3', { 'class': 'board-h' }, [chip(s), ' ' + list.length + (list.length === 1 ? ' plan' : ' plans')]));
      out.appendChild(el('div', { 'class': 'grid g3' }, list.map(card)));
    });
    var done = flat.filter(function (f) { return f.page.built; }).map(function (f) { return f.page; });
    if (done.length) {
      out.appendChild(el('h3', { 'class': 'board-h' }, 'Built from a plan, now part of the architecture'));
      out.appendChild(el('div', { 'class': 'grid g3' }, done.map(function (p) { return card({ file: p.file, title: p.title, summary: 'Built ' + p.built + '. ' + p.summary }); })));
    }
  }

  menu(); crumbs(); pager(); contents(); planBoard();
  var s = document.createElement('script'); s.src = 'assets/search.js'; document.body.appendChild(s);
})();
