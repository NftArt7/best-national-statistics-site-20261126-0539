// Small SVG charts, drawn by hand — no library, no network.
// Every function returns an SVG string with a <title> and labelled values,
// so the chart is readable even without its colours.

const BLUE = '#0e6b6b';
const TEAL = '#12808a';
const AMBER = '#e8a13a';
const CORAL = '#d96a4a';
const GREEN = '#4d9a5f';
const SLATE = '#5b6b76';

function niceMax(values) {
  const top = Math.max(...values);
  if (top <= 0) return 1;
  // One step finer than the top power of ten, so the tallest bar or point
  // lands near (not far below) the top gridline: 1396 -> 1400, 283.5 -> 290.
  const step = 10 ** (Math.floor(Math.log10(top)) - 1);
  return Math.ceil(top / step) * step;
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Vertical bars with a value label on each bar.
export function barChart({ labels, values, unit = '', color = BLUE, height = 260 }) {
  const w = 640;
  const h = height;
  const padL = 44;
  const padB = 34;
  const padT = 26;
  const max = niceMax(values);
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const slot = innerW / values.length;
  const bw = Math.min(44, slot * 0.62);
  let bars = '';
  values.forEach((v, i) => {
    const bh = Math.max(2, (v / max) * innerH);
    const x = padL + slot * i + (slot - bw) / 2;
    const y = padT + innerH - bh;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"><title>${esc(labels[i])}: ${v}${unit}</title></rect>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#243640">${v}${unit}</text>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${(h - 12).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5b6b76">${esc(labels[i])}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${w - 12}" y2="${y}" stroke="#dfe7ea" stroke-width="1"/>`
      + `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#5b6b76">${(max * f).toFixed(0)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${grid}${bars}</svg>`;
}

// Line chart with dots, value labels and a filled area under the line.
export function lineChart({ labels, values, unit = '', color = TEAL, height = 260, decimals = 1 }) {
  const w = 640;
  const h = height;
  const padL = 46;
  const padB = 34;
  const padT = 28;
  const min = Math.min(0, ...values);
  const max = niceMax(values);
  const innerW = w - padL - 14;
  const innerH = h - padT - padB;
  const x = (i) => padL + (innerW * i) / (values.length - 1);
  const y = (v) => padT + innerH * (1 - (v - min) / (max - min));
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${padT + innerH} ${pts} ${x(values.length - 1).toFixed(1)},${padT + innerH}`;
  const dots = values.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"><title>${esc(labels[i])}: ${v.toFixed(decimals)}${unit}</title></circle>`).join('');
  // Value labels: every point on short series, otherwise only the first,
  // last, lowest and highest — a full label per point collides at phone
  // width. Label x is clamped so the edge labels are never cut off.
  const showAll = values.length <= 6;
  const minI = values.indexOf(Math.min(...values));
  const maxI = values.indexOf(Math.max(...values));
  const labelIdx = values.map((_, i) => i).filter((i) => showAll || i === 0 || i === values.length - 1 || i === minI || i === maxI);
  const valueLabels = labelIdx.map((i) => {
    const lx = Math.min(Math.max(x(i), 32), w - 32);
    // A point near the top gridline gets its label under the dot, so the
    // label never collides with the axis number at the left edge.
    const ly = y(values[i]) - 10 < padT + 14 ? y(values[i]) + 20 : y(values[i]) - 10;
    return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" fill="#243640">${values[i].toFixed(decimals)}${unit}</text>`;
  }).join('');
  const xlabels = labels.map((l, i) => `<text x="${x(i).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#5b6b76">${esc(l)}</text>`).join('');
  const grid = [0, 0.5, 1].map((f) => {
    const gy = padT + innerH * (1 - f);
    const val = min + (max - min) * f;
    return `<line x1="${padL}" y1="${gy}" x2="${w - 14}" y2="${gy}" stroke="#dfe7ea" stroke-width="1"/>`
      + `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#5b6b76">${val.toFixed(0)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block">${grid}`
    + `<polygon points="${area}" fill="${color}" opacity="0.10"/>`
    + `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${valueLabels}${xlabels}</svg>`;
}

// Horizontal bars — best for ranked lists such as provinces or sectors.
export function hbarChart({ rows, unit = '', color = BLUE, height = null }) {
  const rowH = 30;
  const h = height ?? rows.length * rowH + 14;
  const w = 640;
  const padL = 148;
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows.map((r, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, ((w - padL - 64) * r.value) / max);
    return `<text x="${padL - 8}" y="${y + 14}" text-anchor="end" font-size="12" fill="#243640">${esc(r.label)}</text>`
      + `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${color}"><title>${esc(r.label)}: ${r.value}${unit}</title></rect>`
      + `<text x="${(padL + bw + 6).toFixed(1)}" y="${y + 14}" font-size="12" fill="#243640">${r.value}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Ranked bar chart" style="width:100%;height:auto;display:block">${bars}</svg>`;
}

// Donut chart with a centre label and a legend list beside it.
export function donutChart({ slices, centerLabel, centerValue }) {
  const size = 240;
  const c = size / 2;
  const r = 82;
  const stroke = 30;
  const total = slices.reduce((s, x) => s + x.value, 0);
  const palette = [BLUE, TEAL, AMBER, CORAL, GREEN, '#7a6bb5', '#c98a2e', '#3f8f7a', '#8a5f9e', '#b0524f', '#6b8f3f', '#4a7fb5', '#a06a35', SLATE];
  let offset = 25;
  const arcs = slices.map((s, i) => {
    const frac = s.value / total;
    const len = frac * 2 * Math.PI * r;
    const dash = `${Math.max(0, len - 2).toFixed(1)} ${(2 * Math.PI * r - len + 2).toFixed(1)}`;
    const out = `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${palette[i % palette.length]}" stroke-width="${stroke}" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(1)}"><title>${esc(s.label)}: ${s.value}%</title></circle>`;
    offset += len;
    return out;
  }).join('');
  const legend = slices.map((s, i) => `<li><span class="swatch" style="background:${palette[i % palette.length]}"></span>${esc(s.label)} <b>${s.value}%</b></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="donut">${arcs}`
    + `<text x="${c}" y="${c - 6}" text-anchor="middle" font-size="13" fill="#5b6b76">${esc(centerLabel)}</text>`
    + `<text x="${c}" y="${c + 16}" text-anchor="middle" font-size="17" font-weight="700" fill="#243640">${esc(centerValue)}</text></svg>`
    + `<ul class="legend">${legend}</ul></div>`;
}

export const CHART_COLORS = { blue: BLUE, teal: TEAL, amber: AMBER, coral: CORAL, green: GREEN };
