// Drawing kit for "Plato's Key".
// Authored on a fixed 1920 x 1080 grid. Catppuccin Mocha only.
// Flat fills, inked lines, no gradients, no glow, no shadows.

export const W = 1920;
export const H = 1080;

export const C = {
  // Catppuccin Mocha
  bg: '#1E1E2E',
  mantle: '#181825',
  crust: '#11111B',
  fg: '#CDD6F4',
  muted: '#A6ADC8',
  dim: '#7F849C',
  faint: '#6C7086',
  surface: '#313244',
  surface2: '#45475A',
  current: '#585B70',
  well: '#181825',
  red: '#F38BA8',
  maroon: '#EBA0AC',
  peach: '#FAB387',
  yellow: '#F9E2AF',
  green: '#A6E3A1',
  teal: '#94E2D5',
  sky: '#89DCEB',
  sapphire: '#74C7EC',
  blue: '#89B4FA',
  lavender: '#B4BEFE',
  mauve: '#CBA6F7',
  pink: '#F5C2E7',

  // Semantic aliases
  modelA: '#89DCEB',   // the model that answers
  modelB: '#CBA6F7',   // the donor model
  key: '#F9E2AF',      // a hidden-state key
  rotate: '#A6E3A1',   // rotation / translation / success
  wrong: '#F38BA8',    // failure / risk
  claim: '#FAB387',    // prediction / claim
  world: '#B4BEFE',    // shared world / Plato
  line: 'rgba(205,214,244,0.20)',
  lineStrong: 'rgba(205,214,244,0.38)',
  border: 'rgba(205,214,244,0.15)',
  borderStrong: 'rgba(205,214,244,0.30)',
};

export const F = {
  display: "'Space Grotesk', 'Inter', system-ui, sans-serif",
  body: "'Inter', system-ui, sans-serif",
};

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeInCubic = (t) => t * t * t;
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function spring(t) {
  const x = clamp(t);
  return 1 - Math.cos(x * Math.PI * 1.5) * Math.exp(-5.2 * x);
}

// Progress 0..1 from absolute time.
export function p(t, start, dur = 0.5) {
  return easeOutCubic(clamp((t - start) / dur));
}
export function pe(t, start, dur = 0.5) {
  return easeOutExpo(clamp((t - start) / dur));
}
export function pin(t, start, end, fin = 0.4, fout = 0.4) {
  return Math.min(p(t, start, fin), 1 - p(t, end - fout, fout));
}

export function enter(t, start, dur = 0.55, dx = 0, dy = 16) {
  const q = spring(clamp((t - start) / dur));
  const a = p(t, start, dur * 0.72);
  return { a, dx: dx * (1 - q), dy: dy * (1 - q), s: 0.985 + 0.015 * q, q };
}

export function away(t, start, dur = 0.35) {
  return 1 - easeInCubic(clamp((t - start) / dur));
}

export function setFont(ctx, size, weight = 500, family = F.display) {
  ctx.font = `${weight} ${size}px ${family}`;
}

export function measure(ctx, str, size, weight = 500, family = F.display, ls = 0) {
  setFont(ctx, size, weight, family);
  const m = ctx.measureText(str).width;
  return m + Math.max(0, str.length - 1) * ls;
}

