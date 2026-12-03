import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, vectorStrip, hbar, bracket, numberedChip,
} from '../kit.js';
import {
  mapPanel, WORD_POINTS, spanishPoints, modelCard, keyChip, layerStack,
  rotationGlyph,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 13. facts

const fa = {
  hazy: at('hazy research', 17),
  facts: at('chose facts', 17),
  check: at('easy to check', 17),
};

export const facts = {
  id: 'facts',
  title: 'Facts as the test',
  start: start(17),
  end: start(18),
  draw(ctx, t) {
    const q = fa;
    const base = p(t, 0.25, 0.6);
    const hazy = p(t, q.hazy - 0.10, 0.6);
    const fact = p(t, q.facts - 0.10, 0.6);
    const check = p(t, q.check - 0.35, 0.6);

    // Lab card.
    card(ctx, 220, 330, 480, 300, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.8,
    });
    text(ctx, 'Hazy Research', 260, 420, {
      size: 58, weight: 550, color: C.fg, alpha: hazy,
    });
    text(ctx, 'Stanford', 260, 476, {
      size: 40, weight: 400, color: C.muted, alpha: hazy * 0.9,
    });
    line(ctx, 260, 512, 660, 512, { color: C.border, width: 1.4, alpha: hazy * 0.8, rough: 0 });
    text(ctx, 'the team behind the key', 260, 566, {
      size: 36, weight: 400, color: C.dim, alpha: hazy * 0.85,
    });

    // A fact card, easy to check.
    const fx = 960;
    const fy = 300;
    const fw = 640;
    const fh = 390;
    card(ctx, fx, fy, fw, fh, {
      fill: 'rgba(24,24,37,0.35)', stroke: C.border, lw: 1.6, r: 22,
      dash: fact < 0.9 ? [8, 8] : null, alpha: base * 0.7,
    });
    if (fact < 0.05) {
      for (let i = 0; i < 3; i++) {
        line(ctx, fx + 40, fy + 150 + i * 46, fx + 300 + i * 70, fy + 150 + i * 46, {
          color: C.surface2, width: 12, alpha: base * 0.35, rough: 0,
        });
      }
    }
    if (fact > 0) {
      card(ctx, fx, fy, fw, fh, {
        fill: C.well, stroke: C.borderStrong, lw: 1.8, r: 22, alpha: fact,
      });
    }
    text(ctx, 'a fact', fx + 40, fy + 64, {
      size: 40, weight: 400, color: C.muted, alpha: fact,
    });
    text(ctx, 'The capital of France', fx + 40, fy + 158, {
      size: 44, weight: 400, color: C.fg, alpha: fact,
    });
    text(ctx, '→', fx + 40, fy + 222, {
      size: 48, weight: 400, color: C.dim, alpha: fact,
    });
    text(ctx, 'Paris', fx + 110, fy + 226, {
      size: 82, weight: 500, color: C.fg, alpha: fact, ls: -2,
    });

    if (check > 0) {
      icon(ctx, 'check', fx + fw - 116, fy + 150, 70, {
        color: C.rotate, alpha: check, width: 4.2,
      });
      text(ctx, 'easy to check', fx + 40, fy + 326, {
        size: 44, weight: 500, color: C.rotate, alpha: check,
      });
    }

    // Arrow from lab to fact.
    arrow(ctx, 716, 480, 930, 480, {
      color: C.muted, width: 2.4, alpha: hazy * 0.7, progress: hazy, head: 12,
    });
  },
};

// ---------------------------------------------------------------- 14. lookup

const lk = {
  read: at('when a model reads', 18),
  lookup: at('something like a lookup', 18),
  early: at('early and middle layers', 18),
  key: at('builds a key', 18),
  france: at('at the word france', 18),
  later: at('later layers', 18),
  pull: at('pull the answer', 18),
  paris: at('paris', 18),
};

