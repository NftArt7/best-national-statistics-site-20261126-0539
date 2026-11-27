// Page templates. Each function returns the HTML for one hash route,
// built from data.js and charts.js. Nothing here fetches anything.

import { AGE_GROUPS, COUNTRY, HEADLINES, PEOPLE, PROVINCES, RELEASES, SECTORS, SERIES, SOURCES, TRADE } from './data.js';
import { barChart, donutChart, hbarChart, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-US');

export function kpiCards() {
  return `<div class="kpis">${HEADLINES.map((k) => `<article class="kpi"><span class="kpi-label">${esc(k.label)}</span>`
    + `<span class="kpi-value">${esc(k.value)}</span><span class="kpi-detail">${esc(k.detail)}</span>`
    + `<span class="kpi-source">${esc(k.source)} · ${esc(String(k.year))}</span></article>`).join('')}</div>`;
}

export function home() {
  const top5 = [...PROVINCES].sort((a, b) => b.popM - a.popM).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.popM }));
  return `<section class="hero"><p class="eyebrow">Indonesia · 2024 in numbers</p>`
    + `<h1>Indonesia in Numbers</h1>`
    + `<p class="lede">The country's people, economy and regions — real figures from BPS, the World Bank and the IMF, checked and dated, on one site that works offline.</p>`
    + `<p class="hero-facts"><b>${COUNTRY.provinces}</b> provinces · <b>${fmt(COUNTRY.landAreaKm2)}</b> km² of land · <b>${fmt(COUNTRY.islands)}</b> islands · <b>${COUNTRY.timeZones}</b> time zones</p>`
    + `<p><a class="btn" href="#/population">Explore the population</a> <a class="btn ghost" href="#/economy">See the economy</a></p></section>`
    + `<h2>Headline indicators</h2>${kpiCards()}`
    + `<div class="grid2"><section class="card"><h2>Population, 2015–2024</h2>`
    + `<p class="card-note">Millions of people, mid-year. World Bank WDI.</p>`
    + `${lineChart({ labels: SERIES.years.map(String), values: SERIES.populationM, unit: 'm', decimals: 1 })}`
    + `<p class="card-note">Grew 0.8% in 2024. Java alone holds 55.6% of everyone — see <a href="#/provinces">the provinces</a>.</p></section>`
    + `<section class="card"><h2>GDP, 2015–2024</h2>`
    + `<p class="card-note">Current US$ billions. World Bank WDI.</p>`
    + `${barChart({ labels: SERIES.years.map((y) => String(y).slice(2)), values: SERIES.gdpUsdBn, unit: '', color: '#0e6b6b' })}`
    + `<p class="card-note">The economy contracted 2.1% in 2020, then grew about 5% a year from 2021.</p></section></div>`
    + `<section class="card"><h2>Largest provinces by population</h2>`
    + `<p class="card-note">Millions of people, mid-2024 estimates (BPS). West Java alone has more people than most countries.</p>`
    + `${hbarChart({ rows: top5, unit: 'm' })}<p><a href="#/provinces">All 38 provinces, sortable &rarr;</a></p></section>`
    + `<div class="grid2"><section class="card"><h2>Start exploring</h2><ul class="explore">`
    + `<li><a href="#/population"><b>Population</b> — age structure, growth and where people live</a></li>`
    + `<li><a href="#/economy"><b>Economy</b> — GDP, sectors, trade and prices</a></li>`
    + `<li><a href="#/provinces"><b>Provinces</b> — all 38, searchable and sortable</a></li>`
    + `<li><a href="#/people"><b>People</b> — health, schooling and work</a></li></ul></section>`
    + `<section class="card"><h2>Latest releases</h2><ul class="releases">`
    + RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><span>${esc(r.title)} <em>— ${esc(r.source)}</em></span></li>`).join('')
    + `</ul><p class="card-note">Figures on this site are the latest published at the time of writing; every page names its source and year.</p></section></div>`;
}

export function populationPage(range = '10') {
  const n = range === '5' ? 5 : 10;
  const years = SERIES.years.slice(-n);
  const pops = SERIES.populationM.slice(-n);
  const growth = pops.map((v, i) => (i === 0 ? null : (((v - pops[i - 1]) / pops[i - 1]) * 100).toFixed(1)));
  const top10 = [...PROVINCES].sort((a, b) => b.popM - a.popM).slice(0, 10)
    .map((p) => ({ label: p.name, value: p.popM }));
  const rows = years.map((y, i) => `<tr><td>${y}</td><td>${pops[i]} m</td><td>${growth[i] === null ? '—' : `+${growth[i]}%`}</td></tr>`).join('');
  return `<h1>Population</h1><p class="lede">283.5 million people in 2024 — the world's 4th largest population — spread over 17,508 islands, with more than half on Java.</p>`
    + `<section class="card"><h2>How the population grew</h2>`
    + `<div class="controls"><label>Show <select id="pop-range" aria-label="Years shown"><option value="10"${range === '10' ? ' selected' : ''}>Last 10 years</option><option value="5"${range === '5' ? ' selected' : ''}>Last 5 years</option></select></label>`
    + `<span class="hint">Change the range and the chart and table update together.</span></div>`
    + `${lineChart({ labels: years.map(String), values: pops, unit: 'm', decimals: 1 })}`
    + `<table class="data"><thead><tr><th>Year</th><th>Population</th><th>Growth</th></tr></thead><tbody>${rows}</tbody></table>`
    + `<p class="card-note">Source: World Bank World Development Indicators, 2024 vintage.</p></section>`
    + `<div class="grid2"><section class="card"><h2>Age structure, 2024</h2>`
    + `<p class="card-note">Share of the population in each age band. World Bank WDI.</p>`
    + `${hbarChart({ rows: AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), unit: '%', color: '#12808a' })}`
    + `<p class="card-note">A young country: 24.6% are under 15 and only 7.3% are 65 or older. Median age 30.1 (UN, 2024).</p></section>`
    + `<section class="card"><h2>Most populous provinces</h2>`
    + `<p class="card-note">Millions of people, mid-2024 (BPS).</p>`
    + `${hbarChart({ rows: top10, unit: 'm', color: '#e8a13a' })}`
    + `<p><a href="#/provinces">See all 38 provinces &rarr;</a></p></section></div>`
    + `<section class="card"><h2>Where people live</h2><p>Java holds <b>156.9 million</b> people (55.6% of the country) on 6.6% of the land. Sumatra holds 61.5 million (21.8%). The other five island groups share the remaining 22.6% — Kalimantan, Sulawesi, Bali–Nusa Tenggara, Maluku and Papua. Jakarta is the densest province by far: about 16,200 people per km², against a national average of about 149.</p>`
    + `<p class="card-note">Island-group totals: BPS mid-2024 estimates, via the provinces table.</p></section>`;
}

