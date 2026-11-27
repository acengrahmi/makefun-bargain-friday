// main.js — boots the board: fills the filter dropdowns from the data,
// wires every control to re-render, and honours shareable state in the
// URL query (?q=, ?cat=, ?store=, ?min=, ?sort=) so a filtered view can
// be linked and screenshotted exactly as a shopper would see it.
import { deals, CATEGORIES, STORES, CHECKED_LABEL } from "./deals.js";
import { render, bestDealLine } from "./render.js";

function fillSelect(id, values, allLabel) {
  const el = document.getElementById(id);
  el.innerHTML =
    `<option value="all">${allLabel}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join("");
}

function readQuery() {
  const p = new URLSearchParams(location.search);
  const set = (id, key) => {
    const v = p.get(key);
    if (v !== null) document.getElementById(id).value = v;
  };
  set("search", "q");
  set("filter-category", "cat");
  set("filter-store", "store");
  set("filter-discount", "min");
  set("sort-order", "sort");
}

function writeQuery() {
  const p = new URLSearchParams();
  const q = document.getElementById("search").value.trim();
  const cat = document.getElementById("filter-category").value;
  const store = document.getElementById("filter-store").value;
  const min = document.getElementById("filter-discount").value;
  const sort = document.getElementById("sort-order").value;
  if (q) p.set("q", q);
  if (cat !== "all") p.set("cat", cat);
  if (store !== "all") p.set("store", store);
  if (min !== "0") p.set("min", min);
  if (sort !== "discount") p.set("sort", sort);
  history.replaceState(null, "", p.toString() ? "?" + p.toString() : location.pathname);
}

fillSelect("filter-category", CATEGORIES, "All categories");
fillSelect("filter-store", STORES, "All stores");
readQuery();

document.getElementById("deal-total").textContent = String(deals.length);
document.getElementById("checked-line").textContent =
  CHECKED_LABEL + " — every price read at the store or source named on its card.";
document.getElementById("best-line").textContent = bestDealLine();

for (const id of ["search", "filter-category", "filter-store", "filter-discount", "sort-order"]) {
  document.getElementById(id).addEventListener("input", () => {
    render();
    writeQuery();
  });
}
render();
