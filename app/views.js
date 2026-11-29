// Pages for NusaData. Hash routes: #/ #/population #/economy #/employment
// #/education #/health #/regions #/data. Every page is reachable from the
// top navigation; every control on a page changes what the page shows.
import { COUNTRY, HEADLINES, YEARS, SERIES, AGE_GROUPS, POP_FACTS, JOBS, SECTORS, EDU_HEALTH, PROVINCES, SOURCES } from "./data.js";
import { drawSeries, drawHBars } from "./charts.js";

export const state = { year: 2024, chartType: "bar", region: "All", query: "", sortKey: "pop", sortDir: -1, ageMode: "share" };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtInt = (n) => n.toLocaleString("en-US");
const yearIdx = () => YEARS.indexOf(state.year);

function kpiCards() {
  return `<section class="kpis" aria-label="Headline figures">` + HEADLINES.map((k) =>
    `<article class="kpi"><span class="kpi-label">${k.label}</span><strong class="kpi-value">${k.value}</strong><span class="kpi-note">${k.note}</span><span class="kpi-detail">${k.detail}</span></article>`).join("") + `</section>`;
}

function yearSelect() {
  return `<label class="ctl">Year <select id="yearSel" aria-label="Year">` +
    YEARS.map((y) => `<option value="${y}"${y === state.year ? " selected" : ""}>${y}</option>`).join("") + `</select></label>`;
}

function overview() {
  return `<section class="hero">
    <p class="eyebrow">National statistics · ${esc(COUNTRY.name)}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">${esc(COUNTRY.tagline)} Every figure below is dated and sourced — start with the headlines, then dig into population, the economy, jobs, schooling, health and the provinces.</p>
    <dl class="facts">
      <div><dt>Capital</dt><dd>${esc(COUNTRY.capital)}</dd></div>
      <div><dt>Currency</dt><dd>${esc(COUNTRY.currency)}</dd></div>
      <div><dt>Land area</dt><dd>1,904,569 km²</dd></div>
      <div><dt>Provinces</dt><dd>38</dd></div>
      <div><dt>Islands</dt><dd>17,000+</dd></div>
      <div><dt>Data vintage</dt><dd>${esc(COUNTRY.vintage)}</dd></div>
    </dl>
    <p class="cta-row"><a class="btn" href="#/population">Explore the population →</a><a class="btn ghost" href="#/data">Browse all the data →</a></p>
  </section>` + kpiCards() + `
  <section class="card"><h2>Economy at a glance</h2>
    <p class="muted">Real GDP growth, 2019–2024 · Statistics Indonesia (BPS). The 2020 dip is the pandemic contraction; growth has held at about 5% since.</p>
    <canvas id="chGrowth" height="260" role="img" aria-label="Bar chart of GDP growth 2019 to 2024"></canvas>
    <p class="src">Source: BPS. <a href="#/economy">Full economy page →</a></p></section>
  <section class="card"><h2>Where people live</h2>
    <p class="muted">The five largest provinces hold over half the country. Java alone is home to about 56% of Indonesians.</p>
    <canvas id="chProv" height="200" role="img" aria-label="Bar chart of the five largest provinces"></canvas>
    <p class="src">Source: BPS provincial estimates, 2024. <a href="#/regions">All provinces →</a></p></section>`;
}

function population() {
  const rows = AGE_GROUPS.map((a) =>
    `<tr><td>${a.group}</td><td>${a.share.toFixed(1)}%</td><td>${a.people.toFixed(1)}m</td></tr>`).join("");
  return `<section class="page-head"><h1>Population</h1>
    <p class="lede">283.5 million people in 2024 — the world's 4th largest population — growing 0.8% a year. A young country: median age 31.1, and a quarter of the population is under 15.</p></section>
  <section class="card"><h2>Age structure, 2024</h2>
    <div class="ctl-row"><div class="seg" role="group" aria-label="Show shares or millions">
      <button data-age="share" class="${state.ageMode === "share" ? "on" : ""}">Share %</button>
      <button data-age="people" class="${state.ageMode === "people" ? "on" : ""}">Millions</button></div>
    <span class="muted">Source: UN World Population Prospects 2024.</span></div>
    <canvas id="chAge" height="220" role="img" aria-label="Age structure chart"></canvas>
    <table class="tbl"><thead><tr><th>Age group</th><th>Share</th><th>People</th></tr></thead><tbody>${rows}</tbody></table></section>
  <section class="grid2">` + POP_FACTS.map((f) =>
    `<article class="fact-card"><strong>${f.value}</strong><span>${f.label}</span><em>${f.source}</em></article>`).join("") + `</section>`;
}