export function economyPage(metric = 'gdp') {
  const isGdp = metric === 'gdp';
  const chart = isGdp
    ? lineChart({ labels: SERIES.years.map(String), values: SERIES.gdpUsdBn, unit: ' bn', color: '#0e6b6b', decimals: 0 })
    : barChart({ labels: SERIES.years.map((y) => String(y).slice(2)), values: SERIES.gdpGrowth, unit: '%', color: '#12808a' });
  const sectorRows = [...SECTORS].sort((a, b) => b.share - a.share).slice(0, 6);
  return `<h1>Economy</h1><p class="lede">A $1.40 trillion economy in 2024 — the 16th largest in the world — growing about 5% a year, with manufacturing as its biggest sector.</p>`
    + `<section class="card"><h2>GDP and growth, 2015–2024</h2>`
    + `<div class="controls" role="group" aria-label="Chart metric">`
    + `<button class="toggle${isGdp ? ' active' : ''}" data-metric="gdp">GDP in US$ billions</button>`
    + `<button class="toggle${!isGdp ? ' active' : ''}" data-metric="growth">Real growth, % per year</button></div>`
    + `${chart}<p class="card-note">${isGdp ? 'Nominal GDP, current US$. World Bank WDI.' : 'Real GDP growth at constant prices. BPS: 5.03% in 2024; the 2020 dip is the pandemic contraction of 2.1%.'}</p></section>`
    + `<div class="grid2"><section class="card"><h2>What the economy makes</h2>`
    + `<p class="card-note">Share of GDP by sector, 2024 (BPS, current prices).</p>`
    + `${donutChart({ slices: sectorRows.map((s) => ({ label: s.name, value: s.share })), centerLabel: 'Top 6 sectors', centerValue: '65.5%' })}`
    + `<p class="card-note">The six biggest sectors make up 65.5% of GDP; the rest is spread across smaller services. <a href="#/about">Full sector list &rarr;</a></p></section>`
    + `<section class="card"><h2>Trade &amp; money, 2024</h2><dl class="stats">`
    + TRADE.map((t) => `<div><dt>${esc(t.label)}</dt><dd><b>${esc(t.value)}</b><span>${esc(t.note)}</span></dd></div>`).join('')
    + `</dl></section></div>`
    + `<section class="card"><h2>Prices and jobs</h2><div class="grid2">`
    + `<div><h3>Inflation, % per year</h3>${barChart({ labels: SERIES.years.slice(-6).map((y) => String(y).slice(2)), values: SERIES.inflation.slice(-6), unit: '%', color: '#e8a13a', height: 200 })}<p class="card-note">Calendar-year CPI change, BPS. 2024: 1.57% — the lowest in years.</p></div>`
    + `<div><h3>Unemployment, % of labour force</h3>${barChart({ labels: SERIES.years.slice(-6).map((y) => String(y).slice(2)), values: SERIES.unemployment.slice(-6), unit: '%', color: '#d96a4a', height: 200 })}<p class="card-note">Open unemployment, August survey, BPS. 2024: 4.91%.</p></div>`
    + `</div></section>`;
}

