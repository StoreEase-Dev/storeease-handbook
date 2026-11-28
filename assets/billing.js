/* Shared helpers for the billing plan demos. Prices are the agreed starting values; in the product they are admin settings. */
window.Billing = (function () {
  const PLANS = { chai: { name: 'Chai', month: 499, products: 50, staff: 3 }, thali: { name: 'Full Thali', month: 999, products: 250, staff: 20 } };
  const DISCOUNT = { 1: 0, 6: 8, 12: 17 };
  const WELCOME = { 1: 7, 6: 15, 12: 30 };
  const CYCLE = { 1: '1 month', 6: '6 months', 12: '1 year' };
  const DAYS = { 1: 30, 6: 182, 12: 365 };
  const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const full = (plan, months) => PLANS[plan].month * months;
  const price = (plan, months) => Math.floor(full(plan, months) * (100 - DISCOUNT[months]) / 100);
  const addDays = (d, n) => new Date(d.getTime() + n * 864e5);
  function addMonths(d, n) {
    const y = d.getUTCFullYear(), m = d.getUTCMonth() + n;
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), last)));
  }
  const date = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  /* A segmented control: buttons carry data-v. Returns a getter; calls onChange on every pick. */
  function seg(id, onChange) {
    const el = document.getElementById(id);
    el.addEventListener('click', e => {
      const b = e.target.closest('button[data-v]'); if (!b) return;
      el.querySelectorAll('button[data-v]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      onChange(b.dataset.v);
    });
    return () => el.querySelector('button[aria-pressed="true"]').dataset.v;
  }
  const line = (label, value, cls) => '<div class="l ' + (cls || '') + '"><span>' + label + '</span><span>' + value + '</span></div>';
  const timeline = items => items.map(i => '<li class="' + (i[3] || '') + '"><b>' + i[0] + '</b><i></i><div><strong>' + i[1] + '</strong>' + i[2] + '</div></li>').join('');
  return { PLANS, DISCOUNT, WELCOME, CYCLE, DAYS, rs, full, price, addDays, addMonths, date, seg, line, timeline };
})();
