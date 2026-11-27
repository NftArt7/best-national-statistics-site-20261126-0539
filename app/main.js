// Router and page interactions for Indonesia in Numbers.
// Hash routes: #/  #/population  #/economy  #/provinces  #/people  #/about
// Every control on every page is wired here; nothing is a dead button.

import { PROVINCES } from './data.js';
import { aboutPage, economyPage, home, notFound, peoplePage, populationPage, provincesPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

// ---- province table state -------------------------------------------------
const provState = { query: '', region: '', sort: 'popM', dir: -1 };
const TOTAL_POP = PROVINCES.reduce((s, p) => s + p.popM, 0);

function density(p) {
  return (p.popM * 1000000) / p.area;
}

function filteredProvinces() {
  const q = provState.query.trim().toLowerCase();
  const rows = PROVINCES.filter((p) => {
    const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q);
    const matchesRegion = !provState.region || p.region === provState.region;
    return matchesQuery && matchesRegion;
  });
  const key = provState.sort;
  rows.sort((a, b) => {
    const av = key === 'density' ? density(a) : key === 'share' ? a.popM : a[key];
    const bv = key === 'density' ? density(b) : key === 'share' ? b.popM : b[key];
    if (typeof av === 'string') return provState.dir * av.localeCompare(bv);
    return provState.dir * (av - bv);
  });
  return rows;
}

function renderProvinceRows() {
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  if (!body) return;
  const rows = filteredProvinces();
  body.innerHTML = rows.map((p) => `<tr><td><b>${p.name}</b></td><td>${p.capital}</td><td>${p.region}</td>`
    + `<td>${p.popM.toFixed(1)}</td><td>${p.area.toLocaleString('en-US')}</td>`
    + `<td>${Math.round(density(p)).toLocaleString('en-US')}</td>`
    + `<td>${((p.popM / TOTAL_POP) * 100).toFixed(1)}%</td></tr>`).join('')
    || `<tr><td colspan="7">No province matches that search. Try clearing the filter.</td></tr>`;
  if (count) {
    count.textContent = rows.length === PROVINCES.length
      ? `Showing all ${PROVINCES.length} provinces, sorted by ${provState.sort === 'popM' ? 'population' : provState.sort}.`
      : `Showing ${rows.length} of ${PROVINCES.length} provinces.`;
  }
}

function downloadProvincesCsv() {
  const head = 'Province,Capital,Island group,Population (millions),Area (km2),Density (/km2),Share (%)\n';
  const lines = filteredProvinces().map((p) => [
    p.name, p.capital, p.region, p.popM.toFixed(1), p.area,
    Math.round(density(p)), ((p.popM / TOTAL_POP) * 100).toFixed(1),
  ].join(',')).join('\n');
  const blob = new Blob([head + lines + '\n'], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'indonesia-provinces-2024.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---- routes ---------------------------------------------------------------
const ROUTES = {
  '': home,
  population: () => populationPage(window.__popRange || '10'),
  economy: () => economyPage(window.__econMetric || 'gdp'),
  provinces: provincesPage,
  people: peoplePage,
  about: aboutPage,
};

function currentRoute() {
  const m = location.hash.match(/^#\/([a-z-]*)/);
  return m ? m[1] : '';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const page = ROUTES[route] || notFound;
  document.title = `${page === home ? 'Indonesia in Numbers' : route.charAt(0).toUpperCase() + route.slice(1)} | Indonesia in Numbers`;
  app.innerHTML = page();
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\//, '');
    a.classList.toggle('current', target === route);
    a.setAttribute('aria-current', target === route ? 'page' : 'false');
  });
  if (route === 'provinces') renderProvinceRows();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// ---- controls, delegated so they survive re-renders -----------------------
document.addEventListener('click', (event) => {
  const metricBtn = event.target.closest('[data-metric]');
  if (metricBtn) {
    window.__econMetric = metricBtn.dataset.metric;
    render();
    return;
  }
  const sortBtn = event.target.closest('[data-sort]');
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (provState.sort === key) provState.dir *= -1;
    else { provState.sort = key; provState.dir = key === 'name' || key === 'capital' || key === 'region' ? 1 : -1; }
    renderProvinceRows();
    return;
  }
  if (event.target.closest('#prov-csv')) downloadProvincesCsv();
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'prov-search') {
    provState.query = event.target.value;
    renderProvinceRows();
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'prov-region') {
    provState.region = event.target.value;
    renderProvinceRows();
  }
  if (event.target.id === 'pop-range') {
    window.__popRange = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