export function provincesPage() {
  const regions = [...new Set(PROVINCES.map((p) => p.region))];
  return `<h1>Provinces</h1><p class="lede">All 38 provinces, mid-2024. Search by name or capital, filter by island group, sort any column — and download the table as a CSV.</p>`
    + `<section class="card"><div class="controls">`
    + `<label>Search <input id="prov-search" type="search" placeholder="e.g. Java, Medan, Papua…" aria-label="Search provinces"></label>`
    + `<label>Island group <select id="prov-region" aria-label="Filter by island group"><option value="">All groups</option>${regions.map((r) => `<option>${esc(r)}</option>`).join('')}</select></label>`
    + `<button class="btn small" id="prov-csv">Download CSV</button></div>`
    + `<p id="prov-count" class="card-note" aria-live="polite"></p>`
    + `<div class="table-wrap"><table class="data sortable" id="prov-table"><thead><tr>`
    + `<th><button data-sort="name">Province</button></th><th><button data-sort="capital">Capital</button></th>`
    + `<th><button data-sort="region">Island group</button></th><th><button data-sort="popM">Population (m)</button></th>`
    + `<th><button data-sort="area">Area (km²)</button></th><th><button data-sort="density">Density (/km²)</button></th>`
    + `<th><button data-sort="share">Share</button></th></tr></thead><tbody id="prov-body"></tbody></table></div>`
    + `<p class="card-note">Population: BPS mid-2024 estimates (millions, rounded). Density and share are computed by this page from the population and area columns. Jakarta's density is about 16,200 people per km².</p></section>`;
}