export function text(ctx, str, x, y, o = {}) {
  const {
    size = 44, weight = 500, family = F.display, color = C.fg, align = 'left',
    baseline = 'alphabetic', alpha = 1, ls = 0, maxWidth, italic = false,
  } = o;
  if (alpha <= 0.001 || !str) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  setFont(ctx, size, weight, family);
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${ls}px`;
  if (italic) {
    ctx.translate(x, y);
    ctx.transform(1, 0, -0.16, 1, 0, 0);
    ctx.fillText(str, 0, 0);
  } else if (maxWidth) {
    ctx.fillText(str, x, y, maxWidth);
  } else {
    ctx.fillText(str, x, y);
  }
  ctx.restore();
}

export function wrap(ctx, str, size, maxWidth, weight = 450, family = F.body) {
  setFont(ctx, size, weight, family);
  const words = str.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && cur) {
      lines.push(cur);
      cur = w;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

export function paragraph(ctx, str, x, y, maxWidth, o = {}) {
  const { size = 40, lh = 1.38, weight = 450, family = F.body, color = C.fg, alpha = 1, align = 'left' } = o;
  const lines = wrap(ctx, str, size, maxWidth, weight, family);
  lines.forEach((ln, i) => {
    text(ctx, ln, x, y + i * size * lh, { size, weight, family, color, alpha, align });
  });
  return lines.length * size * lh;
}

export function rr(ctx, x, y, w, h, r = 18) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function card(ctx, x, y, w, h, o = {}) {
  const {
    fill = C.surface, stroke = C.border, lw = 1.6, r = 18,
    alpha = 1, accent = null, accentW = 4, dash = null, rot = 0,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x + w / 2, y + h / 2);
  if (rot) ctx.rotate(rot);
  ctx.translate(-w / 2, -h / 2);
  rr(ctx, 0, 0, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (accent) {
    ctx.save();
    rr(ctx, 0, 0, w, h, r);
    ctx.clip();
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, accentW);
    ctx.restore();
  }
  ctx.restore();
}

export function pill(ctx, x, y, label, o = {}) {
  const {
    size = 34, weight = 500, family = F.display, color = C.fg, bg = C.surface2,
    padX = 20, padY = 10, alpha = 1, stroke = null, ls = 0.2, h = null,
    align = 'left',
  } = o;
  const tw = measure(ctx, label, size, weight, family, ls);
  const height = h ?? size + padY * 2;
  const width = tw + padX * 2;
  const x0 = align === 'center' ? x - width / 2 : align === 'right' ? x - width : x;
  const y0 = y - height / 2;
  card(ctx, x0, y0, width, height, { fill: bg, stroke, r: height / 2, alpha });
  text(ctx, label, x0 + width / 2, y0 + height / 2 + size * 0.02, {
    size, weight, family, color, align: 'center', baseline: 'middle', alpha, ls,
  });
  return { w: width, h: height, x: x0, y: y0 };
}

// ---- lines ----------------------------------------------------------------

function noise1(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

export function pathLen(pts) {
  let d = 0;
  for (let i = 1; i < pts.length; i++) d += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return d;
}

export function strokePath(ctx, pts, o = {}) {
  const {
    color = C.fg, width = 3, alpha = 1, progress = 1, dash = null, cap = 'round',
    rough = 0.55, close = false, fill = null, join = 'round',
  } = o;
  if (alpha <= 0.001 || progress <= 0 || pts.length < 2) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineCap = cap;
  ctx.lineJoin = join;
  ctx.lineWidth = width;

  const draw = [];
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === 0 || i === pts.length - 1 || rough === 0) draw.push([x, y]);
    else draw.push([x + noise1(x * 0.31 + y) * rough, y + noise1(y * 0.27 - x) * rough]);
  }

  const total = pathLen(draw);
  const lim = total * clamp(progress);
  ctx.beginPath();
  let acc = 0;
  let started = false;
  for (let i = 0; i < draw.length; i++) {
    if (i === 0) {
      ctx.moveTo(draw[0][0], draw[0][1]);
      started = true;
      continue;
    }
    const seg = Math.hypot(draw[i][0] - draw[i - 1][0], draw[i][1] - draw[i - 1][1]);
    if (acc + seg >= lim) {
      const f = seg < 1e-5 ? 0 : (lim - acc) / seg;
      ctx.lineTo(lerp(draw[i - 1][0], draw[i][0], f), lerp(draw[i - 1][1], draw[i][1], f));
      break;
    }
    ctx.lineTo(draw[i][0], draw[i][1]);
    acc += seg;
  }
  if (started) {
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (dash) ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.restore();
}

export function line(ctx, x1, y1, x2, y2, o = {}) {
  strokePath(ctx, [[x1, y1], [x2, y2]], o);
}

export function arrow(ctx, x1, y1, x2, y2, o = {}) {
  const {
    color = C.fg, width = 3, alpha = 1, progress = 1, head = 15, headA = 0.65,
    dashed = false, curve = 0,
  } = o;
  if (alpha <= 0.001 || progress <= 0.001) return;
  const q = easeOutCubic(clamp(progress));
  let mx = (x1 + x2) / 2;
  let my = (y1 + y2) / 2;
  if (curve) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    mx += (-dy / len) * curve;
    my += (dx / len) * curve;
  }
  const l1 = Math.hypot(mx - x1, my - y1);
  const l2 = Math.hypot(x2 - mx, y2 - my);
  const total = l1 + l2;
  const lim = total * q;
  let ex = x2;
  let ey = y2;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  if (lim <= l1) {
    const f = l1 < 1e-5 ? 0 : lim / l1;
    ex = lerp(x1, mx, f);
    ey = lerp(y1, my, f);
    ctx.quadraticCurveTo(lerp(x1, mx, f * 0.55), lerp(y1, my, f * 0.55), ex, ey);
  } else {
    ctx.quadraticCurveTo(mx, my, x2, y2);
    const f = l2 < 1e-5 ? 0 : (lim - l1) / l2;
    ex = lerp(mx, x2, f);
    ey = lerp(my, y2, f);
    if (f < 1) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, ex, ey);
    }
  }
  if (dashed) ctx.setLineDash([10, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
  if (q > 0.92 && head > 0) {
    const ang = Math.atan2(ey - my, ex - mx);
    ctx.translate(ex, ey);
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-head, -head * headA);
    ctx.lineTo(-head * 0.72, 0);
    ctx.lineTo(-head, head * headA);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function underline(ctx, x, y, w, o = {}) {
  const { color = C.yellow, width = 5, alpha = 1, progress = 1 } = o;
  if (alpha <= 0.001) return;
  const q = clamp(progress);
  const mid = x + w / 2;
  strokePath(ctx, [[x, y], [mid, y - 2], [x + w, y + 1]], { color, width, alpha, progress: q, rough: 1.1 });
  if (q > 0.5) strokePath(ctx, [[x + 6, y + 5], [mid, y + 4], [x + w - 10, y + 6]], {
    color, width: width * 0.5, alpha: alpha * 0.45 * ((q - 0.5) * 2), progress: (q - 0.5) * 2, rough: 1.4,
  });
}

export function bracket(ctx, x1, x2, y, o = {}) {
  const { color = C.muted, width = 2, alpha = 1, tick = 12, progress = 1 } = o;
  const pts = [[x1, y - tick / 2], [x1, y], [x2, y], [x2, y - tick / 2]];
  strokePath(ctx, pts, { color, width, alpha, progress, rough: 0.4 });
}

export function leader(ctx, x1, y1, x2, y2, o = {}) {
  const { color = C.faint, width = 1.6, alpha = 1, dot = 3, progress = 1 } = o;
  line(ctx, x1, y1, x2, y2, { color, width, alpha: alpha * 0.9, progress, rough: 0.2 });
  if (progress > 0.9) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x1, y1, dot, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ---- icons ----------------------------------------------------------------

// Icon library drawn inside a 100x100 box (origin top-left).
export function icon(ctx, name, x, y, size, o = {}) {
  const { color = C.fg, alpha = 1, width = 3.4, progress = 1, fill = null, accent = null } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 100, size / 100);
  ctx.globalAlpha *= alpha;
  const st = (pts, opt = {}) => strokePath(ctx, pts, {
    color, width, alpha: 1, progress, rough: 0.5, ...opt,
  });
  const ball = (cx, cy, r, c = color, a = 1) => {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  switch (name) {
    case 'eye': {
      ctx.beginPath();
      ctx.moveTo(6, 50);
      ctx.quadraticCurveTo(50, 12, 94, 50);
      ctx.quadraticCurveTo(50, 88, 6, 50);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      st([[6, 50], [50, 14], [94, 50], [50, 86], [6, 50]]);
      ball(50, 50, 15, accent || color);
      ball(54, 45, 4.5, C.bg, 0.9);
      break;
    }
    case 'image': {
      rr(ctx, 6, 12, 88, 76, 10);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      st([[14, 76], [36, 48], [54, 68], [68, 54], [86, 76]]);
      ball(68, 32, 5.5, accent || color);
      break;
    }
    case 'text': {
      st([[14, 28], [86, 28]]);
      st([[14, 50], [75, 50]]);
      st([[14, 72], [58, 72]]);
      break;
    }
    case 'key': {
      ctx.beginPath();
      ctx.arc(28, 46, 18, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(28, 46, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      st([[46, 46], [88, 46]], { width: width * 1.05 });
      st([[70, 46], [70, 68]], { width: width * 1.05 });
      st([[84, 46], [84, 62]], { width: width * 1.05 });
      ball(28, 46, 4.5, accent || C.bg);
      break;
    }
    case 'chip': {
      rr(ctx, 22, 22, 56, 56, 6);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      rr(ctx, 38, 38, 24, 24, 3);
      ctx.strokeStyle = accent || color;
      ctx.lineWidth = width * 0.8;
      ctx.stroke();
      for (let k = 0; k < 3; k++) {
        st([[22 + k * 18, 22], [22 + k * 18, 12]], { width: width * 0.7 });
        st([[22 + k * 18, 78], [22 + k * 18, 88]], { width: width * 0.7 });
        st([[22, 22 + k * 18], [12, 22 + k * 18]], { width: width * 0.7 });
        st([[78, 22 + k * 18], [88, 22 + k * 18]], { width: width * 0.7 });
      }
      break;
    }
    case 'layers': {
      for (let k = 0; k < 3; k++) {
        const yy = 26 + k * 20;
        st([[50, yy], [86, yy + 14], [50, yy + 28], [14, yy + 14], [50, yy]], { width: width * 0.9 });
      }
      break;
    }
    case 'search': {
      ctx.beginPath(); ctx.arc(44, 44, 27, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      st([[64, 64], [86, 86]], { width: width * 1.1 });
      break;
    }
    case 'check': {
      st([[18, 52], [40, 74], [82, 26]], { width: width * 1.5, color: accent || color });
      break;
    }
    case 'cross': {
      st([[26, 26], [74, 74]], { color: accent || color });
      st([[74, 26], [26, 74]], { color: accent || color });
      break;
    }
    case 'lock': {
      rr(ctx, 18, 46, 64, 42, 8);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      st([[34, 46], [34, 30], [42, 18], [58, 18], [66, 30], [66, 46]]);
      ball(50, 66, 5, accent || color);
      break;
    }
    case 'book': {
      st([[14, 22], [14, 80], [50, 74], [86, 80], [86, 22], [50, 28], [14, 22]]);
      st([[50, 28], [50, 74]], { width: width * 0.8 });
      st([[24, 38], [42, 34]], { width: width * 0.6, alpha: 0.6 });
      st([[58, 34], [76, 38]], { width: width * 0.6, alpha: 0.6 });
      break;
    }
    case 'globe': {
      ctx.beginPath(); ctx.arc(50, 50, 36, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(50, 50, 15, 36, 0, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width * 0.75; ctx.stroke();
      st([[16, 42], [84, 42]], { width: width * 0.7 });
      st([[16, 60], [84, 60]], { width: width * 0.7 });
      break;
    }
    case 'door': {
      st([[22, 88], [22, 16], [78, 16], [78, 88], [22, 88]]);
      st([[58, 88], [58, 30], [70, 30], [70, 88]], { width: width * 0.75 });
      ball(36, 56, 4, accent || color);
      break;
    }
    case 'window': {
      st([[14, 18], [86, 18], [86, 82], [14, 82], [14, 18]]);
      st([[14, 40], [86, 40]], { width: width * 0.7 });
      st([[50, 40], [50, 82]], { width: width * 0.7 });
      break;
    }
    case 'scale': {
      st([[50, 14], [50, 84]]);
      st([[20, 82], [80, 82]]);
      st([[50, 20], [18, 28], [18, 48]]);
      st([[50, 20], [82, 28], [82, 48]]);
      st([[8, 48], [28, 48]], { width: width * 0.9 });
      st([[72, 48], [92, 48]], { width: width * 0.9 });
      break;
    }
    case 'bolt': {
      st([[54, 8], [30, 54], [48, 54], [40, 92], [70, 42], [52, 42], [54, 8]], { width: width * 1.1, fill: fill || null });
      break;
    }
    case 'clock': {
      ctx.beginPath(); ctx.arc(50, 50, 38, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      st([[50, 50], [50, 28]], { width: width * 1.1 });
      st([[50, 50], [66, 60]], { width: width * 1.1 });
      break;
    }
    case 'target': {
      ctx.beginPath(); ctx.arc(50, 50, 38, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      ctx.beginPath(); ctx.arc(50, 50, 22, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
      ball(50, 50, 7, accent || color);
      break;
    }
    case 'flask': {
      st([[40, 12], [40, 40], [18, 84], [82, 84], [60, 40], [60, 12]]);
      st([[34, 12], [66, 12]]);
      break;
    }
    case 'person': {
      ball(50, 26, 12, fill || color);
      st([[50, 38], [50, 68]], { width: width * 1.1 });
      st([[50, 46], [32, 58]]);
      st([[50, 46], [68, 58]]);
      st([[50, 68], [36, 92]]);
      st([[50, 68], [64, 92]]);
      break;
    }
    case 'people': {
      ball(36, 30, 10, fill || color);
      st([[36, 40], [36, 64]], { width: width * 1.05 });
      st([[36, 47], [22, 57]]);
      st([[36, 47], [50, 57]]);
      st([[36, 64], [26, 88]]);
      st([[36, 64], [46, 88]]);
      ball(66, 34, 10, fill || color);
      st([[66, 44], [66, 68]], { width: width * 1.05 });
      st([[66, 51], [52, 61]]);
      st([[66, 51], [80, 61]]);
      st([[66, 68], [56, 92]]);
      st([[66, 68], [76, 92]]);
      break;
    }
    case 'grid': {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          rr(ctx, 8 + i * 22, 8 + j * 22, 17, 17, 3);
          ctx.strokeStyle = color;
          ctx.lineWidth = width * 0.8;
          ctx.stroke();
        }
      }
      break;
    }
    case 'brain': {
      st([[30, 78], [20, 66], [22, 52], [14, 40], [26, 30], [40, 32], [48, 20], [62, 24], [70, 32], [84, 34], [88, 48], [82, 60], [84, 74], [70, 80], [58, 76], [46, 84], [34, 80], [30, 78]], { rough: 1.2 });
      st([[38, 44], [46, 52], [40, 62]], { width: width * 0.75, alpha: 0.8 });
      st([[56, 38], [52, 50], [62, 56], [56, 68]], { width: width * 0.75, alpha: 0.8 });
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(50, 50, 34, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ---- vectors --------------------------------------------------------------

export function vectorStrip(ctx, x, y, w, h, o = {}) {
  const { color = C.key, alpha = 1, seed = 1, cells = 8, gap = 2.2, accent = null } = o;
  if (alpha <= 0.001) return;
  const ch = (h - gap * (cells - 1)) / cells;
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let k = 0; k < cells; k++) {
    const v = Math.abs(Math.sin((seed * 12.9898 + k * 78.233) * 43758.5453) % 1);
    ctx.globalAlpha = alpha * (0.22 + v * 0.78);
    ctx.fillStyle = accent && k === (seed % cells) ? accent : color;
    rr(ctx, x, y + k * (ch + gap), w, ch, Math.min(2.5, ch / 2));
    ctx.fill();
  }
  ctx.restore();
}

export function vectorRow(ctx, x, y, n, w, h, o = {}) {
  const { gap = 10, color = C.key, alpha = 1, seed = 1, accent = null } = o;
  for (let i = 0; i < n; i++) {
    vectorStrip(ctx, x + i * (w + gap), y, w, h, { color, alpha, seed: seed + i * 7, accent });
  }
}

// ---- charts ---------------------------------------------------------------

export function hbar(ctx, x, y, w, h, frac, o = {}) {
  const {
    color = C.sky, alpha = 1, bg = 'rgba(205,214,244,0.08)', r = 6, label = null,
    value = null, labelSize = 38, valueSize = 44, valueColor = null, baseline = true,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = bg;
  ctx.fill();
  const ww = Math.max(h, w * clamp(frac));
  rr(ctx, x, y, ww, h, r);
  ctx.fillStyle = color;
  ctx.fill();
  if (label) {
    text(ctx, label, x - 18, y + h / 2 + 1, { size: labelSize, align: 'right', baseline: 'middle', color: C.fg });
  }
  if (value !== null) {
    text(ctx, value, x + ww + 18, y + h / 2 + 1, { size: valueSize, weight: 600, baseline: 'middle', color: valueColor || color });
  }
  if (baseline) {
    ctx.strokeStyle = C.line;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 1, y - 6);
    ctx.lineTo(x - 1, y + h + 6);
    ctx.stroke();
  }
  ctx.restore();
}

export function count(ctx, value, o = {}) {
  const {
    x = 0, y = 0, size = 150, weight = 500, color = C.fg, decimals = 0, alpha = 1,
    suffix = '', prefix = '', align = 'left', family = F.display, ls = -2,
  } = o;
  const str = prefix + Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }) + suffix;
  text(ctx, str, x, y, { size, weight, family, color, alpha, align, ls });
}

// ---- layouts --------------------------------------------------------------

export function numberedChip(ctx, x, y, n, o = {}) {
  const { color = C.mauve, size = 46, alpha = 1, filled = false } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.arc(x, y, size / 2, 0, Math.PI * 2);
  if (filled) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  text(ctx, String(n), x, y + 1, {
    size: size * 0.5, weight: 600, align: 'center', baseline: 'middle',
    color: filled ? C.bg : color,
  });
  ctx.restore();
}

export function dotGrid(ctx, x, y, cols, rows, o = {}) {
  const {
    gap = 30, r = 4.5, color = C.surface2, alpha = 1, lit = -1, litColor = C.key,
    litList = null, progress = 1,
  } = o;
  if (alpha <= 0.001) return;
  const total = cols * rows;
  ctx.save();
  ctx.globalAlpha *= alpha;
  let n = 0;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const on = litList ? litList.includes(n) : n < lit;
      const q = clamp(progress * total - n);
      if (q <= 0) { n++; continue; }
      ctx.globalAlpha = alpha * q;
      ctx.fillStyle = on ? litColor : color;
      ctx.beginPath();
      ctx.arc(x + i * gap, y + j * gap, on ? r * 1.25 : r, 0, Math.PI * 2);
      ctx.fill();
      n++;
    }
  }
  ctx.restore();
}

// ---- background ------------------------------------------------------------

// One flat Catppuccin fill. The cache is baked at the real canvas pixel
// resolution and never stretched up from 1920x1080.
let bgCache = null;
let bgKey = '';

function buildBackdrop(pw, ph) {
  const c = document.createElement('canvas');
  c.width = pw;
  c.height = ph;
  const g = c.getContext('2d');
  g.fillStyle = C.bg;
  g.fillRect(0, 0, pw, ph);
  bgCache = c;
  bgKey = `${pw}x${ph}`;
}

export function backdrop(ctx) {
  const pw = ctx.canvas.width;
  const ph = ctx.canvas.height;
  const key = `${pw}x${ph}`;
  if (!bgCache || bgKey !== key) buildBackdrop(pw, ph);
  ctx.drawImage(bgCache, 0, 0, W, H);
}

export function vignette() {}
