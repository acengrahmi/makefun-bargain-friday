// render.js — turns the deal list into cards and keeps the visible set in
// sync with the search box, the category / store / discount filters and
// the sort order. No network: everything it shows comes from deals.js.
import { deals, discountPct, money, VERDICTS } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const emptyBox = document.getElementById("empty-state");

export function verdictChip(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="chip chip-${deal.verdict}">${v.label}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  return `
<article class="card" data-id="${deal.id}">
  <div class="card-top">
    <span class="store">${deal.store}</span>
    <span class="pct">-${pct}%</span>
  </div>
  <h3>${deal.title}</h3>
  <p class="cat">${deal.category}</p>
  <p class="prices"><span class="now">${money(deal.price)}</span>
    <span class="was">${money(deal.was)}</span>
    <span class="save">save ${money(deal.was - deal.price)}</span></p>
  <p class="verdict">${verdictChip(deal)} <span class="why">${deal.evidence}</span></p>
  <p class="meta">Checked 27 Nov 2026, 06:30 UTC &middot; ${deal.source}</p>
  <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a>
</article>`;
}

export function readControls() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const cat = document.getElementById("filter-category").value;
  const store = document.getElementById("filter-store").value;
  const min = Number(document.getElementById("filter-discount").value);
  const sort = document.getElementById("sort-order").value;
  return { q, cat, store, min, sort };
}

export function applyFilters(list, c) {
  let out = list.filter((d) => {
    if (c.cat !== "all" && d.category !== c.cat) return false;
    if (c.store !== "all" && d.store !== c.store) return false;
    if (discountPct(d) < c.min) return false;
    if (c.q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(c.q)) return false;
    return true;
  });
  if (c.sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (c.sort === "price-asc") out.sort((a, b) => a.price - b.price);
  else if (c.sort === "price-desc") out.sort((a, b) => b.price - a.price);
  else if (c.sort === "saving") out.sort((a, b) => b.was - b.price - (a.was - a.price));
  return out;
}

export function render() {
  const controls = readControls();
  const visible = applyFilters(deals, controls);
  grid.innerHTML = visible.map(dealCard).join("");
  const total = deals.length;
  countLine.textContent =
    visible.length === total
      ? `Showing all ${total} deals, best discount first`
      : `Showing ${visible.length} of ${total} deals`;
  emptyBox.hidden = visible.length !== 0;
  return visible.length;
}

export function bestDealLine() {
  const best = [...deals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  return `Best cut: ${best.title} at ${best.store}, ${money(best.price)} (was ${money(best.was)}, -${discountPct(best)}%).`;
}
