/* Tester guide: renders window.TESTS, keeps each tester's progress, saves it to a file and loads it back.
   No server: the browser's own storage is a convenience copy; the DOWNLOADED FILE is the real save. */
(function () {
  'use strict';
  var STORE = 'storeease-tester-progress-v1';
  var STATUS = { '': 'Not run', pass: 'Pass', fail: 'Fail', blocked: 'Blocked', skip: 'Skipped' };
  var tests = window.TESTS || [], areas = window.AREAS || [], glossary = window.GLOSSARY || [];
  var listVersion = window.LIST_VERSION;
  var state = load() || fresh();
  var dirty = false, lastSaved = state.savedAt || null;

  function fresh() { return { app: 'storeease-tester', format: 1, listVersion: listVersion, tester: '', device: '', environment: '', started: today(), results: {} }; }
  function today() { return new Date().toISOString().slice(0, 10); }
  function load() { try { var s = JSON.parse(localStorage.getItem(STORE)); return s && s.results ? s : null; } catch (e) { return null; } }
  function keep() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* private window: the file is the save anyway */ } }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---- text: **bold**, `code`, and glossary terms explained on hover or tap (first use in each block) ---- */
  var terms = [];
  glossary.forEach(function (g) { [g.t].concat(g.a || []).forEach(function (w) { terms.push({ w: w, g: g }); }); });
  terms.sort(function (a, b) { return b.w.length - a.w.length; });
  var termRe = terms.length ? new RegExp('(^|[^A-Za-z0-9])(' + terms.map(function (t) { return t.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?![A-Za-z0-9])', 'gi') : null;
  function lookup(word) { var l = word.toLowerCase(); for (var i = 0; i < terms.length; i++) if (terms[i].w.toLowerCase() === l) return terms[i].g; return null; }
  function rich(text, used) {
    var parts = esc(text).split(/(`[^`]+`)/);
    return parts.map(function (p) {
      if (p.charAt(0) === '`' && p.length > 2) return '<code>' + p.slice(1, -1) + '</code>';
      p = p.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      if (!termRe || !used) return p;
      return p.split(/(<[^>]+>)/).map(function (seg) {
        if (seg.charAt(0) === '<') return seg;
        return seg.replace(termRe, function (m, pre, word) {
          var g = lookup(word); if (!g || used[g.t]) return m;
          used[g.t] = true; return pre + '<span class="g" tabindex="0" data-tip="' + esc(g.d) + '">' + word + '</span>';
        });
      }).join('');
    }).join('');
  }
  function list(items, tag, used) { return '<' + tag + '>' + items.map(function (i) { return '<li>' + rich(i, used) + '</li>'; }).join('') + '</' + tag + '>'; }

  /* ---- render ---- */
  function r(id) { return state.results[id] || { s: '', c: '' }; }
  function isNew(t) { return state.listVersion && t.added && t.added > state.listVersion; }
  function testHtml(t) {
    var used = {}, res = r(t.id);
    var radios = Object.keys(STATUS).map(function (k) {
      return '<label class="' + k + '"><input type="radio" name="s-' + t.id + '" value="' + k + '"' + (res.s === k ? ' checked' : '') + '> ' + STATUS[k] + '</label>';
    }).join('');
    return '<details class="tg-t" id="t-' + t.id + '" data-id="' + t.id + '"><summary><span class="tg-id">' + t.id + '</span><span class="tg-title">' + rich(t.title, null) + '</span>' +
      (isNew(t) ? '<span class="tg-new">NEW</span>' : '') + '<span class="tg-has-note">' + (res.c ? '💬' : '') + '</span>' +
      '<span class="tg-chip ' + res.s + '">' + STATUS[res.s] + '</span></summary><div class="tg-body">' +
      '<div class="tg-meta"><span><b>Who you are:</b> ' + esc(t.who) + '</span>' + (t.pre ? '<span><b>Before you start:</b> ' + rich(t.pre, used) + '</span>' : '') + '</div>' +
      '<div><h4>Steps</h4>' + list(t.steps, 'ol', used) + '</div>' +
      '<div><h4>You should see</h4>' + list(t.expect, 'ul', used) + '</div>' +
      '<div><h4>Your result</h4><div class="tg-status">' + radios + '</div></div>' +
      '<div><h4>Comment (what you saw, anything odd; this is saved in your file)</h4><textarea rows="3" data-note="' + t.id + '" placeholder="Optional for Pass. For Fail or Blocked, write what happened and what you expected.">' + esc(res.c || '') + '</textarea></div>' +
      '<div class="tg-meta"><span>' + (res.t ? 'Last changed ' + esc(res.t) : 'Not touched yet') + '</span></div></div></details>';
  }
  function visible(t) {
    var f = filters(); var res = r(t.id);
    if (f.area && t.id.split('-')[0] !== f.area) return false;
    if (f.status === 'todo' ? res.s !== '' : f.status && res.s !== f.status) return false;
    if (f.onlyNew && !isNew(t)) return false;
    if (f.q && (t.id + ' ' + t.title + ' ' + t.steps.join(' ')).toLowerCase().indexOf(f.q) < 0) return false;
    return true;
  }
  function filters() { return { area: $('f-area').value, status: $('f-status').value, q: $('f-q').value.trim().toLowerCase(), onlyNew: $('f-new').checked }; }
  function render() {
    var openIds = {}; [].forEach.call(document.querySelectorAll('.tg-t[open]'), function (d) { openIds[d.dataset.id] = 1; });
    var out = '', shown = 0;
    areas.forEach(function (a) {
      var ts = tests.filter(function (t) { return t.id.split('-')[0] === a.k && visible(t); });
      if (!ts.length) return; shown += ts.length;
      out += '<section class="tg-area" id="area-' + a.k + '"><h3>' + esc(a.n) + ' <span class="tg-chip">' + a.k + '</span></h3><p>' + rich(a.d, null) + '</p>' + ts.map(testHtml).join('') + '</section>';
    });
    $('tg-list').innerHTML = out || '<p class="tg-empty">No test matches these filters.</p>';
    Object.keys(openIds).forEach(function (id) { var d = $('t-' + id); if (d) d.open = true; });
    summary();
  }
  function summary() {
    var c = { pass: 0, fail: 0, blocked: 0, skip: 0, '': 0 };
    tests.forEach(function (t) { c[r(t.id).s]++; });
    var n = tests.length, done = n - c[''];
    $('tg-meter').innerHTML = ['pass', 'fail', 'blocked', 'skip'].map(function (k) { return '<i class="' + k[0] + '" style="width:' + (100 * c[k] / n) + '%"></i>'; }).join('');
    $('tg-counts').innerHTML = '<span><b>' + done + '</b> of <b>' + n + '</b> done (' + Math.round(100 * done / n) + '%)</span><span>Pass <b>' + c.pass + '</b></span><span>Fail <b>' + c.fail + '</b></span><span>Blocked <b>' + c.blocked + '</b></span><span>Skipped <b>' + c.skip + '</b></span><span>Not run <b>' + c[''] + '</b></span>';
    $('tg-save-state').innerHTML = dirty ? '<span class="tg-dirty">Not saved to a file yet: press Save my progress</span>' : '<span class="tg-clean">' + (lastSaved ? 'Saved to a file ' + esc(lastSaved) : 'Nothing changed yet') + '</span>';
  }
  function touch() { dirty = true; state.listVersion = state.listVersion || listVersion; keep(); summary(); }

  /* ---- events ---- */
  document.addEventListener('change', function (e) {
    var el = e.target, d = el.closest && el.closest('.tg-t');
    if (el.type === 'radio' && d) {
      var id = d.dataset.id, res = r(id); res.s = el.value; res.t = new Date().toISOString().slice(0, 16).replace('T', ' '); state.results[id] = res;
      var chip = d.querySelector('summary .tg-chip'); chip.className = 'tg-chip ' + res.s; chip.textContent = STATUS[res.s]; touch();
    }
  });
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.note) {
      var id = el.dataset.note, res = r(id); res.c = el.value; res.t = new Date().toISOString().slice(0, 16).replace('T', ' '); state.results[id] = res;
      var d = $('t-' + id); d.querySelector('.tg-has-note').textContent = res.c ? '💬' : ''; touch();
    } else if (el.id === 'in-tester') { state.tester = el.value; touch(); }
    else if (el.id === 'in-device') { state.device = el.value; touch(); }
    else if (el.id === 'in-env') { state.environment = el.value; touch(); }
    else if (el.id === 'f-q') render();
  });
  ['f-area', 'f-status', 'f-new'].forEach(function (id) { $(id).addEventListener('change', render); });

  function download(name, text, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function slug(s) { return (s || 'tester').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tester'; }
  $('btn-save').addEventListener('click', function () {
    state.savedAt = new Date().toISOString().slice(0, 16).replace('T', ' '); state.listVersion = listVersion; // the file now includes every test in this list
    download('storeease-test-progress-' + slug(state.tester) + '-' + today() + '.json', JSON.stringify(state, null, 2), 'application/json');
    lastSaved = state.savedAt; dirty = false; keep(); summary();
  });
  $('btn-csv').addEventListener('click', function () {
    var rows = [['ID', 'Area', 'Test', 'Result', 'Comment', 'Last changed', 'Tester', 'Device', 'Environment']];
    tests.forEach(function (t) { var x = r(t.id); rows.push([t.id, t.id.split('-')[0], t.title.replace(/\*\*/g, ''), STATUS[x.s], x.c || '', x.t || '', state.tester, state.device, state.environment]); });
    var csv = rows.map(function (row) { return row.map(function (v) { v = String(v).replace(/"/g, '""'); return /^[=+\-@]/.test(v) ? '"\'' + v + '"' : '"' + v + '"'; }).join(','); }).join('\r\n');
    download('storeease-test-report-' + slug(state.tester) + '-' + today() + '.csv', '﻿' + csv, 'text/csv');
  });
  $('btn-load').addEventListener('click', function () { $('file-load').click(); });
  $('file-load').addEventListener('change', function () {
    var file = this.files[0]; this.value = ''; if (!file) return;
    var rd = new FileReader();
    rd.onload = function () {
      var data; try { data = JSON.parse(rd.result); } catch (e) { return msg('That file could not be read. Pick the .json file you saved earlier.', 'bad'); }
      if (!data || data.app !== 'storeease-tester' || typeof data.results !== 'object') return msg('That is not a StoreEase test save file.', 'bad');
      if (dirty && !confirm('You have changes that are not saved to a file. Loading will replace them. Continue?')) return;
      state = { app: data.app, format: 1, listVersion: data.listVersion || '0000', tester: data.tester || '', device: data.device || '', environment: data.environment || '', started: data.started || today(), results: data.results, savedAt: data.savedAt };
      var known = {}; tests.forEach(function (t) { known[t.id] = 1; });
      var gone = Object.keys(data.results).filter(function (id) { return !known[id]; }).length;
      var fresh = tests.filter(function (t) { return isNew(t); }).length;
      lastSaved = data.savedAt || null; dirty = false; keep(); fillForm(); render();
      msg('Loaded ' + esc(file.name) + '. ' + (fresh ? fresh + ' test(s) were added since you saved: they are marked NEW. ' : '') + (gone ? gone + ' result(s) in your file belong to tests that no longer exist; they are kept in the file but not shown.' : ''), 'ok');
    };
    rd.readAsText(file);
  });
  $('btn-next').addEventListener('click', function () {
    var t = tests.filter(function (x) { return !r(x.id).s; })[0];
    if (!t) return msg('Every test has a result. Save your progress.', 'ok');
    $('f-area').value = ''; $('f-status').value = ''; $('f-q').value = ''; $('f-new').checked = false; render();
    var d = $('t-' + t.id); if (d) { d.open = true; d.scrollIntoView({ block: 'center' }); }
  });
  $('btn-reset').addEventListener('click', function () {
    if (!confirm('Clear ALL results and comments on this page? Make sure you saved a file first.')) return;
    state = fresh(); dirty = false; lastSaved = null; keep(); fillForm(); render();
  });
  function msg(text, kind) { var m = $('tg-msg'); m.className = 'tg-msg callout ' + kind; m.innerHTML = text; m.hidden = false; }
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  function fillForm() { $('in-tester').value = state.tester || ''; $('in-device').value = state.device || ''; $('in-env').value = state.environment || ''; }

  /* ---- glossary ---- */
  function renderGlossary() {
    var q = $('gl-q').value.trim().toLowerCase();
    var rows = glossary.slice().sort(function (a, b) { return a.t.localeCompare(b.t); }).filter(function (g) { return !q || (g.t + ' ' + g.d + ' ' + (g.a || []).join(' ')).toLowerCase().indexOf(q) >= 0; });
    $('gl-list').innerHTML = rows.map(function (g) { return '<div><dt>' + esc(g.t) + '</dt><dd>' + esc(g.d) + '</dd></div>'; }).join('') || '<p class="tg-empty">No word matches.</p>';
  }
  $('gl-q').addEventListener('input', renderGlossary);

  /* ---- start ---- */
  $('f-area').innerHTML = '<option value="">All areas</option>' + areas.map(function (a) { return '<option value="' + a.k + '">' + esc(a.n) + ' (' + a.k + ')</option>'; }).join('');
  $('tg-total').textContent = tests.length; $('tg-version').textContent = listVersion;
  if (location.hash.indexOf('#t-') === 0) setTimeout(function () { var d = $(location.hash.slice(1)); if (d) { d.open = true; d.scrollIntoView(); } }, 50);
  fillForm(); render(); renderGlossary();
})();
