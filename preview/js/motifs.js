// Reusable motifs for "Plato's Key".
// Flat inked line art and Catppuccin fills only.

import {
  C, F, W, H, clamp, lerp, p, text, card, pill, rr, line, arrow, strokePath,
  icon, vectorStrip, vectorRow, measure, underline, leader, bracket,
} from './kit.js';

// ---------------------------------------------------------------- word maps

export const WORD_POINTS = {
  dog: [0.28, 0.56],
  cat: [0.39, 0.60],
  puppy: [0.23, 0.68],
  wolf: [0.20, 0.47],
  car: [0.80, 0.28],
  apple: [0.72, 0.79],
  house: [0.83, 0.62],
  tree: [0.62, 0.85],
  king: [0.62, 0.22],
  queen: [0.72, 0.20],
  man: [0.60, 0.36],
  woman: [0.70, 0.34],
  paris: [0.34, 0.30],
  berlin: [0.50, 0.25],
  france: [0.42, 0.44],
  germany: [0.56, 0.40],
};

const SPANISH = {
  perro: [0.28, 0.56],
  gato: [0.39, 0.60],
  cachorro: [0.23, 0.68],
  lobo: [0.20, 0.47],
  coche: [0.80, 0.28],
  manzana: [0.72, 0.79],
  casa: [0.83, 0.62],
  arbol: [0.62, 0.85],
  rey: [0.62, 0.22],
  reina: [0.72, 0.20],
  hombre: [0.60, 0.36],
  mujer: [0.70, 0.34],
};

const CLUSTER_SHAPE = ['dog', 'puppy', 'wolf', 'cat', 'tree'];

function mapPos(x, y, w, h, nx, ny, rot = 0) {
  const padX = Math.max(52, w * 0.10);
  const padY = Math.max(52, h * 0.11);
  let px = x + padX + nx * (w - padX * 2);
  let py = y + padY + ny * (h - padY * 2);
  if (rot) {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const dx = px - cx;
    const dy = py - cy;
    px = cx + dx * Math.cos(rot) - dy * Math.sin(rot);
    py = cy + dx * Math.sin(rot) + dy * Math.cos(rot);
  }
  return [px, py];
}

