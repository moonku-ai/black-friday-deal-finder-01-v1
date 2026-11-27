// Price Beacon — renders the checked deals, filters, sorts and the detail view.
// All data lives in deals.js; nothing is fetched from the network.
import { DEALS } from "./deals.js";

const SIGNAL_LABEL = { "new-low": "New low", strong: "Strong deal", routine: "Routine sale" };
const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const topList = document.getElementById("top-list");
const resultsSection = document.getElementById("results");
const topSection = document.getElementById("top");
const detailSection = document.getElementById("detail");
const detailCard = document.getElementById("detail-card");

const qInput = document.getElementById("q");
const catSelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const minOffSelect = document.getElementById("minoff");
const sortSelect = document.getElementById("sort");
const newLowBox = document.getElementById("newlow");

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
const pctOff = (d) => Math.round((1 - d.price / d.usual) * 100);
const saved = (d) => d.usual - d.price;

function option(select, value, label) {
  const o = document.createElement("option");
  o.value = value;
  o.textContent = label;
  select.appendChild(o);
}

function fillSelects() {
  option(catSelect, "", "All categories");
  CATEGORIES.forEach((c) => option(catSelect, c, c));
  option(storeSelect, "", "All stores");
  STORES.forEach((s) => option(storeSelect, s, s));
}

function readStateFromUrl() {
  const p = new URLSearchParams(location.search);
  qInput.value = p.get("q") || "";
  catSelect.value = CATEGORIES.includes(p.get("cat") || "") ? p.get("cat") : "";
  storeSelect.value = STORES.includes(p.get("store") || "") ? p.get("store") : "";
  minOffSelect.value = ["0", "20", "30", "40", "50"].includes(p.get("min") || "") ? p.get("min") : "0";
  sortSelect.value = ["discount", "saving", "price-asc", "price-desc"].includes(p.get("sort") || "")
    ? p.get("sort")
    : "discount";
  newLowBox.checked = p.get("newlow") === "1";
}

function state() {
  return {
    q: qInput.value.trim().toLowerCase(),
    cat: catSelect.value,
    store: storeSelect.value,
    min: Number(minOffSelect.value),
    sort: sortSelect.value,
    newLow: newLowBox.checked,
  };
}

