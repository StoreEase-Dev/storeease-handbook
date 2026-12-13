// Renders the API reference from assets/openapi.js (window.HB_OPENAPI).
(function () {
  var box = document.getElementById('api-list');
  var spec = window.HB_OPENAPI;
  if (!box || !spec) return;
  var group = box.dataset.group;

  function groupOf(tag, path) {
    if (/Auth$/.test(tag)) return 'auth';
    if (tag === 'Templates (dashboard)' || tag === 'Template pipeline' || tag === 'Platform Admin: Templates') return tag === 'Platform Admin: Templates' ? 'admin' : 'templates';
    if (/^Platform Admin/.test(tag) || path.indexOf('/api/v1/admin/') === 0) return 'admin';
    if (/^Storefront/.test(tag) || path.indexOf('/api/v1/storefront') === 0) return 'storefront';
    if (tag === 'Billing') return 'billing';
    return 'dashboard';
  }

  var ops = [];
  Object.keys(spec.paths).forEach(function (path) {
    Object.keys(spec.paths[path]).forEach(function (method) {
      var op = spec.paths[path][method];
      var tag = (op.tags && op.tags[0]) || 'Health';
      ops.push({ path: path, method: method.toUpperCase(), op: op, tag: tag, group: groupOf(tag, path) });
    });
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function deref(s) { return s && s.$ref ? spec.components.schemas[s.$ref.split('/').pop()] : s; }
  function typeName(s) {
    if (!s) return 'anything';
    if (s.$ref) return s.$ref.split('/').pop();
    var alt = s.anyOf || s.oneOf;
    if (alt) return alt.map(typeName).join(' or ').replace(/ or null$/, ', or empty');
    if (s.allOf) return s.allOf.map(typeName).join(' and ');
    if (s.enum) return s.enum.join(' | ');
    if (s.const !== undefined) return String(s.const);
    if (s.type === 'array') return 'list of ' + typeName(s.items);
    if (s.type === 'null') return 'null';
    return s.format || s.type || 'object';
  }
  function limits(s) {
    var out = [];
    [['minLength', 'at least $ characters'], ['maxLength', 'at most $ characters'], ['minimum', 'min $'], ['maximum', 'max $'], ['maxItems', 'at most $ items'], ['pattern', 'pattern $']].forEach(function (p) {
      if (s[p[0]] !== undefined) out.push(p[1].replace('$', s[p[0]]));
    });
    if (s.default !== undefined && s.default !== null) out.push('default ' + JSON.stringify(s.default));
    return out.join(', ');
  }
  function table(head, rows) {
    var wrap = el('div', 'tbl'), t = el('table'), h = el('tr'), body = el('tbody'), th = el('thead');
    head.forEach(function (c) { h.appendChild(el('th', null, c)); });
    th.appendChild(h); t.appendChild(th);
    rows.forEach(function (r) {
      var tr = el('tr');
      r.forEach(function (c) { var td = el('td'); if (c instanceof Node) td.appendChild(c); else td.textContent = c; tr.appendChild(td); });
      body.appendChild(tr);
    });
    t.appendChild(body); wrap.appendChild(t);
    return wrap;
  }
  // The fields of a body or answer, with nested shapes behind a toggle (never the same shape inside itself).
  function fields(schema, seen) {
    var s = deref(schema);
    if (!s) return el('p', 'muted small', 'No content.');
    if (s.type === 'array') { var w = el('div'); w.appendChild(el('p', 'muted small', 'A list of:')); w.appendChild(fields(s.items, seen)); return w; }
    if (!s.properties) return el('p', 'muted small', typeName(schema));
    var req = s.required || [];
    return table(['Field', 'Type', 'Notes'], Object.keys(s.properties).map(function (k) {
      var p = s.properties[k];
      var name = el('code', null, k + (req.indexOf(k) >= 0 ? ' *' : ''));
      var type = el('div');
      type.appendChild(document.createTextNode(typeName(p)));
      var inner = p.$ref ? p : p.type === 'array' && p.items && p.items.$ref ? p.items : (p.anyOf || []).filter(function (a) { return a.$ref; })[0];
      if (inner && seen.indexOf(inner.$ref) < 0 && deref(inner).properties) {
        var d = el('details'); d.appendChild(el('summary', null, 'fields'));
        d.addEventListener('toggle', function () { if (d.open && d.children.length === 1) d.appendChild(fields(inner, seen.concat(inner.$ref))); });
        type.appendChild(d);
      }
      return [name, type, [p.description || '', limits(p)].filter(Boolean).join(' · ')];
    }));
  }
  function content(x) { var c = x && x.content; if (!c) return null; var k = Object.keys(c)[0]; return { kind: k, schema: c[k].schema }; }

  function body(o) {
    var op = o.op, d = el('div', 'api-body');
    if (op.description) d.appendChild(el('p', 'api-desc', op.description));
    d.appendChild(el('p', 'small muted', op.security ? 'Needs a sign-in token.' : 'No token needed.'));
    var params = (op.parameters || []).filter(function (p) { return p.name.toLowerCase() !== 'authorization'; });
    if (params.length) {
      d.appendChild(el('h3', null, 'Inputs in the address or headers'));
      d.appendChild(table(['Name', 'Where', 'Type', 'Notes'], params.map(function (p) {
        return [el('code', null, p.name + (p.required ? ' *' : '')), p.in, typeName(p.schema), [p.description || '', limits(p.schema || {})].filter(Boolean).join(' · ')];
      })));
    }
    var req = content(op.requestBody);
    if (req) { d.appendChild(el('h3', null, 'Send (' + req.kind + ')')); d.appendChild(fields(req.schema, [])); }
    Object.keys(op.responses).forEach(function (code) {
      if (code === '422') return;
      var r = op.responses[code], c = content(r);
      d.appendChild(el('h3', null, code + ' ' + (r.description || '')));
      if (c && c.schema && Object.keys(c.schema).length) d.appendChild(fields(c.schema, []));
    });
    return d;
  }

  var wanted = null;
  function draw(q) {
    box.textContent = '';
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    var list = ops.filter(function (o) {
      if (group !== 'all' && o.group !== group) return false;
      var hay = (o.method + ' ' + o.path + ' ' + o.tag + ' ' + (o.op.summary || '') + ' ' + (o.op.description || '')).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
    box.appendChild(el('p', 'small muted', list.length + ' endpoints'));
    var tags = [];
    list.forEach(function (o) { if (tags.indexOf(o.tag) < 0) tags.push(o.tag); });
    tags.sort().forEach(function (tag) {
      box.appendChild(el('h3', 'board-h', tag));
      list.filter(function (o) { return o.tag === tag; }).forEach(function (o) {
        var d = el('details', 'api-op'), s = el('summary');
        s.appendChild(el('span', 'api-m ' + o.method, o.method));
        s.appendChild(el('code', null, o.path));
        s.appendChild(el('span', 'muted', o.op.summary || ''));
        d.appendChild(s);
        d.addEventListener('toggle', function () { if (d.open && d.children.length === 1) d.appendChild(body(o)); });
        box.appendChild(d);
        if (o.method + ' ' + o.path === wanted) d.open = true;
      });
    });
  }
  var search = document.getElementById('api-search');
  if (search) search.addEventListener('input', function () { draw(search.value); });
  wanted = new URLSearchParams(location.search).get('op');
  if (wanted && search) search.value = wanted.split(' ')[1];
  draw(search ? search.value : '');
  var hit = box.querySelector('.api-op[open]');
  if (hit) window.addEventListener('load', function () { hit.scrollIntoView(); });
})();