// A recessed scatter-plot of words.
export function mapPanel(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, rot = 0, points = WORD_POINTS, pointList = null,
    color = C.muted, dotColor = C.fg, labels = true, labelSize = 40,
    labelColor = C.muted, labelAlpha = 1, labelOffsets = null,
    highlight = [], highlightColor = C.yellow,
    shape = null, shapeColor = C.muted, shapeAlpha = 0.5, shapeProgress = 1,
    grid = true, gridGap = 52, frame = true, dotR = 5.5, prefix = null,
    title = null,
  } = o;
  if (alpha <= 0.001) return null;
  ctx.save();
  ctx.globalAlpha *= alpha;

  if (frame) {
    card(ctx, x, y, w, h, {
      fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha: 1,
    });
  }

  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();

  if (grid) {
    ctx.fillStyle = 'rgba(205,214,244,0.10)';
    for (let gx = x + 30; gx < x + w - 10; gx += gridGap) {
      for (let gy = y + 30; gy < y + h - 10; gy += gridGap) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const names = pointList || Object.keys(points);
  const pos = {};
  for (const name of names) {
    if (!points[name]) continue;
    pos[name] = mapPos(x, y, w, h, points[name][0], points[name][1], rot);
  }

  if (shape) {
    for (let i = 0; i < shape.length - 1; i++) {
      const a = pos[shape[i]];
      const b = pos[shape[i + 1]];
      if (a && b) line(ctx, a[0], a[1], b[0], b[1], {
        color: shapeColor, width: 2.2, alpha: shapeAlpha, dash: [9, 9],
        progress: clamp(shapeProgress * (shape.length - 1) - i),
      });
    }
  }

  for (const name of names) {
    const q = pos[name];
    if (!q) continue;
    const on = highlight.includes(name);
    ctx.fillStyle = on ? highlightColor : dotColor;
    ctx.beginPath();
    ctx.arc(q[0], q[1], on ? dotR * 1.8 : dotR, 0, Math.PI * 2);
    ctx.fill();
    if (on) {
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(q[0], q[1], dotR * 3.2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  if (labels) {
    for (const name of names) {
      const q = pos[name];
      if (!q) continue;
      const on = highlight.includes(name);
      const label = prefix ? prefix + name : name;
      const nearRight = q[0] > x + w - 170;
      const off = labelOffsets && labelOffsets[name] ? labelOffsets[name] : null;
      const tx = off ? q[0] + off[0] : nearRight ? q[0] - 16 : q[0] + 16;
      const ty = off ? q[1] + off[1] : q[1] + (q[1] > y + h - 70 ? -18 : 40);
      const align = off ? (off[0] < 0 ? 'right' : 'left') : nearRight ? 'right' : 'left';
      text(ctx, label, tx, ty, {
        size: on ? labelSize + 4 : labelSize,
        weight: on ? 600 : 450,
        color: on ? highlightColor : labelColor,
        align, alpha: labelAlpha,
      });
    }
  }
  ctx.restore();

  if (title) {
    text(ctx, title, x + 30, y + 48, { size: 38, weight: 500, color: C.muted });
  }

  ctx.restore();
  return { pos, toPanel: (name) => pos[name] };
}

export function spanishPoints() {
  return SPANISH;
}

// ---------------------------------------------------------------- model card

export function modelCard(ctx, x, y, w, h, o = {}) {
  const {
    label = 'model A', sub = null, color = C.modelA, alpha = 1,
    accent = true, iconName = 'chip', tag = null, compact = false,
    dim = false,
  } = o;
  if (alpha <= 0.001) return;
  const a = alpha * (dim ? 0.45 : 1);
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: dim ? C.border : 'rgba(205,214,244,0.18)',
    lw: 1.8, r: 22, alpha: a, accent: accent ? color : null, accentW: 5,
  });
  const pad = compact ? 26 : 34;
  icon(ctx, iconName, x + pad, y + pad + 4, compact ? 40 : 52, {
    color, alpha: a, width: 3.2,
  });
  text(ctx, label, x + pad + (compact ? 54 : 70), y + pad + (compact ? 26 : 38), {
    size: compact ? 38 : 48, weight: 550, color: C.fg, alpha: a,
  });
  if (sub) {
    text(ctx, sub, x + pad + (compact ? 54 : 70), y + pad + (compact ? 58 : 82), {
      size: 36, weight: 400, color: C.muted, alpha: a,
    });
  }
  if (tag) {
    pill(ctx, x + w - pad, y + pad + 2, tag, {
      size: 36, color, bg: 'rgba(205,214,244,0.06)', stroke: 'rgba(205,214,244,0.14)',
      padX: 14, padY: 7, align: 'right', alpha: a,
    });
  }
  // A quiet row of weights, just enough to say "a trained object".
  const barY = y + h - pad;
  for (let i = 0; i < 6; i++) {
    const bw = (w - pad * 2) * (0.4 + ((i * 37) % 60) / 100) / 6;
    rr(ctx, x + pad + i * ((w - pad * 2) / 6), barY, Math.max(6, bw - 8), 4, 2);
    ctx.fillStyle = i === 2 ? color : C.surface2;
    ctx.globalAlpha = a * (i === 2 ? 1 : 0.7);
    ctx.fill();
    ctx.globalAlpha = a;
  }
}

// ---------------------------------------------------------------- key chip

export function keyChip(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, label = 'key', color = C.key, sub = null, iconSize = 38,
    cells = 7, dim = false, align = 'left',
  } = o;
  if (alpha <= 0.001) return;
  const a = alpha * (dim ? 0.5 : 1);
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: 'rgba(249,226,175,0.30)', lw: 1.8, r: 16, alpha: a,
  });
  icon(ctx, 'key', x + 16, y + h / 2 - iconSize / 2, iconSize, {
    color, alpha: a, width: 3.4,
  });
  const tx = x + 16 + iconSize + 14;
  text(ctx, label, tx, y + h / 2 + (sub ? -6 : 1), {
    size: 36, weight: 550, color, alpha: a, baseline: 'middle',
  });
  if (sub) {
    text(ctx, sub, tx, y + h / 2 + 26, {
      size: 36, weight: 400, color: C.muted, alpha: a, baseline: 'middle',
    });
  }
  // Two compact heat strips at the right edge; never cover the label.
  vectorStrip(ctx, x + w - 64, y + h / 2 - 26, 18, 52, {
    color, alpha: a, seed: 7, cells,
  });
  vectorStrip(ctx, x + w - 38, y + h / 2 - 26, 18, 52, {
    color, alpha: a * 0.85, seed: 11, cells,
  });
}

// ---------------------------------------------------------------- answers

