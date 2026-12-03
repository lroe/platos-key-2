import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, numberedChip,
} from '../kit.js';
import { keyChip, modelCard, rotationGlyph, dna, adapter } from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 35. CRISPR

const cr = {
  third: at('third crispr for ai', 44),
  half: at('comparison is half right', 44),
  crispr: at('crispr edits the genome', 44),
  place: at('in place', 44),
  edits: at('edits nothing', 44),
  swaps: at('swaps one hidden state', 44),
  less: at('works less than half the time', 44),
};

export const crispr = {
  id: 'crispr',
  title: 'CRISPR for AI?',
  start: start(44),
  end: 599.96,
  draw(ctx, t) {
    const q = cr;
    const base = p(t, 0.25, 0.6);
    const third = p(t, q.third - 0.10, 0.6);
    const half = p(t, q.half - 0.10, 0.6);
    const crisprA = p(t, q.crispr - 0.10, 0.7);
    const place = p(t, q.place - 0.10, 0.6);
    const edits = p(t, q.edits - 0.10, 0.7);
    const swaps = p(t, q.swaps - 0.10, 0.6);
    const less = p(t, q.less - 0.10, 0.6);

    text(ctx, 'CRISPR for AI', 960, 240, {
      size: 58, weight: 500, color: C.fg, align: 'center', alpha: third, ls: -1,
    });
    if (half > 0) {
      text(ctx, 'the comparison is half right', 960, 302, {
        size: 42, weight: 400, color: C.key, align: 'center', alpha: half,
      });
    }

    // Left: CRISPR edits in place.
    card(ctx, 210, 350, 640, 500, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.8,
    });
    if (crisprA > 0) {
      dna(ctx, 270, 410, 190, 380, { color: C.fg, accent: C.green, alpha: crisprA });
      text(ctx, 'CRISPR', 510, 500, {
        size: 50, weight: 550, color: C.fg, alpha: crisprA,
      });
      text(ctx, 'edits the genome', 510, 560, {
        size: 40, weight: 400, color: C.muted, alpha: crisprA * 0.9,
      });
      if (place > 0) {
        text(ctx, 'in place', 510, 630, {
          size: 44, weight: 500, color: C.green, alpha: place,
        });
        icon(ctx, 'check', 510, 670, 40, { color: C.green, alpha: place, width: 4 });
      }
    }

    // Right: Plato's Key edits nothing.
    card(ctx, 1070, 350, 640, 500, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.8,
    });
    if (edits > 0) {
      text(ctx, "Plato's Key", 1110, 430, {
        size: 50, weight: 550, color: C.fg, alpha: edits,
      });
      text(ctx, 'edits nothing', 1110, 490, {
        size: 42, weight: 500, color: C.key, alpha: edits,
      });
      keyChip(ctx, 1110, 530, 360, 84, { label: 'a key', color: C.key, alpha: edits });
      if (swaps > 0) {
        text(ctx, 'swaps one hidden state', 1110, 664, {
          size: 40, weight: 400, color: C.muted, alpha: swaps * 0.9,
        });
      }
      if (less > 0) {
        text(ctx, 'works less than half the time', 1110, 746, {
          size: 44, weight: 500, color: C.wrong, alpha: less,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 36. adapter

const ad = {
  travel: at('travel adapter', 44),
  some: at('some of the time', 44),
  cheap: at('cheap small and reusable', 44),
  control: at('center of ai control', 44),
  prediction: at('prediction not a result', 44),
};

export const adapterScene = {
  id: 'travel-adapter',
  title: 'A travel adapter',
  start: 599.96,
  end: start(45),
  draw(ctx, t) {
    const q = ad;
    const base = p(t, 0.25, 0.6);
    const travel = p(t, q.travel - 0.10, 0.7);
    const some = p(t, q.some - 0.10, 0.6);
    const cheap = p(t, q.cheap - 0.10, 0.6);
    const control = p(t, q.control - 0.10, 0.6);
    const pred = p(t, q.prediction - 0.55, 0.6);

    card(ctx, 470, 270, 980, 360, {
      fill: C.well, stroke: C.border, lw: 1.4, r: 24, alpha: base * 0.7,
    });
    adapter(ctx, 560, 300, 800, 300, { alpha: travel, color: C.key });
    if (travel > 0) {
      text(ctx, 'a travel adapter', 960, 220, {
        size: 50, weight: 500, color: C.fg, align: 'center', alpha: travel, ls: -1,
      });
    }
    if (some > 0) {
      text(ctx, 'fits some of the time', 960, 690, {
        size: 44, weight: 500, color: C.key, align: 'center', alpha: some,
      });
    }

    if (cheap > 0) {
      const chips = ['cheap', 'small', 'reusable'];
      let total = 0;
      const widths = chips.map((label) => measure(ctx, label, 40, 500) + 46);
      total = widths.reduce((a, b) => a + b, 0) + 24 * (chips.length - 1);
      let xx = 960 - total / 2;
      for (let i = 0; i < chips.length; i++) {
        pill(ctx, xx + widths[i] / 2, 780, chips[i], {
          size: 40, weight: 500, color: C.fg, bg: C.surface,
          stroke: C.border, padX: 22, padY: 12, align: 'center', alpha: cheap,
        });
        xx += widths[i] + 24;
      }
    }

    if (control > 0) {
      text(ctx, 'a foothold, not the centre', 960, 890, {
        size: 46, weight: 400, color: C.muted, align: 'center', alpha: control,
      });
    }
    if (pred > 0) {
      text(ctx, 'a prediction, not a result', 960, 958, {
        size: 44, weight: 500, color: C.claim, align: 'center', alpha: pred,
      });
    }
  },
};

// ---------------------------------------------------------------- 37. EPFL

const ep = {
  push: at('pushback on the plato story', 45),
  epfl: at('researchers at epfl', 45),
  icml: at('at icml', 45),
  inflated: at('similarity scores get inflated', 45),
  wider: at('wider and deeper', 45),
  correct: at('correct for that', 45),
  global: at('global convergence disappears', 45),
  local: at("what's left is local", 45),
};

export const epfl = {
  id: 'epfl',
  title: 'The pushback',
  start: start(45),
  end: 640.74,
  draw(ctx, t) {
    const q = ep;
    const base = p(t, 0.25, 0.6);
    const push = p(t, q.push - 0.10, 0.6);
    const inflated = p(t, q.inflated - 0.10, 0.9);
    const correct = p(t, q.correct - 0.10, 0.8);
    const globalA = p(t, q.global - 0.10, 0.6);
    const local = p(t, q.local - 0.10, 0.6);

    // Chart.
    const x = 300;
    const y = 330;
    const w = 860;
    const h = 420;
    line(ctx, x, y + h, x + w, y + h, { color: C.muted, width: 2, alpha: base, rough: 0 });
    line(ctx, x, y, x, y + h, { color: C.muted, width: 2, alpha: base, rough: 0 });
    text(ctx, 'popular similarity score', x, y - 28, {
      size: 38, weight: 400, color: C.muted, alpha: base,
    });
    text(ctx, 'model width / depth', x + w, y + h + 50, {
      size: 38, weight: 400, color: C.muted, align: 'right', alpha: base,
    });

    // Quiet grid lines give the empty plot a readable scale.
    ctx.save();
    ctx.globalAlpha = base * 0.12;
    ctx.strokeStyle = C.muted;
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(x, y + h * i / 4);
      ctx.lineTo(x + w, y + h * i / 4);
      ctx.stroke();
    }
    for (let i = 1; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(x + w * i / 5, y);
      ctx.lineTo(x + w * i / 5, y + h);
      ctx.stroke();
    }
    ctx.restore();

    if (inflated > 0) {
      const pts = [[0, 0.18], [0.18, 0.24], [0.36, 0.36], [0.54, 0.54], [0.72, 0.75], [0.9, 0.90], [1, 0.96]];
      strokePath(ctx, pts.map(([u, v]) => [x + u * w, y + h - v * h]), {
        color: C.wrong, width: 5, alpha: 0.95, progress: inflated, rough: 0.4,
      });
      text(ctx, 'inflated', x + w - 10, y + 44, {
        size: 42, weight: 500, color: C.wrong, align: 'right', alpha: p(t, q.inflated + 0.6, 0.6),
      });
    }
    if (correct > 0) {
      const pts = [[0, 0.28], [0.2, 0.30], [0.4, 0.32], [0.6, 0.32], [0.8, 0.34], [1, 0.34]];
      strokePath(ctx, pts.map(([u, v]) => [x + u * w, y + h - v * h]), {
        color: C.rotate, width: 5, alpha: 0.95, progress: correct, rough: 0.4,
      });
      text(ctx, 'corrected', x + w - 10, y + h - 34, {
        size: 40, weight: 500, color: C.rotate, align: 'right', alpha: p(t, q.correct + 0.5, 0.6),
      });
    }

    // Right inset: global cloud becomes local clusters.
    const ix = 1260;
    const iy = 310;
    const iw = 480;
    const ih = 470;
    card(ctx, ix, iy, iw, ih, {
      fill: C.well, stroke: C.border, lw: 1.4, r: 20, alpha: base * 0.7,
    });
    if (globalA > 0) {
      ctx.save();
      ctx.globalAlpha = globalA * (1 - 0.65 * local);
      const pts = [];
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2;
        const r = 70 + (i % 5) * 22;
        pts.push([ix + iw / 2 + Math.cos(a) * r, iy + ih / 2 + Math.sin(a) * r * 0.7]);
      }
      ctx.strokeStyle = 'rgba(205,214,244,0.20)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j += 5) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
      }
      for (const [px, py] of pts) {
        ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = C.muted; ctx.fill();
      }
      ctx.restore();
    }
    if (local > 0) {
      const clusters = [[ix + 150, iy + 170], [ix + 330, iy + 150], [ix + 240, iy + 330]];
      for (let c = 0; c < clusters.length; c++) {
        const [cx, cy] = clusters[c];
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9;
          const r = 22 + (i % 3) * 14;
          ctx.fillStyle = c === 0 ? C.modelA : c === 1 ? C.modelB : C.rotate;
          ctx.globalAlpha = local * 0.9;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      text(ctx, 'what is left: local', ix + iw / 2, iy + ih + 50, {
        size: 42, weight: 500, color: C.rotate, align: 'center', alpha: local,
      });
    }

    text(ctx, 'EPFL · ICML', 300, 250, {
      size: 38, weight: 400, color: C.muted, alpha: p(t, q.epfl - 0.10, 0.6),
    });
  },
};

// ---------------------------------------------------------------- 38. both right

const br = {
  aristotelian: at('aristotelian version', 45),
  stanford: at('stanford team reads', 45),
  both: at('both can be partly right', 45),
  grand: at('grand one shared reality', 45),
};

export const bothright = {
  id: 'both-right',
  title: 'Both partly right',
  start: 640.74,
  end: start(46),
  draw(ctx, t) {
    const q = br;
    const base = p(t, 0.25, 0.6);
    const aristo = p(t, q.aristotelian - 0.10, 0.6);
    const stan = p(t, q.stanford - 0.10, 0.6);
    const both = p(t, q.both - 0.10, 0.6);
    const grand = p(t, q.grand - 0.60, 0.6);

    const cards = [
      { x: 220, title: 'Platonic', sub: 'one shared reality', a: stan, c: C.world },
      { x: 1160, title: 'Aristotelian', sub: 'local structure', a: aristo, c: C.rotate },
    ];
    for (const c of cards) {
      card(ctx, c.x, 340, 540, 360, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.8,
        accent: c.c, accentW: 4,
      });
      if (c.a > 0) {
        text(ctx, c.title, c.x + 36, 440, {
          size: 56, weight: 550, color: c.c, alpha: c.a,
        });
        text(ctx, c.sub, c.x + 36, 500, {
          size: 40, weight: 400, color: C.muted, alpha: c.a * 0.9,
        });
      }
    }

    // A key carries facts between the two views.
    keyChip(ctx, 820, 480, 280, 84, {
      label: 'facts', color: C.key, alpha: both,
    });
    arrow(ctx, 1160, 522, 1110, 522, {
      color: C.rotate, width: 2.4, alpha: both * 0.7, progress: both, head: 12,
    });
    arrow(ctx, 760, 522, 810, 522, {
      color: C.rotate, width: 2.4, alpha: both * 0.7, progress: both, head: 12,
    });

    if (both > 0) {
      text(ctx, 'both can be partly right', 960, 800, {
        size: 50, weight: 500, color: C.fg, align: 'center', alpha: both, ls: -1,
      });
    }
    if (grand > 0) {
      text(ctx, 'a rotation carries facts', 960, 880, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: grand,
      });
      text(ctx, 'without the grand story', 960, 932, {
        size: 42, weight: 400, color: C.claim, align: 'center', alpha: grand,
      });
    }
  },
};