function economy() {
  const i = yearIdx();
  const rows = YEARS.map((y, k) => `<tr${y === state.year ? ' class="hl"' : ""}><td>${y}</td><td>$${SERIES.gdp[k].toLocaleString()}bn</td><td>$${fmtInt(SERIES.gdpPerCap[k])}</td><td>${SERIES.growth[k].toFixed(2)}%</td><td>${SERIES.inflation[k].toFixed(2)}%</td></tr>`).join("");
  return `<section class="page-head"><h1>Economy</h1>
    <p class="lede">GDP of $1.40 trillion in ${state.year} (World Bank) — Southeast Asia's largest economy, 16th in the world. Pick a year to see that year's figures; switch the chart between bars and a line.</p></section>
  <section class="card"><div class="ctl-row">${yearSelect()}
    <div class="seg" role="group" aria-label="Chart type">
      <button data-chart="bar" class="${state.chartType === "bar" ? "on" : ""}">Bars</button>
      <button data-chart="line" class="${state.chartType === "line" ? "on" : ""}">Line</button></div></div>
    <h2>GDP, 2019–${state.year} (current US$)</h2>
    <canvas id="chGdp" height="260" role="img" aria-label="GDP chart"></canvas>
    <div class="kpis small">
      <article class="kpi"><span class="kpi-label">GDP ${state.year}</span><strong class="kpi-value">$${SERIES.gdp[i].toLocaleString()}bn</strong><span class="kpi-note">World Bank WDI</span></article>
      <article class="kpi"><span class="kpi-label">GDP per person</span><strong class="kpi-value">$${fmtInt(SERIES.gdpPerCap[i])}</strong><span class="kpi-note">World Bank WDI</span></article>
      <article class="kpi"><span class="kpi-label">Real growth</span><strong class="kpi-value">${SERIES.growth[i].toFixed(2)}%</strong><span class="kpi-note">BPS</span></article>
      <article class="kpi"><span class="kpi-label">Inflation</span><strong class="kpi-value">${SERIES.inflation[i].toFixed(2)}%</strong><span class="kpi-note">BPS, annual average</span></article>
    </div>
    <table class="tbl"><thead><tr><th>Year</th><th>GDP</th><th>GDP per person</th><th>Growth</th><th>Inflation</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="src">Sources: World Bank WDI (GDP, GDP per person); BPS (growth, inflation). GDP in purchasing-power terms was $4.66 trillion in 2024 (World Bank).</p></section>`;
}

function employment() {
  return `<section class="page-head"><h1>Employment</h1>
    <p class="lede">A labour force of 152.11 million people (BPS, 2024) with open unemployment down to 4.91% — the lowest in a decade — but most work is still informal.</p></section>
  <section class="kpis">` + JOBS.map((j) =>
    `<article class="kpi"><span class="kpi-label">${j.label}</span><strong class="kpi-value">${j.value}</strong><span class="kpi-note">${j.source}</span></article>`).join("") + `</section>
  <section class="card"><h2>Formal vs informal work, 2024</h2>
    <p class="muted">Share of workers, BPS. Only 42.05% of workers are in formal jobs; the rest — street vendors, farm hands, family workers — are informal.</p>
    <canvas id="chWork" height="120" role="img" aria-label="Formal versus informal work chart"></canvas></section>
  <section class="card"><h2>Unemployment is falling, poverty too</h2>
    <canvas id="chUnemp" height="260" role="img" aria-label="Unemployment 2019 to 2024 chart"></canvas>
    <p class="src">Source: BPS. Unemployment 2019–2024: 5.28% → 7.07% (2020) → 4.91% (2024). Poverty fell from 9.78% in 2020 to 8.57% in September 2024.</p></section>`;
}

function eduHealth(which) {
  const block = EDU_HEALTH.find((b) => b.topic === which);
  const title = which === "Education" ? "Education" : "Health";
  const lede = which === "Education"
    ? "Adult literacy reached 96.0% in 2020 (World Bank), and children can expect 14 years of schooling — but education spending is only 1.28% of GDP (2023)."
    : "Life expectancy is 71.3 years (2024, World Bank) and under-5 mortality 17.7 per 1,000. Indonesia's Human Development Index reached 75.02 in 2024 (BPS).";
  return `<section class="page-head"><h1>${title}</h1><p class="lede">${lede}</p></section>
  <section class="card"><h2>${title} in figures</h2>
    <table class="tbl"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>` +
    block.rows.map((r) => `<tr><td>${r.label}</td><td><strong>${r.value}</strong></td><td>${r.year}</td><td>${r.source}</td></tr>`).join("") +
    `</tbody></table>
    <p class="src">Every figure shows its year and source. Figures that could not be verified were left out rather than estimated.</p></section>
  <section class="card"><h2>Compare</h2><p class="muted">See the other side of wellbeing: <a href="#/${which === "Education" ? "health" : "education"}">${which === "Education" ? "Health →" : "Education →"}</a></p></section>`;
}