export function answerCard(ctx, x, y, w, h, o = {}) {
  const {
    prompt = 'The capital of Germany is', answer = null, color = C.modelA,
    alpha = 1, answerAlpha = 1, size = 96, promptSize = 40, dim = false,
  } = o;
  if (alpha <= 0.001) return;
  const a = alpha * (dim ? 0.5 : 1);
  card(ctx, x, y, w, h, {
    fill: C.surface, stroke: 'rgba(205,214,244,0.18)', lw: 1.8, r: 24, alpha: a,
    accent: color, accentW: 5,
  });
  text(ctx, prompt, x + 38, y + 78, {
    size: promptSize, weight: 400, color: C.muted, alpha: a,
  });
  line(ctx, x + 38, y + 104, x + w - 38, y + 104, {
    color: C.border, width: 1.4, alpha: a, rough: 0,
  });
  if (answer) {
    text(ctx, answer, x + 38, y + h - 48, {
      size, weight: 500, color: C.fg, alpha: a * answerAlpha, ls: -2,
    });
  }
}

// ---------------------------------------------------------------- layers

// A vertical stack of transformer layers with one early key and a late read.
export function layerStack(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, n = 12, keyBand = null, keyAlpha = 0, lateAlpha = 0,
    color = C.modelA, keyColor = C.key, lateColor = C.green, labels = true,
  } = o;
  if (alpha <= 0.001) return;
  const gap = 7;
  const bh = (h - gap * (n - 1)) / n;
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) {
    const by = y + i * (bh + gap);
    const inKey = keyBand === i;
    const late = i >= n - 3 && lateAlpha > 0;
    rr(ctx, x, by, w, bh, 5);
    ctx.fillStyle = inKey ? keyColor : late ? C.green : C.surface;
    ctx.globalAlpha = alpha * (inKey ? Math.max(0.24, keyAlpha) : late ? 0.30 * lateAlpha : 0.55);
    ctx.fill();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = inKey ? keyColor : late ? 'rgba(166,227,161,0.55)' : C.border;
    ctx.lineWidth = inKey || late ? 2 : 1;
    ctx.stroke();
  }
  if (labels) {
    text(ctx, 'early layers', x + w + 22, y + bh * 2.4, { size: 36, color: C.muted, alpha: 0.9 });
    text(ctx, 'later layers', x + w + 22, y + h - bh * 1.4, { size: 36, color: C.muted, alpha: Math.max(0.35, lateAlpha) });
  }
  ctx.restore();
}

// ---------------------------------------------------------------- people

export function headProfile(ctx, x, y, s = 1, o = {}) {
  const { alpha = 1, color = C.fg } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Head profile, facing right.
  ctx.beginPath();
  ctx.moveTo(-26, 62);
  ctx.quadraticCurveTo(-40, 10, -6, -24);
  ctx.quadraticCurveTo(28, -52, 54, -28);
  ctx.quadraticCurveTo(72, -10, 64, 8);
  ctx.quadraticCurveTo(61, 18, 70, 26);
  ctx.quadraticCurveTo(63, 30, 60, 30);
  ctx.quadraticCurveTo(62, 42, 52, 46);
  ctx.quadraticCurveTo(37, 54, 18, 50);
  ctx.quadraticCurveTo(14, 64, 20, 80);
  ctx.stroke();
  // neck
  ctx.beginPath();
  ctx.moveTo(20, 80);
  ctx.quadraticCurveTo(8, 90, -2, 98);
  ctx.stroke();
  // eye + ear
  ctx.beginPath(); ctx.arc(34, 2, 2.8, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
  ctx.beginPath(); ctx.arc(-8, 12, 10, -0.8, 1.5); ctx.stroke();
  ctx.restore();
}

export function thoughtBubble(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, stroke = C.borderStrong, fill = C.surface, label = null, labelAlpha = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, 30);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();
  // three trailing circles
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 34 - i * 18, y + h + 22 + i * 16, 6 - i * 1.4, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.stroke();
  }
  if (label) text(ctx, label, x + w / 2, y + h / 2 + 14, {
    size: 44, weight: 500, color: C.fg, align: 'center', alpha: labelAlpha,
  });
  ctx.restore();
}

// ---------------------------------------------------------------- cave