function applyFilters(list, s) {
  let out = list.filter((d) => {
    if (s.cat && d.category !== s.cat) return false;
    if (s.store && d.store !== s.store) return false;
    if (pctOff(d) < s.min) return false;
    if (s.newLow && d.signal !== "new-low") return false;
    if (s.q) {
      const hay = `${d.name} ${d.store} ${d.category} ${d.source}`.toLowerCase();
      if (!s.q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a),
    saving: (a, b) => saved(b) - saved(a),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  };
  return out.sort(by[s.sort]);
}

function cardHtml(d) {
  const pct = pctOff(d);
  const chip = `<span class="save-chip${pct < 20 ? " mild" : ""}">Save ${money(saved(d))} · ${pct}% off</span>`;
  const meter = `<div class="meter" role="img" aria-label="${pct}% off the usual price"><i class="${pct >= 50 ? "hot" : ""}" style="width:${pct}%"></i></div>`;
  const also = d.alsoAt
    ? `<p class="also">Also at ${d.alsoAt.map((a) => `${a.store} ${money(a.price)}`).join(" · ")} — this is the cheapest we found.</p>`
    : "";
  const note = d.note ? `<p class="note">${d.note}</p>` : "";
  return `
  <article class="card">
    <div class="card-top"><span class="store">${d.store}</span><span class="cat">${d.category}</span></div>
    <h3><a href="#/deal/${d.id}">${d.name}</a></h3>
    <div class="price-row"><span class="price">${money(d.price)}</span><s class="was">${money(d.usual)}</s>${chip}</div>
    ${meter}
    <p><span class="signal ${d.signal}"><span class="dot"></span>${SIGNAL_LABEL[d.signal]}</span></p>
    <p class="evidence">${d.evidence}</p>
    <p class="checked">Checked ${d.checked} · Source: ${d.source}</p>
    ${also}
    <a class="cta" href="${d.url}" target="_blank" rel="noopener">View at ${d.store}</a>
    ${note}
  </article>`;
}

function renderTop() {
  const best = [...DEALS].sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 5);
  topList.innerHTML = best
    .map(
      (d, i) => `<li><span class="rank">#${i + 1} · ${d.store}</span><span class="pct">${pctOff(d)}% off</span><span class="tname">${d.name}</span><span class="tprice">${money(d.price)} <s>${money(d.usual)}</s></span></li>`
    )
    .join("");
}

function renderGrid() {
  const s = state();
  const list = applyFilters(DEALS, s);
  grid.innerHTML = list.map(cardHtml).join("");
  const totalSave = list.reduce((sum, d) => sum + saved(d), 0);
  countEl.innerHTML =
    `<strong>${list.length} of ${DEALS.length} deals</strong> · ` +
    (list.length ? `combined saving ${money(Math.round(totalSave))} off usual prices` : "try a different search");
  emptyEl.hidden = list.length > 0;
  grid.hidden = list.length === 0;
  document.getElementById("stat-deals").textContent = DEALS.length;
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return false;
  const rows = [{ store: d.store, price: d.price, url: d.url, here: true }, ...(d.alsoAt || [])]
    .map(
      (a) => `<tr><td>${a.store}${a.here ? " — cheapest" : ""}</td><td>${money(a.price)}</td><td><a href="${a.url}" target="_blank" rel="noopener">Open at ${a.store}</a></td></tr>`
    )
    .join("");
  detailCard.innerHTML = `
    <div class="card-top"><span class="store">${d.store}</span><span class="cat">${d.category}</span></div>
    <h3 id="detail-title">${d.name}</h3>
    <div class="price-row"><span class="price">${money(d.price)}</span><s class="was">${money(d.usual)}</s><span class="save-chip">Save ${money(saved(d))} · ${pctOff(d)}% off</span></div>
    <p><span class="signal ${d.signal}"><span class="dot"></span>${SIGNAL_LABEL[d.signal]}</span></p>
    <p class="evidence">${d.evidence}</p>
    <dl class="facts">
      <div><dt>Sale price</dt><dd>${money(d.price)}</dd></div>
      <div><dt>Usual price</dt><dd>${money(d.usual)}</dd></div>
      <div><dt>You save</dt><dd>${money(saved(d))} (${pctOff(d)}%)</dd></div>
      <div><dt>Checked</dt><dd>${d.checked}</dd></div>
      <div><dt>Source</dt><dd>${d.source}</dd></div>
      <div><dt>Store</dt><dd>${d.store}</dd></div>
    </dl>
    <table><thead><tr><th>Store</th><th>Price</th><th>Link</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="checked" style="margin-top:14px">Prices move during Black Friday week. Confirm the price at checkout before you buy${d.note ? ` — ${d.note}` : ""}.</p>
    <p style="margin-top:14px"><a class="cta" href="${d.url}" target="_blank" rel="noopener">View at ${d.store}</a></p>`;
  return true;
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m && renderDetail(m[1])) {
    resultsSection.hidden = true;
    topSection.hidden = true;
    detailSection.hidden = false;
    document.querySelector(".toolbar").style.display = "none";
    window.scrollTo(0, 0);
  } else {
    resultsSection.hidden = false;
    topSection.hidden = false;
    detailSection.hidden = true;
    document.querySelector(".toolbar").style.display = "";
    renderGrid();
  }
}

function syncUrl() {
  const s = state();
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  if (s.cat) p.set("cat", s.cat);
  if (s.store) p.set("store", s.store);
  if (s.min) p.set("min", String(s.min));
  if (s.sort !== "discount") p.set("sort", s.sort);
  if (s.newLow) p.set("newlow", "1");
  history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "") + location.hash);
}

[qInput, catSelect, storeSelect, minOffSelect, sortSelect, newLowBox].forEach((el) =>
  el.addEventListener("input", () => { renderGrid(); syncUrl(); })
);
document.getElementById("clear").addEventListener("click", () => {
  qInput.value = "";
  catSelect.value = "";
  storeSelect.value = "";
  minOffSelect.value = "0";
  sortSelect.value = "discount";
  newLowBox.checked = false;
  renderGrid();
  syncUrl();
});
window.addEventListener("hashchange", route);

fillSelects();
readStateFromUrl();
renderTop();
route();