export const lookup = {
  id: 'lookup',
  title: 'A key at France',
  start: start(18),
  end: start(19),
  draw(ctx, t) {
    const q = lk;
    const base = p(t, 0.25, 0.6);
    const promptA = p(t, q.read - 0.10, 0.6);
    const early = p(t, q.early - 0.10, 0.6);
    const keyA = p(t, q.key - 0.10, 0.6);
    const later = p(t, q.later - 0.10, 0.6);
    const pull = p(t, q.pull - 0.10, 0.6);
    const paris = p(t, q.paris - 0.05, 0.5);

    const sx = 700;
    const sy = 230;
    const sw = 400;
    const sh = 620;

    // Prompt card.
    card(ctx, 100, 250, 560, 150, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 18, alpha: base * 0.9,
    });
    const pre = 'The capital of ';
    const word = 'France';
    const post = ' is';
    const px = 128;
    const py = 336;
    const ps = 36;
    if (promptA > 0) {
      text(ctx, pre, px, py, { size: ps, weight: 400, color: C.muted, alpha: promptA });
      const pw = measure(ctx, pre, ps, 400);
      const keyGlow = keyA > 0 ? 0.20 : 0;
      if (keyGlow > 0) {
        ctx.fillStyle = `rgba(249,226,175,${keyGlow})`;
        ctx.beginPath();
        ctx.roundRect(px + pw - 2, py - 34, measure(ctx, word, ps, 550) + 2, 44, 8);
        ctx.fill();
      }
      text(ctx, word, px + pw, py, { size: ps, weight: 550, color: keyA > 0 ? C.key : C.modelA, alpha: promptA });
      const ww = measure(ctx, word, ps, 550);
      text(ctx, post, px + pw + ww, py, { size: ps, weight: 400, color: C.muted, alpha: promptA });
    }

    // Answer card.
    card(ctx, 1180, 650, 430, 220, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: base * 0.7,
    });
    text(ctx, 'the answer', 1218, 708, {
      size: 38, weight: 400, color: C.muted, alpha: base * 0.7,
    });
    if (paris > 0) {
      text(ctx, 'Paris', 1218, 820, {
        size: 86, weight: 500, color: C.fg, alpha: paris, ls: -2,
      });
      underline(ctx, 1220, 836, 190, {
        color: C.rotate, width: 4, alpha: paris, progress: paris,
      });
    }

    // Layer stack.
    if (base > 0) {
      layerStack(ctx, sx, sy, sw, sh, {
        alpha: base,
        n: 12,
        keyBand: 3,
        keyAlpha: keyA,
        lateAlpha: later,
        labels: false,
      });
      text(ctx, 'early layers', sx, sy - 22, {
        size: 36, weight: 400, color: C.muted, alpha: early * 0.85,
      });
      text(ctx, 'later layers', sx, sy + sh + 40, {
        size: 36, weight: 400, color: C.muted, alpha: later * 0.85,
      });
    }

    // The key chip, attached to the early layer band.
    if (keyA > 0) {
      keyChip(ctx, 1150, 286, 390, 96, {
        label: 'key', color: C.key, alpha: keyA,
      });
      line(ctx, 1100, 332, 1150, 332, {
        color: 'rgba(249,226,175,0.55)', width: 1.6, alpha: keyA, rough: 0,
      });
      // Route to the top of the answer card, clear of its text.
      line(ctx, 1345, 386, 1345, 616, {
        color: C.rotate, width: 2, alpha: later * 0.6, dash: [8, 8], rough: 0,
      });
      arrow(ctx, 1345, 616, 1345, 648, {
        color: C.rotate, width: 2.4, alpha: pull * 0.8, progress: pull, head: 12,
      });
    }

    // A leader from France into the stack.
    if (promptA > 0 && early > 0) {
      line(ctx, 660, 336, sx - 18, 336, {
        color: C.modelA, width: 1.6, alpha: early * 0.45, dash: [6, 6], rough: 0,
      });
    }

    // A quiet label at the bottom of the stack.
    if (later > 0) {
      text(ctx, 'a lookup, not a search through every fact', 960, 952, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: later * 0.8,
      });
    }
  },
};

// ---------------------------------------------------------------- 15. a key is a list of numbers

const kn = {
  list: at('a key is just a list of numbers', 19),
  low: at('fifteen hundred', 19),
  high: at('five thousand of them', 19),
  address: at('think of it as an address', 19),
  point: at('one point in a huge space', 19),
  direction: at('one number for each direction', 19),
};