export function cave(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, shadows = 0, worldA = 0, objects = 0, people = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // Cave mouth / wall cross-section.
  strokePath(ctx, [
    [x + 20, y + h],
    [x + 20, y + h * 0.55],
    [x + 70, y + h * 0.20],
    [x + w * 0.34, y + h * 0.06],
    [x + w * 0.62, y + h * 0.10],
    [x + w * 0.82, y + h * 0.26],
    [x + w - 20, y + h * 0.22],
    [x + w - 20, y + h],
  ], { color: C.dim, width: 3, alpha: 0.8, rough: 1.1 });
  line(ctx, x + 20, y + h, x + w - 20, y + h, { color: C.dim, width: 3, alpha: 0.8, rough: 0.8 });

  // Fire.
  const fx = x + 175;
  const fy = y + h - 82;
  const flick = 1 + 0.04 * Math.sin(shadows * 9);
  ctx.save();
  ctx.translate(fx, fy);
  ctx.scale(flick, 1);
  ctx.fillStyle = C.peach;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-26, -30, -12, -62);
  ctx.quadraticCurveTo(-2, -38, 6, -46);
  ctx.quadraticCurveTo(8, -84, 22, -94);
  ctx.quadraticCurveTo(24, -58, 44, -48);
  ctx.quadraticCurveTo(30, -20, 18, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = C.yellow;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.quadraticCurveTo(-8, -28, 6, -54);
  ctx.quadraticCurveTo(16, -30, 28, -22);
  ctx.quadraticCurveTo(18, -8, 12, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  strokePath(ctx, [[fx - 34, fy + 4], [fx + 44, fy + 4]], { color: C.dim, width: 3, alpha: 0.7 });
  // Fire light rays (flat lines, no glow).
  for (let i = 0; i < 4; i++) {
    const ang = -0.9 + i * 0.28;
    line(ctx, fx + Math.cos(ang) * 60, fy + Math.sin(ang) * 60,
      fx + Math.cos(ang) * 96, fy + Math.sin(ang) * 96,
      { color: C.peach, width: 2, alpha: 0.35 + 0.1 * i });
  }

  // Objects on a low table.
  const ox = x + w * 0.35;
  const oy = y + h - 150;
  if (objects > 0) {
    ctx.save();
    ctx.globalAlpha *= objects;
    // text page
    rr(ctx, ox - 72, oy - 54, 70, 88, 4);
    ctx.strokeStyle = C.fg; ctx.lineWidth = 2.6; ctx.stroke();
    for (let i = 0; i < 4; i++) line(ctx, ox - 62, oy - 36 + i * 14, ox - 22, oy - 36 + i * 14, { color: C.muted, width: 1.6, rough: 0 });
    // image
    rr(ctx, ox + 14, oy - 54, 78, 68, 4);
    ctx.strokeStyle = C.fg; ctx.lineWidth = 2.6; ctx.stroke();
    line(ctx, ox + 22, oy + 4, ox + 40, oy - 22, { color: C.muted, width: 1.8, rough: 0 });
    line(ctx, ox + 40, oy - 22, ox + 56, oy - 2, { color: C.muted, width: 1.8, rough: 0 });
    line(ctx, ox + 56, oy - 2, ox + 78, oy + 4, { color: C.muted, width: 1.8, rough: 0 });
    // audio strip
    const bx = ox + 112;
    for (let i = 0; i < 5; i++) {
      const bh = 10 + ((i * 13) % 34);
      line(ctx, bx + i * 9, oy + 12, bx + i * 9, oy + 12 - bh, { color: C.fg, width: 2.4, rough: 0 });
    }
    ctx.restore();
  }
  line(ctx, ox - 86, oy + 40, ox + 168, oy + 40, { color: C.dim, width: 2.2, alpha: 0.7 });

  // Shadows on the wall.
  if (shadows > 0) {
    ctx.save();
    ctx.globalAlpha *= shadows;
    const sx = x + w - 330;
    const sy = y + h - 240;
    ctx.fillStyle = 'rgba(17,17,27,0.85)';
    // page shadow
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 54, sy - 84);
    ctx.lineTo(sx + 98, sy - 40);
    ctx.lineTo(sx + 42, sy + 42);
    ctx.closePath(); ctx.fill();
    // image shadow
    ctx.beginPath();
    ctx.moveTo(sx + 84, sy + 12);
    ctx.lineTo(sx + 132, sy - 76);
    ctx.lineTo(sx + 188, sy - 24);
    ctx.lineTo(sx + 136, sy + 64);
    ctx.closePath(); ctx.fill();
    // audio shadow
    ctx.beginPath();
    ctx.moveTo(sx + 170, sy + 22);
    ctx.lineTo(sx + 202, sy - 58);
    ctx.lineTo(sx + 236, sy - 14);
    ctx.lineTo(sx + 206, sy + 58);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // People watching.
  if (people > 0) {
    ctx.save();
    ctx.globalAlpha *= people;
    for (let i = 0; i < 3; i++) {
      const px = x + w * 0.55 + i * 74;
      const py = y + h - 82;
      ctx.strokeStyle = C.muted;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(px, py - 82 + i * 4, 13, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px, py - 69 + i * 4);
      ctx.lineTo(px + 4, py - 26);
      ctx.stroke();
      // seated legs
      ctx.beginPath();
      ctx.moveTo(px + 4, py - 26); ctx.lineTo(px - 22, py - 10); ctx.lineTo(px - 22, py + 8);
      ctx.moveTo(px + 4, py - 26); ctx.lineTo(px + 30, py - 12); ctx.lineTo(px + 30, py + 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------- bookshelf

export function bookshelf(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, color = C.muted, highlight = null, highlightAlpha = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const shelves = 3;
  const sh = h / shelves;
  for (let s = 0; s < shelves; s++) {
    const yy = y + s * sh;
    line(ctx, x, yy + sh - 8, x + w, yy + sh - 8, { color, width: 3, alpha: 0.7, rough: 0.6 });
    const bw = 26;
    const n = Math.floor(w / (bw + 12));
    for (let i = 0; i < n; i++) {
      const bh = sh * (0.52 + ((i * 29) % 30) / 100);
      const bx = x + 8 + i * (bw + 12);
      const by = yy + sh - 12 - bh;
      const on = highlight && highlight[0] === s && highlight[1] === i;
      rr(ctx, bx, by, bw, bh, 3);
      ctx.fillStyle = on ? C.key : C.surface;
      ctx.globalAlpha = alpha * (on ? highlightAlpha : 0.75);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = on ? C.key : C.border;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      if (on) {
        line(ctx, bx + 6, by + 10, bx + bw - 6, by + 10, { color: C.bg, width: 1.4, alpha: 0.7, rough: 0 });
        line(ctx, bx + 6, by + 18, bx + bw - 6, by + 18, { color: C.bg, width: 1.4, alpha: 0.5, rough: 0 });
      }
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------- dna

export function dna(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, color = C.fg, accent = C.green, progress = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const n = 26;
  const ptsA = [];
  const ptsB = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const yy = y + t * h;
    const amp = w * 0.28;
    ptsA.push([x + w / 2 + Math.sin(t * Math.PI * 4) * amp, yy]);
    ptsB.push([x + w / 2 - Math.sin(t * Math.PI * 4) * amp, yy]);
  }
  strokePath(ctx, ptsA, { color, width: 3.2, alpha, progress, rough: 0.7 });
  strokePath(ctx, ptsB, { color, width: 3.2, alpha, progress, rough: 0.7 });
  for (let i = 2; i < n - 2; i += 3) {
    line(ctx, ptsA[i][0], ptsA[i][1], ptsB[i][0], ptsB[i][1], {
      color: accent, width: 2, alpha: alpha * 0.55 * progress, rough: 0,
    });
  }
  ctx.restore();
}

// ---------------------------------------------------------------- adapter

export function adapter(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, color = C.key, alphaPlug = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // socket on the right
  const sx = x + w * 0.60;
  const sy = y + h * 0.18;
  rr(ctx, sx, sy, w * 0.34, h * 0.64, 10);
  ctx.strokeStyle = C.muted; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = C.well; ctx.fill();
  ctx.fillStyle = C.bg;
  rr(ctx, sx + 16, sy + 24, 14, 42, 4); ctx.fill();
  rr(ctx, sx + 40, sy + 24, 14, 42, 4); ctx.fill();
  // plug on the left
  const px = x + w * 0.04;
  const py = y + h * 0.28;
  rr(ctx, px, py, w * 0.26, h * 0.44, 10);
  ctx.strokeStyle = C.modelB; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = C.surface; ctx.fill();
  rr(ctx, px + w * 0.26 - 2, py + 18, 22, 12, 4);
  ctx.fillStyle = C.modelB; ctx.fill();
  rr(ctx, px + w * 0.26 - 2, py + h * 0.44 - 30, 22, 12, 4);
  ctx.fill();
  // adapter key in the middle
  const ax = x + w * 0.34;
  const ay = y + h * 0.36;
  rr(ctx, ax, ay, w * 0.22, h * 0.28, 8);
  ctx.fillStyle = C.surface2; ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.stroke();
  icon(ctx, 'key', ax + 14, ay + h * 0.06, h * 0.16, { color, width: 3.4 });
  ctx.restore();
}

// ---------------------------------------------------------------- balance

export function balance(ctx, x, y, s = 1, o = {}) {
  const { alpha = 1, left = C.green, right = C.red, tilt = 0, checks = true } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = C.muted;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  // post + base
  line(ctx, 0, -140, 0, 120, { color: C.muted, width: 4, rough: 0 });
  line(ctx, -80, 120, 80, 120, { color: C.muted, width: 4, rough: 0 });
  // beam
  ctx.save();
  ctx.rotate(tilt);
  line(ctx, -170, -140, 170, -140, { color: C.fg, width: 4, rough: 0 });
  // pans
  for (const side of [-1, 1]) {
    const px = side * 160;
    const col = side < 0 ? left : right;
    line(ctx, px, -140, px - 46, -38, { color: C.faint, width: 2, rough: 0 });
    line(ctx, px, -140, px + 46, -38, { color: C.faint, width: 2, rough: 0 });
    ctx.beginPath();
    ctx.arc(px, -24, 50, Math.PI, 0);
    ctx.strokeStyle = col;
    ctx.lineWidth = 4;
    ctx.stroke();
    if (checks && side < 0) {
      strokePath(ctx, [[px - 18, -8], [px - 2, 8], [px + 24, -22]], { color: col, width: 5, rough: 0.4 });
    } else if (checks) {
      strokePath(ctx, [[px - 18, -22], [px + 20, 6]], { color: col, width: 5, rough: 0.4 });
      strokePath(ctx, [[px + 20, -22], [px - 18, 6]], { color: col, width: 5, rough: 0.4 });
    }
  }
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------- window

export function plainTextWindow(ctx, x, y, w, h, o = {}) {
  const { alpha = 1, lines = 5, color = C.fg, label = null, labelAlpha = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  card(ctx, x, y, w, h, { fill: C.well, stroke: C.borderStrong, lw: 2, r: 14, alpha: 1 });
  // little header rule only
  line(ctx, x + 20, y + 54, x + w - 20, y + 54, { color: C.border, width: 1.4, rough: 0 });
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i === 0 ? C.muted : C.surface2;
    ctx.beginPath(); ctx.arc(x + 30 + i * 20, y + 30, 4, 0, Math.PI * 2); ctx.fill();
  }
  const widths = [0.74, 0.86, 0.63, 0.9, 0.52];
  for (let i = 0; i < lines; i++) {
    const lw = (w - 48) * widths[i % widths.length];
    line(ctx, x + 24, y + 84 + i * 30, x + 24 + lw, y + 84 + i * 30, {
      color, width: 3, alpha: 0.55, rough: 0,
    });
  }
  if (label) {
    text(ctx, label, x + w / 2, y + h + 48, {
      size: 40, color: C.muted, align: 'center', alpha: labelAlpha,
    });
  }
  ctx.restore();
}

// ---------------------------------------------------------------- rotation

export function rotationGlyph(ctx, cx, cy, r, o = {}) {
  const { alpha = 1, color = C.rotate, start = -1.2, end = 1.6, progress = 1, width = 4 } = o;
  if (alpha <= 0.001) return;
  const a0 = start;
  const a1 = lerp(start, end, clamp(progress));
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, r, a0, a1);
  ctx.stroke();
  if (progress > 0.85) {
    const x = cx + Math.cos(a1) * r;
    const y = cy + Math.sin(a1) * r;
    const tang = a1 + Math.PI / 2;
    ctx.translate(x, y);
    ctx.rotate(tang);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-16, -9);
    ctx.lineTo(-16, 9);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- statement

export function statement(ctx, lines, y, o = {}) {
  const { size = 72, color = C.fg, alpha = 1, align = 'center', x = W / 2, lh = 1.18 } = o;
  lines.forEach((ln, i) => {
    text(ctx, ln, x, y + i * size * lh, { size, weight: 500, color, align, alpha, ls: -0.8 });
  });
}

export function rule(ctx, x, y, w, o = {}) {
  const { color = C.border, alpha = 1, width = 1.5, progress = 1 } = o;
  line(ctx, x, y, x + w, y, { color, width, alpha, progress, rough: 0 });
}