function regions() {
  const list = PROVINCES.filter((p) => (state.region === "All" || p.region === state.region) &&
    (!state.query || (p.name + " " + p.capital).toLowerCase().includes(state.query.toLowerCase())));
  const sorted = [...list].sort((a, b) => state.sortDir * (a[state.sortKey] - b[state.sortKey]));
  const rows = sorted.map((p) => `<tr><td><strong>${p.name}</strong></td><td>${p.capital}</td><td>${p.region}</td><td>${p.pop.toFixed(2)}m</td><td>${p.share.toFixed(1)}%</td></tr>`).join("") ||
    `<tr><td colspan="5">No province matches “${esc(state.query)}”. Clear the search to see all 12.</td></tr>`;
  return `<section class="page-head"><h1>Regions &amp; provinces</h1>
    <p class="lede">Indonesia has 38 provinces across 17,000+ islands. The 12 largest below hold about 84% of the population. Filter by island group, search by name or capital, or sort the table.</p></section>
  <section class="card"><div class="ctl-row">
    <label class="ctl">Island group <select id="regionSel" aria-label="Island group">
      ${["All", "Java", "Sumatra", "Sulawesi", "Nusa Tenggara"].map((r) => `<option${r === state.region ? " selected" : ""}>${r}</option>`).join("")}</select></label>
    <label class="ctl">Search <input id="provSearch" type="search" placeholder="Province or capital" value="${esc(state.query)}" aria-label="Search provinces"></label>
    <label class="ctl">Sort by <select id="sortSel" aria-label="Sort provinces">
      <option value="pop" ${state.sortKey === "pop" ? "selected" : ""}>Population</option>
      <option value="share" ${state.sortKey === "share" ? "selected" : ""}>Share of country</option></select></label>
    <button id="sortDir" class="btn small">${state.sortDir === -1 ? "Largest first ↓" : "Smallest first ↑"}</button></div>
    <p class="muted" id="provCount">${sorted.length} province${sorted.length === 1 ? "" : "s"} shown</p>
    <table class="tbl"><thead><tr><th>Province</th><th>Capital</th><th>Island group</th><th>Population 2024</th><th>Share</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="src">Source: BPS provincial population estimates, 2024 (via Wikidata). West Java alone — 50.35 million people — has more people than Spain.</p></section>`;
}

