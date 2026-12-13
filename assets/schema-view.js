// Draws the database page from assets/schema.js (window.HB_SCHEMA).
(function () {
  var box = document.getElementById('schema');
  var tables = window.HB_SCHEMA;
  if (!box || !tables) return;
  // [area, table name pattern]. The first match wins.
  var AREAS = [
    ['Businesses, people and sign-in', /^(tenants|tenant_memberships|tenant_status_events|tenant_counters|users|staff_|refresh_tokens|password_reset|email_verification|platform_admin)/],
    ['Store setup and catalog', /^(store_settings|categories|products|product_images|domain_)/],
    ['Shoppers, orders and ratings', /^(shoppers|shopper_|customers|customer_|orders|order_items|product_ratings)/],
    ['Returns', /^return_/],
    ['Inventory', /^(sales|sales_channels|stock_adjustments)$/],
    ['Templates', /^(templates|template_|store_designs)/],
    ['Plans, subscriptions and payments', /^(plans|plan_prices|billing_|subscriptions|invoices|invoice_lines|payments|tax_settings|limit_choices)/],
    ['Coupons, services and offers', /^(coupon|service|purchase_offer)/],
    ['Platform: email and numbers', /./]
  ];
  var groups = AREAS.map(function (a) { return { title: a[0], tables: [] }; });
  tables.forEach(function (t) {
    for (var i = 0; i < AREAS.length; i++) if (AREAS[i][1].test(t.name)) { groups[i].tables.push(t); break; }
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function diagram(g) {
    var names = g.tables.map(function (t) { return t.name; }), lines = ['erDiagram'];
    g.tables.forEach(function (t) {
      lines.push('  ' + t.name);
      t.fks.forEach(function (f) {
        if (f.ref !== 'tenants' && names.indexOf(f.ref) >= 0) lines.push('  ' + f.ref + ' ||--o{ ' + t.name + ' : "' + f.cols.filter(function (c) { return c !== 'tenant_id'; }).join(', ') + '"');
      });
    });
    return lines.join('\n');
  }

  var jump = el('div', 'chips');
  box.appendChild(el('p', 'muted', tables.length + ' tables.'));
  box.appendChild(jump);
  groups.forEach(function (g, i) {
    if (!g.tables.length) return;
    var a = el('a', 'chip', g.title);
    a.href = '#area-' + i;
    jump.appendChild(a);
    var area = el('div', 'db-area');
    area.id = 'area-' + i;
    area.appendChild(el('h2', null, g.title));
    var fig = el('figure', 'fig db-fig');
    var pre = el('pre', 'mermaid', diagram(g));
    area.appendChild(el('p', 'small muted', 'Scroll or swipe the diagram to see all of it.'));
    fig.appendChild(pre);
    area.appendChild(fig);
    g.tables.forEach(function (t) {
      var d = el('details', 'api-op'), s = el('summary');
      d.id = 'table-' + t.name;
      s.appendChild(el('code', null, t.name));
      s.appendChild(el('span', 'muted', t.cols.length + ' columns'));
      if (t.rls) s.appendChild(el('span', 'chip c-ok', 'row-level security'));
      d.appendChild(s);
      var wrap = el('div', 'tbl'), tb = el('table'), head = el('thead'), hr = el('tr'), body = el('tbody');
      ['Column', 'Type', 'Required', 'Key'].forEach(function (c) { hr.appendChild(el('th', null, c)); });
      head.appendChild(hr); tb.appendChild(head);
      t.cols.forEach(function (c) {
        var ref = t.fks.filter(function (f) { return f.cols.indexOf(c.name) >= 0 && (f.cols.length === 1 || c.name !== 'tenant_id'); })[0];
        var tr = el('tr');
        [c.name, c.type, c.required ? 'yes' : '', [c.pk ? 'PK' : '', ref ? 'FK → ' + ref.ref : ''].filter(Boolean).join(', ')].forEach(function (v) { tr.appendChild(el('td', null, v)); });
        body.appendChild(tr);
      });
      tb.appendChild(body); wrap.appendChild(tb); d.appendChild(wrap);
      area.appendChild(d);
    });
    box.appendChild(area);
  });
  // Without the drawing library (offline) the diagram text is hidden and the tables still say everything.
  if (window.mermaid) {
    window.mermaid.initialize({ startOnLoad: false, theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'neutral', securityLevel: 'strict', er: { useMaxWidth: false } });
    window.mermaid.run({ querySelector: '#schema .mermaid' });
  } else {
    [].forEach.call(box.querySelectorAll('figure'), function (f) { f.hidden = true; });
  }
})();