export function peoplePage() {
  return `<h1>People</h1><p class="lede">Health, schooling and work for 283.5 million Indonesians — the numbers behind the headlines.</p>`
    + `<section class="card"><h2>Poverty is falling</h2>`
    + `<p class="card-note">Share of people below the national poverty line, September each year (BPS). 2024: 8.57% — 24.06 million people, the lowest since records began in 1960.</p>`
    + `${lineChart({ labels: SERIES.years.slice(-6).map(String), values: SERIES.poverty.slice(-6), unit: '%', color: '#4d9a5f', decimals: 2 })}`
    + `<p class="card-note">The poverty line in September 2024 was Rp 595,242 per person per month. The 2020 rise is the pandemic year.</p></section>`
    + PEOPLE.map((g) => `<section class="card"><h2>${esc(g.group)}</h2><dl class="stats">`
      + g.items.map((i) => `<div><dt>${esc(i.label)}</dt><dd><b>${esc(i.value)}</b><span>${esc(i.source)} · ${esc(String(i.year))}</span></dd></div>`).join('')
      + `</dl></section>`).join('')
    + `<section class="card"><h2>Reading these numbers</h2><p>Indonesia's unemployment looks low (4.91% by the BPS August survey) partly because many people work informally — about half of workers are self-employed or family workers. Youth unemployment (13.1%) is the sharper problem. And the Gini index of 34.9 hides wide gaps between provinces: Jakarta's economy per person is several times that of the eastern provinces.</p></section>`;
}

export function aboutPage() {
  return `<h1>About &amp; sources</h1><p class="lede">Indonesia in Numbers is an independent reference site. It is not affiliated with BPS, the World Bank or the IMF; it quotes their published figures and says so next to every number.</p>`
    + `<section class="card"><h2>Sources</h2><ul class="sources">`
    + SOURCES.map((s) => `<li><b>${esc(s.name)}</b><br>${esc(s.note)}</li>`).join('')
    + `</ul><p class="card-note">Figures were checked against these sources in November 2026. Where two sources disagree — for example BPS's August-survey unemployment (4.91%) versus the ILO modelled estimate (3.3%) — the site says which one it uses and why.</p></section>`
    + `<section class="card"><h2>How the site works</h2><ul class="plain">`
    + `<li>Every figure lives in <code>data.js</code>; charts are drawn as SVG by <code>charts.js</code>. Nothing is fetched from the internet — the site runs entirely from its own files, on a desktop or a phone.</li>`
    + `<li>Province densities and shares are computed in the browser from the population and area columns, so they can never drift out of step with the table.</li>`
    + `<li>Population and GDP series run 2015–2024, the latest complete years published when this site was built.</li>`
    + `<li>Sector shares are BPS current-price shares for 2024 and add to 100%.</li></ul></section>`
    + `<section class="card"><h2>Definitions</h2><dl class="stats">`
    + `<div><dt>GDP</dt><dd><b>The value of all goods and services produced</b><span>Nominal GDP is at current prices; real growth strips out price changes.</span></dd></div>`
    + `<div><dt>Poverty rate</dt><dd><b>Share of people below the national poverty line</b><span>BPS sets the line from the cost of a basic basket; September 2024: Rp 595,242 per person per month.</span></dd></div>`
    + `<div><dt>Open unemployment</dt><dd><b>Share of the labour force without work and looking</b><span>BPS August survey (Sakernas). The ILO modelled figure differs because it is estimated, not surveyed.</span></dd></div>`
    + `<div><dt>Gini index</dt><dd><b>0 = everyone earns the same, 100 = one person earns everything</b><span>Indonesia, 2024: 34.9 (World Bank).</span></dd></div>`
    + `</dl></section>`
    + `<section class="card"><h2>Full sector list, 2024</h2><p class="card-note">Share of GDP, BPS current prices.</p><ul class="plain">`
    + [...SECTORS].sort((a, b) => b.share - a.share).map((s) => `<li>${esc(s.name)} — <b>${s.share}%</b></li>`).join('')
    + `</ul></section>`;
}

export function notFound() {
  return `<h1>Page not found</h1><p class="lede">There is no page at this address. Try one of these instead:</p>`
    + `<ul class="explore"><li><a href="#/">Home — Indonesia in Numbers</a></li><li><a href="#/population">Population</a></li>`
    + `<li><a href="#/economy">Economy</a></li><li><a href="#/provinces">Provinces</a></li><li><a href="#/people">People</a></li></ul>`;
}