function dataPage() {
  const rows = [];
  YEARS.forEach((y, i) => {
    rows.push([y, "Population (m)", SERIES.population[i].toFixed(1), "World Bank WDI"]);
    rows.push([y, "GDP (US$bn)", SERIES.gdp[i].toFixed(1), "World Bank WDI"]);
    rows.push([y, "GDP per person (US$)", fmtInt(SERIES.gdpPerCap[i]), "World Bank WDI"]);
    rows.push([y, "GDP growth (%)", SERIES.growth[i].toFixed(2), "BPS"]);
    rows.push([y, "Inflation (%)", SERIES.inflation[i].toFixed(2), "BPS"]);
    rows.push([y, "Unemployment (%)", SERIES.unemployment[i].toFixed(2), "BPS"]);
    rows.push([y, "Poverty (%)", SERIES.poverty[i].toFixed(2), "BPS"]);
  });
  const q = state.query.toLowerCase();
  const shown = rows.filter((r) => !q || r.join(" ").toLowerCase().includes(q));
  const body = shown.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><strong>${r[2]}</strong></td><td>${r[3]}</td></tr>`).join("") ||
    `<tr><td colspan="4">No rows match “${esc(state.query)}”.</td></tr>`;
  return `<section class="page-head"><h1>Data &amp; download</h1>
    <p class="lede">Every number on this site in one table — 42 rows, 2019–2024, each with its source. Search it, or download it as a CSV to use yourself.</p></section>
  <section class="card"><div class="ctl-row">
    <label class="ctl">Search the table <input id="dataSearch" type="search" placeholder="e.g. inflation 2022" value="${esc(state.query)}" aria-label="Search the data table"></label>
    <button id="csvBtn" class="btn small">Download CSV (${shown.length} rows)</button></div>
    <p class="muted">${shown.length} of 42 rows shown</p>
    <table class="tbl"><thead><tr><th>Year</th><th>Indicator</th><th>Value</th><th>Source</th></tr></thead><tbody>${body}</tbody></table>
    <h2>Sources</h2><ol class="sources">` + SOURCES.map((s) => `<li>${s}</li>`).join("") + `</ol>
    <p class="src">Figures checked against live reporting on 26 November 2026. Where sources disagreed, the World Bank / BPS figure was used and the vintage is shown with the number.</p></section>`;
}

export const PAGES = { overview, population, economy, employment, education: () => eduHealth("Education"), health: () => eduHealth("Health"), regions, data: dataPage };

export function render(route) {
  const page = PAGES[route] || overview;
  document.getElementById("app").innerHTML = page();
  document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === route));
  const q = (id) => document.getElementById(id);
  if (route === "overview" || route === "") {
    drawSeries(q("chGrowth"), YEARS.map(String), SERIES.growth, { type: "bar", format: (v) => v.toFixed(1) + "%", unit: "Real GDP growth, % per year" });
    drawHBars(q("chProv"), PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop })), (v) => v.toFixed(1) + "m");
  }
  if (route === "population") {
    const vals = state.ageMode === "share" ? AGE_GROUPS.map((a) => a.share) : AGE_GROUPS.map((a) => a.people);
    drawHBars(q("chAge"), AGE_GROUPS.map((a, i) => ({ label: a.group, value: vals[i] })), (v) => state.ageMode === "share" ? v.toFixed(1) + "%" : v.toFixed(1) + "m");
  }
  if (route === "economy") {
    const upto = YEARS.indexOf(state.year) + 1;
    drawSeries(q("chGdp"), YEARS.slice(0, upto).map(String), SERIES.gdp.slice(0, upto), { type: state.chartType, format: (v) => "$" + Math.round(v) + "bn", unit: "GDP, current US$ billions" });
  }
  if (route === "employment") {
    drawHBars(q("chWork"), SECTORS.map((s) => ({ label: s.sector, value: s.share })), (v) => v.toFixed(2) + "%");
    drawSeries(q("chUnemp"), YEARS.map(String), SERIES.unemployment, { type: "line", format: (v) => v.toFixed(1) + "%", unit: "Open unemployment rate, %" });
  }
  wire(route);
}

function wire(route) {
  const q = (id) => document.getElementById(id);
  document.querySelectorAll("[data-age]").forEach((b) => b.addEventListener("click", () => { state.ageMode = b.dataset.age; render(route); }));
  document.querySelectorAll("[data-chart]").forEach((b) => b.addEventListener("click", () => { state.chartType = b.dataset.chart; render(route); }));
  const ys = q("yearSel"); if (ys) ys.addEventListener("change", () => { state.year = Number(ys.value); render(route); });
  const rs = q("regionSel"); if (rs) rs.addEventListener("change", () => { state.region = rs.value; render(route); });
  const ss = q("sortSel"); if (ss) ss.addEventListener("change", () => { state.sortKey = ss.value; render(route); });
  const sd = q("sortDir"); if (sd) sd.addEventListener("click", () => { state.sortDir = -state.sortDir; render(route); });
  const ps = q("provSearch"); if (ps) ps.addEventListener("input", () => { state.query = ps.value; const pos = ps.selectionStart; render(route); const n = q("provSearch"); n.focus(); n.setSelectionRange(pos, pos); });
  const ds = q("dataSearch"); if (ds) ds.addEventListener("input", () => { state.query = ds.value; const pos = ds.selectionStart; render(route); const n = q("dataSearch"); n.focus(); n.setSelectionRange(pos, pos); });
  const csv = q("csvBtn"); if (csv) csv.addEventListener("click", () => downloadCsv());
}

export function downloadCsv() {
  let csv = "year,indicator,value,source\n";
  YEARS.forEach((y, i) => {
    const rows = [
      [y, "Population (millions)", SERIES.population[i].toFixed(1), "World Bank WDI"],
      [y, "GDP (US$ billions)", SERIES.gdp[i].toFixed(1), "World Bank WDI"],
      [y, "GDP per person (US$)", SERIES.gdpPerCap[i], "World Bank WDI"],
      [y, "GDP growth (%)", SERIES.growth[i].toFixed(2), "BPS"],
      [y, "Inflation (%)", SERIES.inflation[i].toFixed(2), "BPS"],
      [y, "Unemployment (%)", SERIES.unemployment[i].toFixed(2), "BPS"],
      [y, "Poverty (%)", SERIES.poverty[i].toFixed(2), "BPS"],
    ];
    rows.forEach((r) => { csv += r.map((c) => `"${c}"`).join(",") + "\n"; });
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "indonesia-statistics-2019-2024.csv"; a.click();
  URL.revokeObjectURL(a.href);
}
