// Canvas charts, drawn with no library: bar, line and horizontal-bar.
// Every chart labels its axes and values so it reads in a screenshot.
const INK = "#14313d";
const MUTED = "#5c707a";
const TEAL = "#0e7c6b";
const AMBER = "#d98e04";
const LIGHT = "#e3f0ec";

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 600;
  canvas.width = w * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = "12px system-ui, sans-serif";
  return { ctx, w, h: height };
}

export function drawSeries(canvas, labels, values, opts) {
  const { ctx, w, h } = setup(canvas, 260);
  const padL = 52, padR = 14, padT = 26, padB = 30;
  const max = Math.max(...values) * 1.12;
  const min = Math.min(0, Math.min(...values));
  const x0 = padL, x1 = w - padR, y0 = padT, y1 = h - padB;
  const X = (i) => x0 + (i * (x1 - x0)) / Math.max(1, labels.length - 1);
  const Y = (v) => y1 - ((v - min) / (max - min)) * (y1 - y0);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#d5dee2"; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const y = Y(v);
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.fillStyle = MUTED; ctx.textAlign = "right";
    ctx.fillText(opts.format(v), x0 - 8, y + 4);
  }
  ctx.fillStyle = INK; ctx.textAlign = "center";
  labels.forEach((l, i) => ctx.fillText(String(l), X(i), h - 10));
  if (opts.type === "line") {
    ctx.strokeStyle = TEAL; ctx.lineWidth = 3; ctx.beginPath();
    values.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
    ctx.stroke();
    ctx.fillStyle = TEAL;
    values.forEach((v, i) => { ctx.beginPath(); ctx.arc(X(i), Y(v), 4, 0, 7); ctx.fill(); });
  } else {
    const bw = Math.min(46, ((x1 - x0) / labels.length) * 0.6);
    values.forEach((v, i) => {
      ctx.fillStyle = i === values.length - 1 ? AMBER : TEAL;
      ctx.fillRect(X(i) - bw / 2, Y(v), bw, y1 - Y(v));
      // Value inside the bar top (white) so it can never collide with the
      // y-axis labels; below the bar for a negative value.
      if (v >= 0) { ctx.fillStyle = "#ffffff"; ctx.fillText(opts.format(v), X(i), Y(v) + 16); }
      else { ctx.fillStyle = INK; ctx.fillText(opts.format(v), X(i), Y(v) + 16); }
    });
  }
  if (opts.type === "line") {
    // Labels below the points: the top gridline's value sits right above
    // the first point, so a label above it would collide with it.
    ctx.fillStyle = INK; ctx.textAlign = "center";
    values.forEach((v, i) => ctx.fillText(opts.format(v), X(i), Y(v) + 18));
  }
  // Bar values are drawn inside the bars, in the bar branch above.
  ctx.fillStyle = MUTED; ctx.textAlign = "left";
  ctx.fillText(opts.unit || "", x0, 14);
}

export function drawHBars(canvas, items, format) {
  const rowH = 34, top = 8;
  const { ctx, w, h } = setup(canvas, top + items.length * rowH + 8);
  const max = Math.max(...items.map((d) => d.value));
  const labelW = 150;
  ctx.clearRect(0, 0, w, h);
  items.forEach((d, i) => {
    const y = top + i * rowH;
    ctx.fillStyle = INK; ctx.textAlign = "right";
    ctx.fillText(d.label, labelW - 10, y + 15);
    const bw = (w - labelW - 70) * (d.value / max);
    ctx.fillStyle = i === 0 ? AMBER : TEAL;
    ctx.fillRect(labelW, y + 4, Math.max(2, bw), 18);
    ctx.fillStyle = INK; ctx.textAlign = "left";
    ctx.fillText(format(d.value), labelW + bw + 8, y + 18);
  });
}
