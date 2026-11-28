// Hearth Ledger — small SVG charts, drawn from the site's own figures.
// No chart library: two tiny builders, one for a vertical bar chart and one
// for a donut, both pure SVG so they render identically everywhere.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Vertical bars. items: [{ label, value, color }]. Returns an SVG string.
export function barChart(items, { width = 640, height = 260, money } = {}) {
  const max = Math.max(...items.map((i) => i.value), 1);
  const padL = 8;
  const padB = 34;
  const padT = 30;
  const innerH = height - padB - padT;
  const slot = (width - padL * 2) / items.length;
  const barW = Math.min(64, slot * 0.55);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">`;
  out += `<line x1="${padL}" y1="${height - padB}" x2="${width - padL}" y2="${height - padB}" class="chart-axis"/>`;
  items.forEach((item, i) => {
    const h = Math.max(2, (item.value / max) * innerH);
    const x = padL + slot * i + (slot - barW) / 2;
    const y = height - padB - h;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${item.color}"/>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle" class="chart-value">${escape(money ? money(item.value) : item.value)}</text>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" class="chart-label">${escape(item.label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Donut with a single filled arc (0..1) and a label in the middle.
export function donut(fraction, { size = 150, color = '#4e7a3a', track = '#e8e0d2', label = '' } = {}) {
  const r = 62;
  const c = 2 * Math.PI * r;
  const filled = Math.max(0, Math.min(1, fraction)) * c;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="donut">
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="16"/>
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="16"
    stroke-dasharray="${filled.toFixed(1)} ${c.toFixed(1)}" stroke-linecap="round"
    transform="rotate(-90 ${size / 2} ${size / 2})"/>
  <text x="50%" y="47%" text-anchor="middle" class="donut-label">${escape(label)}</text>
  <text x="50%" y="63%" text-anchor="middle" class="donut-sub">saved</text>
</svg>`;
}