export const keyNumbers = {
  id: 'key-numbers',
  title: 'A key is an address',
  start: start(19),
  end: start(20),
  draw(ctx, t) {
    const q = kn;
    const base = p(t, 0.25, 0.6);
    const listA = p(t, q.list - 0.10, 0.7);
    const lowA = p(t, q.low - 0.10, 0.6);
    const highA = p(t, q.high - 0.10, 0.6);
    const addressA = p(t, q.address - 0.10, 0.6);
    const pointA = p(t, q.point - 0.10, 0.7);
    const dirA = p(t, q.direction - 0.10, 0.7);

    // Ghost scaffold: an empty key slot and an empty vector rail.
    card(ctx, 660, 210, 600, 108, {
      fill: 'rgba(49,50,68,0.35)', stroke: C.border, lw: 1.4, r: 16,
      dash: [7, 7], alpha: base * 0.55 * (1 - Math.min(0.95, listA)),
    });
    if (listA < 0.9) {
      card(ctx, 300, 392, 1320, 110, {
        fill: 'rgba(49,50,68,0.22)', stroke: C.border, lw: 1.2, r: 10,
        dash: [7, 7], alpha: base * 0.4 * (1 - listA),
      });
    }

    if (listA > 0) {
      keyChip(ctx, 660, 210, 600, 108, {
        label: 'a key', sub: 'one list of numbers', color: C.key, alpha: listA,
      });
    }

    // The list itself: a wide rail of cells.
    if (listA > 0) {
      const n = 24;
      const gap = 8;
      const cw = (1300 - gap * (n - 1)) / n;
      for (let i = 0; i < n; i++) {
        const a = 0.22 + Math.abs(Math.sin((i * 29 + 7) * 12.9898) % 1) * 0.78;
        const grow = clamp(listA * 26 - i);
        ctx.save();
        ctx.globalAlpha = grow * a;
        ctx.fillStyle = i % 7 === 3 ? C.key : C.surface2;
        ctx.beginPath();
        ctx.roundRect(310 + i * (cw + gap), 402, cw, 90, 5);
        ctx.fill();
        ctx.restore();
      }
    }

    // Range bracket.
    if (lowA > 0) {
      bracket(ctx, 310, 1570, 552, {
        color: C.key, width: 2, alpha: lowA * 0.8, tick: 12, progress: lowA,
      });
      text(ctx, '1,500', 310, 618, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: lowA,
      });
      text(ctx, 'numbers', 310, 662, {
        size: 36, weight: 400, color: C.muted, align: 'center', alpha: lowA * 0.9,
      });
    }
    if (highA > 0) {
      text(ctx, '5,000', 1570, 618, {
        size: 40, weight: 500, color: C.fg, align: 'center', alpha: highA,
      });
      text(ctx, 'numbers', 1570, 662, {
        size: 36, weight: 400, color: C.muted, align: 'center', alpha: highA * 0.9,
      });
    }
    if (lowA > 0 && highA > 0) {
      text(ctx, 'depending on the model', 960, 620, {
        size: 38, weight: 400, color: C.dim, align: 'center', alpha: Math.min(lowA, highA) * 0.9,
      });
    }

    // The address panel.
    if (addressA < 0.9) {
      card(ctx, 560, 690, 800, 220, {
        fill: 'rgba(24,24,37,0.26)', stroke: C.border, lw: 1.3, r: 20,
        dash: [8, 8], alpha: base * 0.45 * (1 - addressA),
      });
    }
    if (addressA > 0) {
      card(ctx, 560, 690, 800, 220, {
        fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha: addressA * 0.9,
      });
      text(ctx, 'an address', 960, 742, {
        size: 44, weight: 500, color: C.fg, align: 'center', alpha: addressA,
      });
      // A small dot field with one point.
      ctx.save();
      ctx.globalAlpha = addressA * 0.7;
      ctx.fillStyle = 'rgba(205,214,244,0.16)';
      for (let gx = 620; gx <= 1300; gx += 34) {
        for (let gy = 780; gy <= 892; gy += 28) {
          ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    if (pointA > 0) {
      // one point in the space
      ctx.save();
      ctx.globalAlpha = pointA;
      ctx.fillStyle = C.key;
      ctx.beginPath();
      ctx.arc(960, 838, 10 + 2 * Math.sin(t * 2.2), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(249,226,175,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(960, 838, 22, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      text(ctx, 'one point in a huge space', 960, 962, {
        size: 40, weight: 500, color: C.key, align: 'center', alpha: pointA,
      });
    }

    if (dirA > 0) {
      // One number for each direction: short rays with tiny cells at the tips.
      const dirs = [-2.7, -2.1, -1.45, -0.75, -0.10, 0.55];
      for (let i = 0; i < dirs.length; i++) {
        const ang = dirs[i];
        const ax = 960 + Math.cos(ang) * 54;
        const ay = 838 + Math.sin(ang) * 38;
        const bx = 960 + Math.cos(ang) * 112;
        const by = 838 + Math.sin(ang) * 78;
        line(ctx, ax, ay, bx, by, {
          color: C.muted, width: 1.8, alpha: dirA * 0.65, rough: 0,
        });
        ctx.save();
        ctx.globalAlpha = dirA;
        ctx.fillStyle = i % 2 ? C.surface2 : C.key;
        ctx.beginPath();
        ctx.roundRect(bx - 6, by - 9, 12, 18, 2);
        ctx.fill();
        ctx.restore();
      }
      text(ctx, 'one number for each direction', 960, 1004, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: dirA,
      });
    }
  },
};

// ---------------------------------------------------------------- 16. three steps

const sw = {
  alone: at('left the answer alone', 20),
  swap: at('swapped only the key', 20),
  steps: at('there are three steps', 21),
  one: at('first take the key', 21),
  two: at('second convert it', 21),
  three: at('third drop it in', 21),
  result: at('if the recipient now says', 21),
  worked: at('the key worked', 21),
};

export const threeSteps = {
  id: 'three-steps',
  title: 'Swap only the key',
  start: start(20),
  end: start(22),
  draw(ctx, t) {
    const q = sw;
    const base = p(t, 0.25, 0.6);
    const alone = p(t, q.alone - 0.50, 0.6);
    const stepsA = p(t, q.steps - 0.10, 0.6);
    const s1 = p(t, q.one - 0.10, 0.6);
    const s2 = p(t, q.two - 0.10, 0.6);
    const s3 = p(t, q.three - 0.10, 0.6);
    const res = p(t, q.result - 0.05, 0.6);
    const worked = p(t, q.worked - 0.35, 0.5);

    // A quiet ring behind the lock, so the scene has a base before the reveal.
    ctx.save();
    ctx.globalAlpha = base * 0.30 * (1 - stepsA);
    ctx.strokeStyle = C.border;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([9, 9]);
    ctx.beginPath();
    ctx.arc(950, 410, 190, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // A lock on the answer before the steps.
    const lockA = alone * (1 - p(t, q.steps, 0.35));
    icon(ctx, 'lock', 850, 330, 200, {
      color: C.surface2, alpha: base * 0.34 * (1 - alone),
    });
    if (lockA > 0) {
      icon(ctx, 'lock', 850, 330, 200, { color: C.modelA, alpha: lockA, width: 3.4 });
      text(ctx, 'the answer stays', 960, 600, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: lockA,
      });
    }

    // Three step cards.
    const cards = [
      { x: 170, n: 1, a: s1, title: 'take the key', sub: 'at France', c: C.modelB },
      { x: 690, n: 2, a: s2, title: 'convert it', sub: 'into its coordinates', c: C.rotate },
      { x: 1210, n: 3, a: s3, title: 'drop it in', sub: 'at Germany', c: C.modelA },
    ];
    for (const c of cards) {
      const y = 330;
      const w = 420;
      const h = 230;
      if (stepsA > 0.01) {
        card(ctx, c.x, y, w, h, {
          fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 20,
          dash: c.a < 0.9 ? [7, 7] : null, alpha: base * 0.7 * stepsA,
        });
      }
      if (c.a > 0) {
        card(ctx, c.x, y, w, h, {
          fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: c.a,
          accent: c.c, accentW: 4,
        });
        numberedChip(ctx, c.x + 40, y + 48, c.n, {
          color: c.c, size: 48, alpha: c.a, filled: true,
        });
        text(ctx, c.title, c.x + 86, y + 68, {
          size: 42, weight: 550, color: C.fg, alpha: c.a,
        });
        text(ctx, c.sub, c.x + 86, y + 112, {
          size: 38, weight: 400, color: C.muted, alpha: c.a * 0.9,
        });
        // Mini diagram: key, rotation, drop-in.
        if (c.n === 1) {
          keyChip(ctx, c.x + 42, y + 148, 320, 64, { label: 'France', color: C.key, alpha: c.a });
        } else if (c.n === 2) {
          rotationGlyph(ctx, c.x + 210, y + 180, 34, {
            color: C.rotate, alpha: c.a, progress: c.a, start: -1.2, end: 1.6,
          });
          text(ctx, 'R · s', c.x + 210, y + 200, {
            size: 36, weight: 500, color: C.rotate, align: 'center', alpha: c.a,
          });
        } else {
          keyChip(ctx, c.x + 42, y + 148, 320, 64, { label: 'Germany', color: C.key, alpha: c.a });
        }
      }
    }

    // Arrows between steps.
    arrow(ctx, 590, 445, 680, 445, { color: C.muted, width: 2.4, alpha: s2 * 0.7, progress: s2, head: 12 });
    arrow(ctx, 1110, 445, 1200, 445, { color: C.muted, width: 2.4, alpha: s3 * 0.7, progress: s3, head: 12 });

    // Result scaffold.
    if (stepsA > 0.01) {
      card(ctx, 600, 650, 720, 220, {
        fill: 'rgba(24,24,37,0.45)', stroke: C.border, lw: 1.4, r: 20,
        dash: res < 0.9 ? [8, 8] : null, alpha: base * 0.5 * stepsA,
      });
    }

    // Result.
    if (res > 0) {
      card(ctx, 600, 650, 720, 220, {
        fill: C.well, stroke: C.borderStrong, lw: 1.8, r: 20, alpha: res,
      });
      text(ctx, 'the recipient now says', 640, 706, {
        size: 38, weight: 400, color: C.muted, alpha: res,
      });
      text(ctx, 'Paris', 640, 810, {
        size: 86, weight: 500, color: C.fg, alpha: res, ls: -2,
      });
      if (worked > 0) {
        icon(ctx, 'check', 946, 764, 48, { color: C.rotate, alpha: worked, width: 4 });
        text(ctx, 'the key worked', 1012, 810, {
          size: 40, weight: 500, color: C.rotate, alpha: worked,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 17. the grid problem

const gp = {
  conversion: at('the conversion is the clever part', 22),
  grid: at('the grid problem from earlier', 22),
  axes: at('its own arbitrary axes', 22),
  donor: at("the donor's address for france", 22),
  turned: at("until it's turned to match", 22),
};

function coordFrame(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, angle = 0, color = C.modelA, axesA = 0, pointA = 0,
    addressA = 0, address = null, addressColor = C.muted, label = null,
    labelA = 0, mismatchA = 0,
  } = o;
  if (alpha <= 0.001) return;
  card(ctx, x, y, w, h, {
    fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha,
  });
  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();
  // dot field
  ctx.fillStyle = 'rgba(205,214,244,0.12)';
  for (let gx = x + 28; gx < x + w - 12; gx += 34) {
    for (let gy = y + 28; gy < y + h - 12; gy += 34) {
      ctx.beginPath(); ctx.arc(gx, gy, 1.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();

  const cx = x + w / 2;
  const cy = y + h / 2;

  // Axes, in their own orientation.
  if (axesA > 0) {
    const len = Math.min(w, h) * 0.34;
    const ax = Math.cos(angle) * len;
    const ay = Math.sin(angle) * len;
    const bx = Math.cos(angle + Math.PI / 2) * len;
    const by = Math.sin(angle + Math.PI / 2) * len;
    arrow(ctx, cx, cy, cx + ax, cy + ay, {
      color, width: 2.6, alpha: axesA, progress: axesA, head: 12,
    });
    arrow(ctx, cx, cy, cx + bx, cy + by, {
      color, width: 2.6, alpha: axesA * 0.8, progress: axesA, head: 12,
    });
    text(ctx, 'x', cx + ax + 12, cy + ay + 4, {
      size: 36, weight: 500, color, alpha: axesA,
    });
    text(ctx, 'y', cx + bx + 12, cy + by + 4, {
      size: 36, weight: 500, color, alpha: axesA * 0.8,
    });
  }

  // The point: the same physical place in both frames.
  const px = cx + 128;
  const py = cy - 66;
  if (pointA > 0) {
    ctx.save();
    ctx.globalAlpha = pointA;
    ctx.fillStyle = C.key;
    ctx.beginPath(); ctx.arc(px, py, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(249,226,175,0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(px, py, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    text(ctx, 'France', px + 24, py - 22, {
      size: 38, weight: 550, color: C.key, alpha: pointA,
    });
  }

  // The address readout, computed from the point's screen offset.
  if (addressA > 0 && address) {
    card(ctx, x + 36, y + h - 104, w - 72, 68, {
      fill: C.surface, stroke: C.border, lw: 1.3, r: 12, alpha: addressA,
    });
    text(ctx, address, x + w / 2, y + h - 59, {
      size: 38, weight: 500, color: addressColor, align: 'center', alpha: addressA,
    });
  }

  if (label) {
    text(ctx, label, x + w / 2, y + h + 52, {
      size: 40, weight: 400, color: C.muted, align: 'center', alpha: labelA,
    });
  }

  if (mismatchA > 0) {
    text(ctx, 'means nothing here', x + w / 2, y + 94, {
      size: 38, weight: 500, color: C.wrong, align: 'center', alpha: mismatchA,
    });
  }
}

function frameAddress(px, py, cx, cy, angle) {
  const dx = px - cx;
  const dy = py - cy;
  const u = dx * Math.cos(-angle) - dy * Math.sin(-angle);
  const v = dx * Math.sin(-angle) + dy * Math.cos(-angle);
  return `${(u / 260).toFixed(2)}, ${(-v / 260).toFixed(2)}`;
}

export const gridProblem = {
  id: 'grid-problem',
  title: 'The grid problem',
  start: start(22),
  end: 250.22,
  draw(ctx, t) {
    const q = gp;
    const base = p(t, 0.25, 0.6);
    const conv = p(t, q.conversion - 0.10, 0.6);
    const grid = p(t, q.grid - 0.10, 0.6);
    const axes = p(t, q.axes - 0.10, 0.7);
    const donor = p(t, q.donor - 0.10, 0.6);
    const turned = p(t, q.turned - 0.10, 1.1);

    const lx = 220;
    const rx = 1100;
    const my = 280;
    const mw = 600;
    const mh = 540;
    const angleB = 0.62 * (1 - turned);

    const cxA = lx + mw / 2;
    const cyA = my + mh / 2;
    const cxB = rx + mw / 2;
    const cyB = my + mh / 2;

    // Frames are ghosts until the mechanism is named.
    if (conv < 0.03) {
      card(ctx, lx, my, mw, mh, {
        fill: 'rgba(24,24,37,0.30)', stroke: C.border, lw: 1.4, r: 20,
        dash: [8, 8], alpha: base * 0.45,
      });
      card(ctx, rx, my, mw, mh, {
        fill: 'rgba(24,24,37,0.30)', stroke: C.border, lw: 1.4, r: 20,
        dash: [8, 8], alpha: base * 0.45,
      });
      ctx.save();
      ctx.globalAlpha = base * 0.90;
      ctx.fillStyle = 'rgba(205,214,244,0.35)';
      for (const bx of [lx, rx]) {
        for (let gx = bx + 34; gx < bx + mw - 16; gx += 34) {
          for (let gy = my + 34; gy < my + mh - 16; gy += 34) {
            ctx.beginPath(); ctx.arc(gx, gy, 1.4, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
      return;
    }

    coordFrame(ctx, lx, my, mw, mh, {
      alpha: conv,
      angle: 0,
      color: C.modelA,
      axesA: Math.max(0.16 * conv, 1),
      pointA: p(t, q.grid - 0.05, 0.6),
      addressA: donor,
      address: frameAddress(cxA + 128, cyA - 66, cxA, cyA, 0),
      addressColor: C.modelA,
      label: 'model A', labelA: conv,
    });
    coordFrame(ctx, rx, my, mw, mh, {
      alpha: conv,
      angle: angleB,
      color: C.modelB,
      axesA: Math.max(0.16 * conv, axes),
      pointA: p(t, q.grid - 0.05, 0.6),
      addressA: donor,
      address: frameAddress(cxB + 128, cyB - 66, cxB, cyB, angleB),
      addressColor: turned > 0.95 ? C.rotate : C.wrong,
      label: 'model B', labelA: conv,
      mismatchA: donor * (1 - turned),
    });

    if (grid > 0) {
      text(ctx, 'same point, different coordinates', 960, 210, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: grid * 0.9,
      });
    }

    // A curved "turn" between the frames.
    if (turned > 0) {
      const y = my + mh + 106;
      text(ctx, 'turned to match', 960, y, {
        size: 44, weight: 500, color: C.rotate, align: 'center', alpha: turned,
      });
      rotationGlyph(ctx, 960, y - 66, 26, {
        color: C.rotate, alpha: turned, progress: turned, start: -1.4, end: 1.6, width: 3.4,
      });
    }
  },
};

// ---------------------------------------------------------------- 18. two clouds

const tc = {
  turn: at('to find the right turn', 22),
  facts: at('a few thousand facts', 22),
  japan: at('say japan', 22),
  recorded: at("recorded the donor's key", 22),
  clouds: at('two clouds of points', 22),
  formula: at('a single formula', 22),
};

const CLOUD = [
  [0.18, 0.66], [0.26, 0.40], [0.40, 0.56], [0.34, 0.80], [0.52, 0.28],
  [0.48, 0.70], [0.64, 0.46], [0.58, 0.22], [0.74, 0.66], [0.82, 0.40],
  [0.86, 0.74], [0.20, 0.84],
];
const CLOUD_WORDS = ['France', 'Japan', 'Brazil'];
const CLOUD_OFFSETS = [[12, -46, 'left'], [16, -14, 'left'], [26, 34, 'left']];

function cloudPoints(x, y, w, h, rotation = 0, scale = 1) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return CLOUD.map(([u, v]) => {
    const dx = (u - 0.5) * w * 0.92 * scale;
    const dy = (v - 0.5) * h * 0.92 * scale;
    return [
      cx + dx * Math.cos(rotation) - dy * Math.sin(rotation),
      cy + dx * Math.sin(rotation) + dy * Math.cos(rotation),
    ];
  });
}

function cloudPanel(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, color = C.modelA, dotsA = 0, labelsA = 0, rotation = 0,
    scale = 1, title = null, titleA = 0, ghostA = 0,
  } = o;
  if (alpha <= 0.001) return;
  card(ctx, x, y, w, h, {
    fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha,
  });
  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();
  ctx.fillStyle = 'rgba(205,214,244,0.10)';
  for (let gx = x + 26; gx < x + w - 12; gx += 32) {
    for (let gy = y + 26; gy < y + h - 12; gy += 32) {
      ctx.beginPath(); ctx.arc(gx, gy, 1.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  const pts = cloudPoints(x, y, w, h, rotation, scale);
  if (dotsA > 0) {
    for (let i = 0; i < pts.length; i++) {
      const a = clamp(dotsA * (pts.length + 2) - i);
      ctx.fillStyle = i < 3 ? color : C.muted;
      ctx.globalAlpha = alpha * a;
      ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], i < 3 ? 7 : 5, 0, Math.PI * 2); ctx.fill();
      if (i === 1 && labelsA > 0) {
        text(ctx, 'Japan', pts[i][0] + 16, pts[i][1] - 16, {
          size: 38, weight: 500, color: C.muted, align: 'left',
          alpha: alpha * labelsA,
        });
      }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  if (title) {
    text(ctx, title, x + w / 2, y + h + 52, {
      size: 40, weight: 500, color, align: 'center', alpha: titleA,
    });
  }
}

export const twoClouds = {
  id: 'two-clouds',
  title: 'Two clouds of points',
  start: 250.22,
  end: 264.60,
  draw(ctx, t) {
    const q = tc;
    const base = p(t, 0.25, 0.6);
    const turn = p(t, q.turn - 0.10, 0.6);
    const facts = p(t, q.facts - 0.10, 0.6);
    const japan = p(t, q.japan - 0.10, 0.6);
    const recorded = p(t, q.recorded - 0.10, 0.6);
    const clouds = p(t, q.clouds - 0.10, 0.7);
    const pillsA = p(t, q.turn + 0.20, 0.7);

    const lx = 220;
    const rx = 1100;
    const my = 400;
    const mw = 600;
    const mh = 460;

    // Facts rail.
    if (turn > 0) {
      text(ctx, 'a few thousand facts both models know', 960, 206, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: Math.max(facts, pillsA) * 0.9,
      });
      const words = ['France', 'Japan', 'Brazil', 'Norway', 'Egypt'];
      const chipW = 160;
      const gap = 24;
      const total = words.length * chipW + (words.length - 1) * gap;
      let xx = 960 - total / 2;
      for (let i = 0; i < words.length; i++) {
        const a = clamp(pillsA * 8 - i);
        if (a <= 0) continue;
        const on = i === 1 && japan > 0;
        pill(ctx, xx + chipW / 2, 282, words[i], {
          size: 36, weight: 500,
          color: on ? C.key : C.muted,
          bg: on ? C.surface : C.mantle,
          stroke: on ? 'rgba(249,226,175,0.55)' : C.border,
          padX: 18, padY: 11, align: 'center', alpha: a,
        });
        xx += chipW + gap;
      }
    }

    // The same word produces two different keys.
    if (japan > 0) {
      keyChip(ctx, 340, 312, 380, 72, { label: 'donor key', color: C.modelB, alpha: japan });
      keyChip(ctx, 1200, 312, 380, 72, { label: 'recipient key', color: C.modelA, alpha: japan });
    }

    // Two panels, same cloud shape, different coordinate frame.
    if (clouds > 0 || recorded > 0) {
      cloudPanel(ctx, lx, my, mw, mh, {
        alpha: base, color: C.modelB, dotsA: recorded,
        labelsA: p(t, q.clouds - 0.05, 0.6), rotation: 0.34,
        title: 'donor cloud', titleA: clouds,
      });
      cloudPanel(ctx, rx, my, mw, mh, {
        alpha: base, color: C.modelA, dotsA: recorded,
        labelsA: p(t, q.clouds - 0.05, 0.6), rotation: 0,
        title: 'recipient cloud', titleA: clouds,
      });
    } else {
      card(ctx, lx, my, mw, mh, {
        fill: 'rgba(24,24,37,0.30)', stroke: C.border, lw: 1.4, r: 20,
        dash: [8, 8], alpha: base * 0.45,
      });
      card(ctx, rx, my, mw, mh, {
        fill: 'rgba(24,24,37,0.30)', stroke: C.border, lw: 1.4, r: 20,
        dash: [8, 8], alpha: base * 0.45,
      });
      ctx.save();
      ctx.globalAlpha = base * 0.90;
      ctx.fillStyle = 'rgba(205,214,244,0.35)';
      for (const bx of [lx, rx]) {
        for (let gx = bx + 34; gx < bx + mw - 16; gx += 34) {
          for (let gy = my + 34; gy < my + mh - 16; gy += 34) {
            ctx.beginPath(); ctx.arc(gx, gy, 1.4, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    if (recorded > 0) {
      text(ctx, 'same facts, recorded in each model', 960, 980, {
        size: 38, weight: 400, color: C.muted, align: 'center',
        alpha: recorded * (1 - clouds * 0.35) * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 19. procrustes

const pr = {
  formula: at('a single formula', 22),
  rotation: at('the one rotation that lines', 22),
  scale: at('plus one number to resize', 22),
  name: at('called a procrustes rotation', 22),
  noTrain: at("there's no training involved", 22),
  oneStep: at('in one step', 22),
  thenOn: at('from then on', 23),
  newKey: at('any new key from the donor', 23),
  handed: at('handed to the recipient', 23),
};

function cloudOverlay(ctx, x, y, w, h, align, scale) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rot = 0.34 * (1 - align);
  const sc = 0.94 + 0.06 * scale;
  const from = cloudPoints(x, y, w, h, rot, sc);
  const to = cloudPoints(x, y, w, h, 0, 1);
  const cur = CLOUD.map((_, i) => [
    lerp(from[i][0], to[i][0], align),
    lerp(from[i][1], to[i][1], align),
  ]);
  // correspondence lines
  ctx.save();
  ctx.globalAlpha = 0.28 * align;
  ctx.strokeStyle = C.rotate;
  ctx.lineWidth = 1.4;
  ctx.setLineDash([6, 7]);
  for (let i = 0; i < cur.length; i++) {
    ctx.beginPath();
    ctx.moveTo(from[i][0], from[i][1]);
    ctx.lineTo(cur[i][0], cur[i][1]);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
  // recipient points: hollow rings, so the donor can visibly land inside.
  for (let i = 0; i < to.length; i++) {
    ctx.strokeStyle = i < 5 ? C.modelA : 'rgba(166,173,200,0.55)';
    ctx.lineWidth = 2.6;
    ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.arc(to[i][0], to[i][1], i < 5 ? 11 : 7, 0, Math.PI * 2); ctx.stroke();
  }
  // donor points, moving onto the recipient.
  for (let i = 0; i < cur.length; i++) {
    ctx.fillStyle = i < 5 ? C.modelB : C.muted;
    ctx.globalAlpha = 0.95;
    ctx.beginPath(); ctx.arc(cur[i][0], cur[i][1], i < 5 ? 6 : 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  return { cx, cy, cur, to };
}

export const procrustes = {
  id: 'procrustes',
  title: 'One rotation, one scale',
  start: 264.60,
  end: start(24),
  hardCut: true,
  draw(ctx, t) {
    const q = pr;
    const base = p(t, 0.25, 0.6);
    const formula = p(t, q.formula - 0.10, 0.6);
    const align = p(t, q.rotation - 0.10, 1.5);
    const scale = p(t, q.scale - 0.10, 0.9);
    const nameA = p(t, q.name - 0.10, 0.6);
    const noTrain = p(t, q.noTrain - 0.10, 0.6);
    const oneStep = p(t, q.oneStep - 0.10, 0.6);
    const thenOn = p(t, q.thenOn - 0.10, 0.6);
    const newKey = p(t, q.newKey - 0.10, 0.6);
    const handed = p(t, q.handed - 0.10, 0.6);

    const px = 560;
    const py = 160;
    const pw = 820;
    const ph = 540;

    card(ctx, px, py, pw, ph, {
      fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha: base,
    });
    ctx.save();
    rr(ctx, px, py, pw, ph, 20);
    ctx.clip();
    ctx.fillStyle = 'rgba(205,214,244,0.10)';
    for (let gx = px + 24; gx < px + pw - 10; gx += 32) {
      for (let gy = py + 24; gy < py + ph - 10; gy += 32) {
        ctx.beginPath(); ctx.arc(gx, gy, 1.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    {
      cloudOverlay(ctx, px, py, pw, ph, align, scale);
      // Small direct legend inside the panel.
      ctx.save();
      ctx.fillStyle = C.modelB;
      ctx.beginPath(); ctx.arc(px + 38, py + 40, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = C.modelA; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(px + 236, py + 40, 9, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      text(ctx, 'donor', px + 52, py + 48, { size: 36, weight: 400, color: C.muted });
      text(ctx, 'recipient', px + 254, py + 48, { size: 36, weight: 400, color: C.muted });
    }

    // Left column: the method, reduced to symbols.
    if (formula > 0) {
      text(ctx, 'W = s · R', 210, 310, {
        size: 68, weight: 500, color: C.key, alpha: formula, ls: -1,
      });
      text(ctx, 'R', 210, 382, {
        size: 44, weight: 500, color: C.rotate, alpha: formula,
      });
      text(ctx, 'one rotation', 270, 382, {
        size: 40, weight: 400, color: C.muted, alpha: formula * 0.9,
      });
      text(ctx, 's', 210, 440, {
        size: 44, weight: 500, color: C.key, alpha: formula,
      });
      text(ctx, 'one scale', 270, 440, {
        size: 40, weight: 400, color: C.muted, alpha: formula * 0.9,
      });
    }

    if (nameA > 0) {
      text(ctx, 'Procrustes rotation', 960, 748, {
        size: 48, weight: 500, color: C.fg, align: 'center', alpha: nameA, ls: -1,
      });
    }

    // Two quiet consequence chips.
    if (noTrain > 0) {
      pill(ctx, 420, 810, 'no training', {
        size: 38, weight: 500, color: C.rotate, bg: C.surface,
        stroke: C.border, padX: 22, padY: 11, align: 'center', alpha: noTrain,
      });
    }
    if (oneStep > 0) {
      pill(ctx, 730, 810, 'one step', {
        size: 38, weight: 500, color: C.muted, bg: C.surface,
        stroke: C.border, padX: 22, padY: 11, align: 'center', alpha: oneStep,
      });
    }

    // From then on: a new key passes through the same turn.
    if (thenOn > 0) {
      text(ctx, 'from then on', 960, 888, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: thenOn * 0.9,
      });
      keyChip(ctx, 440, 920, 300, 76, {
        label: 'new key', color: C.modelB, alpha: newKey,
      });
      arrow(ctx, 750, 958, 860, 958, {
        color: C.muted, width: 2.6, alpha: newKey * 0.8, progress: newKey, head: 12,
      });
      rotationGlyph(ctx, 960, 958, 30, {
        color: C.rotate, alpha: newKey, progress: newKey, start: -1.3, end: 1.5, width: 3.4,
      });
      arrow(ctx, 1060, 958, 1170, 958, {
        color: C.muted, width: 2.6, alpha: handed * 0.8, progress: handed, head: 12,
      });
      keyChip(ctx, 1180, 920, 300, 76, {
        label: 'recipient', color: C.modelA, alpha: handed,
      });
    }
  },
};

// ---------------------------------------------------------------- 20. pairs

const pa = {
  pairs: at('they ran twenty pairs', 24),
  facts: at('eight thousand eight hundred', 24),
  shared: at('both models in a pair', 24),
  rotated: at('rotated key', 24),
  forty: at('forty one percent', 24),
  random: at('random rotations', 24),
  two: at('two percent', 24),
};

export const pairs = {
  id: 'pairs',
  title: '20 pairs, 8,800 facts',
  start: start(24),
  end: start(25),
  draw(ctx, t) {
    const q = pa;
    const base = p(t, 0.25, 0.6);
    const pairsA = p(t, q.pairs - 0.10, 0.7);
    const factsA = p(t, q.facts - 0.10, 0.6);
    const sharedA = p(t, q.shared - 0.10, 0.6);
    const rotA = p(t, q.rotated - 0.10, 0.6);
    const fortyA = p(t, q.forty - 0.10, 0.6);
    const randA = p(t, q.random - 0.10, 0.6);
    const twoA = p(t, q.two - 0.55, 0.6);

    // 20 model pairs: two rows of ten small paired chips.
    const cols = 10;
    const gap = 18;
    const cw = 74;
    const totalW = cols * cw + (cols - 1) * gap;
    const x0 = (W - totalW) / 2;
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 10; i++) {
        const idx = row * 10 + i;
        const a = clamp(pairsA * 22 - idx);
        if (a <= 0) continue;
        const x = x0 + i * (cw + gap);
        const y = 188 + row * 86;
        card(ctx, x, y, cw, 66, {
          fill: C.surface, stroke: C.border, lw: 1.2, r: 12, alpha: a * 0.9,
        });
        ctx.fillStyle = C.modelA;
        ctx.globalAlpha = a;
        ctx.beginPath(); ctx.arc(x + 24, y + 33, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C.modelB;
        ctx.beginPath(); ctx.arc(x + 50, y + 33, 7, 0, Math.PI * 2); ctx.fill();
        line(ctx, x + 24, y + 33, x + 50, y + 33, {
          color: C.faint, width: 1.4, alpha: a * 0.7, rough: 0,
        });
        ctx.globalAlpha = 1;
      }
    }
    if (pairsA > 0) {
      text(ctx, '20 model pairs', 960, 378, {
        size: 46, weight: 500, color: C.fg, align: 'center', alpha: pairsA,
      });
    }

    if (factsA > 0) {
      text(ctx, '8,800 facts', 480, 524, {
        size: 82, weight: 550, color: C.fg, alpha: factsA, ls: -3,
      });
      text(ctx, 'only the ones both models know', 480, 584, {
        size: 38, weight: 400, color: C.muted, alpha: sharedA * 0.9,
      });
    }

    // Two direct bars.
    const bx = 560;
    const bw = 760;
    const by = 682;
    if (rotA > 0) {
      hbar(ctx, bx, by, bw, 72, 0.41, {
        color: C.key, alpha: rotA, r: 8, label: 'rotated key', labelSize: 44,
        value: '', valueSize: 56,
      });
      if (fortyA > 0) {
        text(ctx, '41%', bx + bw * 0.41 + 22, by + 50, {
          size: 60, weight: 550, color: C.key, alpha: fortyA, ls: -2,
        });
      }
    }
    if (randA > 0) {
      hbar(ctx, bx, by + 120, bw, 72, 0.02, {
        color: C.wrong, alpha: randA, r: 8, label: 'random', labelSize: 44,
        value: '', valueSize: 56,
      });
      if (twoA > 0) {
        text(ctx, '2%', bx + bw * 0.02 + 22, by + 170, {
          size: 56, weight: 550, color: C.wrong, alpha: twoA, ls: -2,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 21. ceiling

const ce = {
  low: at('forty one percent sounds low', 25),
  fair: at('fair comparison', 25),
  own: at("model's own key", 25),
  fifty: at('fifty five percent', 25),
  germany: at('germany is still sitting', 25),
  ceiling: at('fifty five is the ceiling', 25),
  three: at('three quarters of it', 25),
};

export const ceiling = {
  id: 'ceiling',
  title: 'The ceiling',
  start: start(25),
  end: start(26),
  draw(ctx, t) {
    const q = ce;
    const base = p(t, 0.25, 0.6);
    const own = p(t, q.own - 0.10, 0.6);
    const low = p(t, q.low - 0.10, 0.6);
    const fair = p(t, q.fair - 0.10, 0.6);
    const fifty = p(t, q.fifty - 0.10, 0.7);
    const germany = p(t, q.germany - 0.10, 0.6);
    const ceil = p(t, q.ceiling - 0.10, 0.6);
    const three = p(t, q.three - 0.70, 0.6);

    const bx = 560;
    const bw = 820;
    const y1 = 356;
    const y2 = 540;
    const h = 76;

    // Ghost tracks.
    for (const y of [y1, y2]) {
      card(ctx, bx, y, bw, h, { fill: 'rgba(205,214,244,0.05)', r: 8, alpha: base * 0.8, stroke: null });
    }

    // Own-key ceiling.
    if (own > 0) {
      text(ctx, "model's own key", bx - 28, y1 + 50, {
        size: 42, weight: 500, color: C.fg, align: 'right', alpha: own,
      });
      if (fifty > 0) {
        hbar(ctx, bx, y1, bw, h, 0.55, {
          color: C.modelA, alpha: fifty, r: 8, baseline: false,
        });
        text(ctx, '55%', bx + bw * 0.55 + 22, y1 + 52, {
          size: 58, weight: 550, color: C.modelA, alpha: fifty, ls: -2,
        });
      }
    }

    // Plato's Key.
    if (low > 0) {
      text(ctx, "Plato's Key", bx - 28, y2 + 50, {
        size: 42, weight: 500, color: C.fg, align: 'right', alpha: low,
      });
      hbar(ctx, bx, y2, bw, h, 0.41, {
        color: C.key, alpha: low, r: 8, baseline: false,
      });
      text(ctx, '41%', bx + bw * 0.41 + 22, y2 + 52, {
        size: 58, weight: 550, color: C.key, alpha: low, ls: -2,
      });
    }

    if (fair > 0) {
      text(ctx, 'same model, no translation', 960, 286, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: fair * 0.9,
      });
    }

    if (ceil > 0) {
      const cx = bx + bw * 0.55;
      line(ctx, cx, y1 - 40, cx, y2 + h + 30, {
        color: C.muted, width: 1.8, alpha: ceil * 0.8, dash: [8, 8], rough: 0,
      });
      text(ctx, 'ceiling', cx - 16, y1 + 108, {
        size: 42, weight: 500, color: C.muted, align: 'right', alpha: ceil,
      });
    }

    if (germany > 0) {
      text(ctx, '“Germany” is still in the prompt', bx + bw * 0.55 + 30, y1 + 108, {
        size: 36, weight: 400, color: C.dim, alpha: germany * 0.9,
      });
    }

    if (three > 0) {
      bracket(ctx, bx + bw * 0.41, bx + bw * 0.55, y2 + 116, {
        color: C.rotate, width: 2.4, alpha: three, tick: 14, progress: three,
      });
      text(ctx, '≈ three quarters', bx + bw * 0.48, y2 + 178, {
        size: 46, weight: 500, color: C.rotate, align: 'center', alpha: three,
      });
    }
  },
};
