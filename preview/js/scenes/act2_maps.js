import {
  C, F, W, H, clamp, lerp, p, pin, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, dotGrid, vectorStrip, bracket, leader,
} from '../kit.js';
import {
  mapPanel, WORD_POINTS, spanishPoints, modelCard, keyChip, rotationGlyph,
  statement, cave as caveArt,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 6. word2vec

const wv = {
  year: at('trick from two thousand and thirteen', 8),
  release: at('in two thousand and thirteen', 9),
  turns: at('turns every word', 9),
  numbers: at('list of numbers', 9),
  point: at('point on a map', 9),
  dog: at('dog', 9),
  close: at('sits close to cat', 9),
};

function ghostMap(ctx, x, y, w, h, alpha = 0.5) {
  card(ctx, x, y, w, h, {
    fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha: alpha * 0.65,
  });
  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();
  ctx.fillStyle = 'rgba(205,214,244,0.10)';
  for (let gx = x + 30; gx < x + w - 10; gx += 52) {
    for (let gy = y + 30; gy < y + h - 10; gy += 52) {
      ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

export const word2vec = {
  id: 'word2vec',
  title: 'Words as points',
  start: start(8),
  end: 78.28,
  draw(ctx, t) {
    const q = wv;
    const base = p(t, 0.25, 0.6);
    const yearA = p(t, q.year - 0.05, 0.6);
    const releaseA = p(t, q.release - 0.05, 0.6);
    const vecA = p(t, q.turns - 0.10, 0.6);
    const dotsA = p(t, q.release + 0.35, 0.9);
    const labelsA = p(t, q.point - 0.10, 0.55);
    const mapA = dotsA;
    const dogA = p(t, q.dog - 0.05, 0.4);
    const closeA = p(t, q.close - 0.04, 0.5);

    const mx = 760;
    const my = 216;
    const mw = 960;
    const mh = 660;

    // Base: empty map geometry, so the frame is never blank.
    if (mapA < 0.06) ghostMap(ctx, mx, my, mw, mh, base);
    else {
      mapPanel(ctx, mx, my, mw, mh, {
        alpha: mapA,
        points: WORD_POINTS,
        pointList: ['dog', 'cat', 'car', 'apple', 'house', 'tree'],
        labels: true,
        labelAlpha: labelsA,
        labelOffsets: { dog: [16, -14], cat: [16, 44] },
        labelSize: 40,
        dotR: 7,
        highlight: dogA > 0 ? (closeA > 0.2 ? ['dog', 'cat'] : ['dog']) : [],
        highlightColor: C.key,
      });
    }

    // Left: the year and the name, then the vector card.
    if (yearA > 0) {
      text(ctx, '2013', 220, 350, {
        size: 132, weight: 500, color: C.fg, alpha: yearA, ls: -5,
      });
    }
    if (releaseA > 0) {
      text(ctx, 'word2vec', 224, 420, {
        size: 56, weight: 500, color: C.modelA, alpha: releaseA, ls: -1,
      });
      text(ctx, 'a map of words', 224, 470, {
        size: 38, weight: 400, color: C.muted, alpha: releaseA * 0.9,
      });
    }

    if (vecA > 0) {
      const vx = 214;
      const vy = 556;
      const vw = 470;
      const vh = 250;
      card(ctx, vx, vy, vw, vh, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 18, alpha: vecA,
      });
      text(ctx, 'dog', vx + 28, vy + 62, {
        size: 56, weight: 550, color: C.key, alpha: vecA,
      });
      const n = 8;
      const cw = 32;
      const gap = 7;
      for (let i = 0; i < n; i++) {
        const a = 0.25 + Math.abs(Math.sin((i * 23 + 5) * 12.9898) % 1) * 0.75;
        ctx.fillStyle = C.key;
        ctx.globalAlpha = vecA * a;
        ctx.beginPath();
        ctx.roundRect(vx + 160 + i * (cw + gap), vy + 32, cw, 52, 5);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      text(ctx, 'a list of numbers', vx + 28, vy + 142, {
        size: 40, weight: 400, color: C.muted, alpha: vecA,
      });
      // leader from the vector to the dog point
      if (mapA > 0.6) {
        const pos = mapPanelPositions(mx, my, mw, mh, WORD_POINTS, ['dog']);
        const d = pos.dog;
        if (d) {
          ctx.save();
          ctx.globalAlpha = 0.55 * p(t, q.point, 0.5);
          ctx.strokeStyle = C.faint;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(vx + vw, vy + 62);
          ctx.lineTo(d[0] - 20, d[1] - 10);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }
      }
    }

    const intro = p(t, q.year - 0.05, 0.6) * (1 - p(t, q.point, 0.4));
    if (intro > 0) {
      text(ctx, 'go back a decade', 220, 250, {
        size: 40, weight: 400, color: C.muted, alpha: intro * 0.8,
      });
    }
  },
};

// Small mirror of mapPanel's coordinate maths for leaders.
function mapPanelPositions(x, y, w, h, points, names) {
  const padX = Math.max(52, w * 0.10);
  const padY = Math.max(52, h * 0.11);
  const out = {};
  for (const name of names) {
    if (!points[name]) continue;
    out[name] = [
      x + padX + points[name][0] * (w - padX * 2),
      y + padY + points[name][1] * (h - padY * 2),
    ];
  }
  return out;
}

// ---------------------------------------------------------------- 7. two maps

const tm = {
  english: at('one map from english', 10),
  spanish: at('another from spanish', 10),
  numbers: at('numbers would be completely different', 10),
  shape: at('shape might be the same', 10),
};

function numberStrip(ctx, x, y, n, color, alpha, seed = 3) {
  for (let i = 0; i < n; i++) {
    const a = 0.25 + Math.abs(Math.sin((seed + i * 17) * 12.9898) % 1) * 0.75;
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha * a;
    ctx.beginPath();
    ctx.roundRect(x + i * 40, y, 32, 32, 5);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export const twomaps = {
  id: 'two-maps',
  title: 'One shape, two maps',
  start: 78.28,
  end: start(11),
  draw(ctx, t) {
    const q = tm;
    const base = p(t, 0.25, 0.6);
    const eng = p(t, q.english - 0.10, 0.7);
    const spa = p(t, q.spanish - 0.10, 0.7);
    const nums = p(t, q.numbers - 0.10, 0.6);
    const shape = p(t, q.shape - 0.10, 0.7);

    const lx = 200;
    const rx = 1100;
    const my = 250;
    const mw = 620;
    const mh = 520;

    if (eng < 0.06) ghostMap(ctx, lx, my, mw, mh, base);
    else {
      mapPanel(ctx, lx, my, mw, mh, {
        alpha: eng, points: WORD_POINTS,
        pointList: ['dog', 'cat', 'car', 'apple'],
        labelOffsets: { dog: [16, -14], cat: [16, 44] },
        title: 'English', labelSize: 40, dotR: 7,
        shape: shape > 0.02 ? ['dog', 'cat', 'car', 'dog'] : null,
        shapeColor: C.rotate, shapeAlpha: 0.55, shapeProgress: shape,
      });
    }
    if (spa < 0.06) ghostMap(ctx, rx, my, mw, mh, base);
    else {
      mapPanel(ctx, rx, my, mw, mh, {
        alpha: spa, points: spanishPoints(),
        pointList: ['perro', 'gato', 'coche', 'manzana'],
        labelOffsets: { perro: [16, -14], gato: [16, 44] },
        title: 'Spanish', labelSize: 40, dotR: 7,
        shape: shape > 0.02 ? ['perro', 'gato', 'coche', 'perro'] : null,
        shapeColor: C.rotate, shapeAlpha: 0.55, shapeProgress: shape,
      });
    }

    if (nums > 0) {
      numberStrip(ctx, lx + 100, 828, 10, C.modelA, nums, 3);
      numberStrip(ctx, rx + 100, 828, 10, C.modelB, nums, 9);
      text(ctx, '≠', 960, 862, {
        size: 70, weight: 500, color: C.wrong, align: 'center', alpha: nums,
      });
      text(ctx, 'different numbers', 960, 902, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: nums * 0.9,
      });
    }

    if (shape > 0) {
      const midY = 600;
      ctx.save();
      ctx.globalAlpha = 0.65 * shape;
      ctx.strokeStyle = C.rotate;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(lx + mw, midY);
      ctx.lineTo(rx, midY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      text(ctx, 'same shape', 960, 566, {
        size: 46, weight: 500, color: C.rotate, align: 'center', alpha: shape,
      });
    }

    const intro = p(t, 0.4, 0.6) * (1 - p(t, q.english, 0.4));
    if (intro > 0) {
      text(ctx, 'Mikolov, Le & Sutskever', 960, 900, {
        size: 38, weight: 400, color: C.dim, align: 'center', alpha: intro * 0.85,
      });
    }
  },
};

// ---------------------------------------------------------------- 8. dictionary

const dc = {
  dict: at('small dictionary', 11),
  transform: at('one simple transformation', 11),
  tested: at('they tested it', 11),
  top: at('top five guesses', 11),
  ninety: at('almost ninety percent', 11),
  pure: at('later work found', 11),
  better: at('often did even better', 11),
};

export const dictionary = {
  id: 'dictionary',
  title: 'One transformation',
  start: start(11),
  end: start(12),
  draw(ctx, t) {
    const q = dc;
    const base = p(t, 0.25, 0.6);
    const dictA = p(t, q.dict - 0.10, 0.6);
    const transA = p(t, q.transform - 0.10, 0.7);
    const testA = p(t, q.tested - 0.10, 0.6);
    const topA = p(t, q.tested + 0.05, 0.8);
    const ninetyA = p(t, q.ninety - 0.10, 0.6);
    const pureA = p(t, q.pure - 0.10, 0.6);

    const lx = 150;
    const rx = 1350;
    const my = 190;
    const mw = 430;
    const mh = 360;

    if (dictA < 0.06) ghostMap(ctx, lx, my, mw, mh, base);
    else {
      mapPanel(ctx, lx, my, mw, mh, {
        alpha: dictA, points: WORD_POINTS,
        pointList: ['dog', 'cat', 'car'],
        labelOffsets: { dog: [14, -12], cat: [14, 38], car: [-16, -12] },
        title: 'English', labelSize: 38, dotR: 6,
      });
    }
    if (dictA < 0.06) ghostMap(ctx, rx, my, mw, mh, base);
    else {
      mapPanel(ctx, rx, my, mw, mh, {
        alpha: dictA, points: spanishPoints(),
        pointList: ['perro', 'gato', 'coche'],
        labelOffsets: { perro: [14, -12], gato: [14, 38], coche: [-16, -12] },
        title: 'Spanish', labelSize: 38, dotR: 6,
      });
    }

    // The arrow between the two maps.
    arrow(ctx, lx + mw + 26, my + mh / 2, rx - 26, my + mh / 2, {
      color: C.rotate, width: 3.2, alpha: transA, progress: transA, head: 16,
    });
    if (transA > 0) {
      text(ctx, 'one transformation', 960, my + mh / 2 - 34, {
        size: 48, weight: 500, color: C.rotate, align: 'center', alpha: transA,
      });
    }

    // The small dictionary sits under the arrow.
    if (dictA > 0) {
      icon(ctx, 'book', 808, 402, 40, { color: C.muted, alpha: dictA, width: 3.2 });
      text(ctx, 'small dictionary', 862, 434, {
        size: 40, weight: 400, color: C.muted, alpha: dictA,
      });
    }

    // Result card, scaffolded before its content arrives.
    card(ctx, 600, 610, 720, 330, {
      fill: 'rgba(24,24,37,0.30)', stroke: C.border, lw: 1.4, r: 20,
      dash: testA < 0.9 ? [8, 8] : null, alpha: base * 0.7,
    });
    if (testA > 0) {
      const cx = 600;
      const cy = 610;
      const cw = 720;
      const ch = 330;
      card(ctx, cx, cy, cw, ch, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: testA,
      });
      text(ctx, 'top 5', cx + 32, cy + 54, {
        size: 40, weight: 500, color: C.muted, alpha: testA,
      });
      const words = ['perro', 'gato', 'casa', 'coche', 'rey'];
      for (let i = 0; i < 5; i++) {
        const yy = cy + 106 + i * 42;
        if (topA < 0.01) {
          line(ctx, cx + 88, yy - 12, cx + 320, yy - 12, {
            color: C.surface2, width: 10, alpha: testA * 0.35, rough: 0,
          });
          continue;
        }
        const show = clamp(topA * 6 - i);
        if (show <= 0) continue;
        text(ctx, String(i + 1), cx + 36, yy, {
          size: 36, weight: 400, color: i === 0 ? C.rotate : C.dim, alpha: show,
        });
        text(ctx, words[i], cx + 88, yy, {
          size: 42, weight: i === 0 ? 600 : 400,
          color: i === 0 ? C.rotate : C.fg, alpha: show,
        });
        if (i === 0) {
          icon(ctx, 'check', cx + 250, yy - 30, 32, { color: C.rotate, alpha: show, width: 3.6 });
        }
      }
      if (ninetyA > 0) {
        text(ctx, '≈ 90%', cx + cw - 36, cy + 160, {
          size: 76, weight: 550, color: C.fg, align: 'right', alpha: ninetyA, ls: -2,
        });
        text(ctx, 'in the top five', cx + cw - 36, cy + 202, {
          size: 38, weight: 400, color: C.muted, align: 'right', alpha: ninetyA * 0.9,
        });
      }
    }

    if (pureA > 0) {
      text(ctx, 'pure rotation', 960, 526, {
        size: 46, weight: 500, color: C.rotate, align: 'center', alpha: pureA,
      });
      text(ctx, 'no stretching', 960, 566, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: pureA * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 9. today

const td = {
  bigger: at('far bigger', 12),
  companies: at('different companies', 12),
  data: at('different data', 12),
  untested: at('old trick would still work', 12),
};

export const today = {
  id: 'today',
  title: 'Today',
  start: start(12),
  end: start(13),
  draw(ctx, t) {
    const q = td;
    const base = p(t, 0.25, 0.6);
    const bigger = p(t, q.bigger - 0.10, 0.7);
    const companies = p(t, q.companies - 0.10, 0.6);
    const data = p(t, q.data - 0.10, 0.6);
    const unknown = p(t, q.untested - 0.10, 0.7);

    // Timeline rail.
    const railY = 340;
    line(ctx, 220, railY, 1700, railY, { color: C.border, width: 2, alpha: base, rough: 0 });
    arrow(ctx, 1640, railY, 1730, railY, { color: C.border, width: 2, alpha: base, progress: base, head: 12 });
    ctx.fillStyle = C.modelA;
    ctx.globalAlpha = base;
    ctx.beginPath(); ctx.arc(330, railY, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1600, railY, 7, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    text(ctx, '2013', 330, 294, { size: 62, weight: 500, color: C.muted, align: 'center', alpha: base });
    text(ctx, '2024', 1600, 294, { size: 62, weight: 500, color: C.fg, align: 'center', alpha: base });

    // 2013: the small map trick.
    card(ctx, 190, 444, 280, 180, {
      fill: C.surface, stroke: C.border, lw: 1.5, r: 18, alpha: base * 0.9,
    });
    text(ctx, 'word2vec', 218, 508, {
      size: 44, weight: 500, color: C.modelA, alpha: base,
    });
    numberStrip(ctx, 218, 548, 6, C.modelA, base * 0.8, 5);

    // 2024: three big models, different shapes and data.
    const cards = [
      { x: 1000, y: 420, w: 280, h: 250, c: C.modelA, label: 'A' },
      { x: 1250, y: 452, w: 310, h: 280, c: C.modelB, label: 'B' },
      { x: 1512, y: 410, w: 330, h: 310, c: C.rotate, label: 'C' },
    ];
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const grow = 1 + 0.05 * bigger;
      const w = c.w * grow;
      const h = c.h * grow;
      const x = c.x - (w - c.w) / 2;
      const y = c.y - (h - c.h) / 2;
      // Ghost frames keep the 2024 side alive before the fill.
      card(ctx, x, y, w, h, {
        fill: 'rgba(49,50,68,0.30)', stroke: C.border, lw: 1.4, r: 20,
        alpha: base * 0.55, dash: bigger < 0.9 ? [7, 7] : null,
      });
      if (bigger > 0) {
        card(ctx, x, y, w, h, {
          fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: bigger,
          accent: c.c, accentW: 5,
        });
        icon(ctx, 'chip', x + 24, y + 26, 38, { color: c.c, alpha: bigger, width: 3.2 });
        if (data > 0) {
          for (let k = 0; k < 5; k++) {
            const a = 0.30 + Math.abs(Math.sin((i * 7 + k * 13) * 12.9898) % 1) * 0.70;
            ctx.fillStyle = c.c;
            ctx.globalAlpha = data * a * (0.5 + 0.5 * companies);
            ctx.beginPath();
            ctx.roundRect(x + 24 + k * 34, y + h - 50, 26, 20, 4);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
    }

    if (bigger > 0) {
      text(ctx, 'bigger · different teams · different data · different designs', 960, 886, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: bigger * 0.9,
      });
    }

    if (unknown > 0) {
      text(ctx, '?', 642, 540, {
        size: 168, weight: 500, color: C.key, alpha: unknown, ls: -4,
      });
      text(ctx, 'does the old trick still work?', 960, 986, {
        size: 48, weight: 500, color: C.key, align: 'center', alpha: unknown,
      });
    }
  },
};

// ---------------------------------------------------------------- 10a. drift

const dr = {
  mit: at('mit researchers', 13),
  drift: at('they all drift', 13),
  picture: at('same picture of the world', 13),
  named: at('they named it', 13),
  prh: at('platonic representation hypothesis', 13),
};

export const drift = {
  id: 'drift',
  title: 'A shared picture',
  start: start(13),
  end: 126.62,
  draw(ctx, t) {
    const q = dr;
    const base = p(t, 0.25, 0.6);
    const drift = p(t, q.drift - 0.10, 1.4);
    const nameA = p(t, q.prh - 0.20, 0.7);
    const mit = p(t, q.mit - 0.10, 0.6);

    const cx = 960;
    const cy = 470;
    const outer = 390;
    const inner = 232;
    const angles = [-2.45, -1.85, -1.05, -0.35, 0.55, 2.55];
    const cards = angles.map((a, i) => {
      const r = lerp(outer, inner, drift);
      return {
        x: cx + Math.cos(a) * r * 1.32,
        y: cy + Math.sin(a) * r * 0.78,
        c: [C.modelA, C.modelB, C.rotate, C.key, C.peach, C.lavender][i],
        a: [0, 1, 2, 3, 4, 5][i],
      };
    });

    // Ghost geometry: the world disc and six empty model frames.
    if (drift < 0.05) {
      ctx.save();
      ctx.globalAlpha = base * 0.9;
      ctx.strokeStyle = 'rgba(205,214,244,0.24)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([10, 9]);
      ctx.beginPath(); ctx.arc(cx, cy, 176, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      for (const c of cards) {
        card(ctx, c.x - 64, c.y - 50, 128, 100, {
          fill: 'rgba(49,50,68,0.42)', stroke: 'rgba(205,214,244,0.20)', lw: 1.4, r: 16, dash: [7, 7], alpha: 0.8,
        });
      }
      ctx.restore();
    }

    // The shared picture of the world.
    if (drift > 0) {
      ctx.save();
      ctx.globalAlpha = 0.22 + 0.78 * drift;
      ctx.strokeStyle = 'rgba(180,190,254,0.38)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 168, 0, Math.PI * 2); ctx.stroke();
      // A small constellation inside the world.
      const wp = [[-92, 34], [-42, 70], [10, 42], [64, 84], [96, 10], [38, -52], [-44, -58]];
      ctx.strokeStyle = 'rgba(180,190,254,0.55)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      wp.forEach(([x, y], i) => (i ? ctx.lineTo(cx + x, cy + y) : ctx.moveTo(cx + x, cy + y)));
      ctx.stroke();
      for (const [x, y] of wp) {
        ctx.beginPath(); ctx.arc(cx + x, cy + y, 5, 0, Math.PI * 2);
        ctx.fillStyle = C.world; ctx.fill();
      }
      ctx.restore();
      text(ctx, 'one picture of the world', cx, cy + 236, {
        size: 42, weight: 400, color: C.world, align: 'center', alpha: drift,
      });
    }

    // Model chips drifting in.
    for (const c of cards) {
      const a = p(t, q.mit - 0.10 + c.a * 0.06, 0.6);
      if (a <= 0) continue;
      card(ctx, c.x - 62, c.y - 46, 124, 92, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.22)', lw: 1.4, r: 16,
        alpha: a, accent: c.c, accentW: 4,
      });
      icon(ctx, 'chip', c.x - 20, c.y - 18, 40, { color: c.c, alpha: a, width: 3.2 });
    }

    if (mit > 0) {
      text(ctx, 'MIT · 2024', cx, 196, {
        size: 40, weight: 400, color: C.muted, align: 'center', alpha: mit,
      });
    }

    if (nameA > 0) {
      text(ctx, 'Platonic Representation Hypothesis', cx, 820, {
        size: 64, weight: 500, color: C.fg, align: 'center', alpha: nameA, ls: -1.5,
      });
      underline(ctx, 380, 852, 1160, {
        color: C.world, width: 4, alpha: nameA, progress: nameA,
      });
    }
  },
};

// ---------------------------------------------------------------- 10b. cave

const cv = {
  cave: at("after plato's cave", 13),
  shadows: at('shadows on a wall', 13),
  world: at('one real world', 13),
  textShadow: at('text is one kind of shadow', 13),
  imageShadow: at('images are another', 13),
  converge: at('models trained on either', 13),
};

export const cave = {
  id: 'cave',
  title: "Plato's cave",
  start: 126.62,
  end: start(14),
  draw(ctx, t) {
    const q = cv;
    const caveA = p(t, q.cave - 0.10, 0.8);
    const shadowsA = p(t, q.shadows - 0.10, 0.7);
    const worldA = p(t, q.world - 0.10, 0.7);
    const textA = p(t, q.textShadow - 0.10, 0.6);
    const imageA = p(t, q.imageShadow - 0.10, 0.6);
    const sway = Math.sin(t * 0.7) * 5;

    const fx = 300;
    const fy = 806;

    // Cave shell.
    ctx.save();
    ctx.globalAlpha = caveA;
    ctx.fillStyle = C.mantle;
    ctx.beginPath();
    ctx.moveTo(160, 892);
    ctx.lineTo(160, 500);
    ctx.quadraticCurveTo(210, 330, 430, 282);
    ctx.quadraticCurveTo(760, 210, 1120, 270);
    ctx.quadraticCurveTo(1460, 320, 1660, 300);
    ctx.lineTo(1700, 892);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = C.dim;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Rock strokes on the ceiling.
    for (let i = 0; i < 5; i++) {
      const rx = 330 + i * 240;
      const ry = 300 + (i % 2) * 26;
      strokePath(ctx, [[rx, ry], [rx + 52, ry + 34], [rx + 96, ry + 12]], {
        color: C.dim, width: 1.6, alpha: 0.32, rough: 0.8,
      });
    }

    // Wall where the shadows land.
    card(ctx, 1040, 360, 620, 474, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 8, alpha: 1,
    });
    line(ctx, 1040, 834, 1660, 834, { color: C.dim, width: 2.2, alpha: 0.7, rough: 0.4 });

    // Floor.
    line(ctx, 180, 840, 1740, 840, { color: C.dim, width: 2.4, alpha: 0.55, rough: 0.6 });

    // Campfire: a full flame, logs, ash, and embers.
    const flick = 1 + 0.05 * Math.sin(t * 9.2);
    const fireSway = 0.035 * Math.sin(t * 4.1);

    // ash mound
    ctx.save();
    ctx.globalAlpha *= 0.95;
    ctx.fillStyle = C.mantle;
    ctx.beginPath();
    ctx.ellipse(fx, fy + 8, 76, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.border;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    // logs, behind the flame
    strokePath(ctx, [[fx - 54, fy + 12], [fx + 42, fy + 24]], {
      color: C.maroon, width: 13, alpha: 0.95, rough: 0.5,
    });
    strokePath(ctx, [[fx - 42, fy + 24], [fx + 50, fy + 6]], {
      color: C.surface2, width: 11, alpha: 0.95, rough: 0.5,
    });

    ctx.save();
    ctx.translate(fx, fy - 2);
    ctx.rotate(fireSway);
    ctx.scale(flick, 1);

    // outer flame
    ctx.fillStyle = C.peach;
    ctx.beginPath();
    ctx.moveTo(-20, 2);
    ctx.bezierCurveTo(-48, -22, -42, -58, -22, -88);
    ctx.bezierCurveTo(-12, -60, -6, -48, 2, -66);
    ctx.bezierCurveTo(8, -108, 24, -142, 40, -158);
    ctx.bezierCurveTo(38, -120, 54, -94, 64, -70);
    ctx.bezierCurveTo(76, -38, 60, -12, 40, 2);
    ctx.closePath();
    ctx.fill();

    // inner flame
    ctx.fillStyle = C.yellow;
    ctx.beginPath();
    ctx.moveTo(-6, 2);
    ctx.bezierCurveTo(-18, -18, -16, -40, -8, -56);
    ctx.bezierCurveTo(0, -38, 8, -28, 14, -42);
    ctx.bezierCurveTo(20, -68, 28, -84, 34, -98);
    ctx.bezierCurveTo(38, -66, 44, -46, 46, -28);
    ctx.bezierCurveTo(46, -12, 34, 2, 20, 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // embers
    const embers = [
      [fx - 30, fy - 54, 3.2, 0.7],
      [fx + 6, fy - 82, 2.6, 0.55],
      [fx + 38, fy - 62, 2.4, 0.6],
      [fx - 8, fy - 112, 2.2, 0.45],
      [fx + 24, fy - 128, 2.0, 0.4],
    ];
    for (const [ex, ey, r, a] of embers) {
      ctx.save();
      ctx.globalAlpha = a * (0.65 + 0.35 * Math.sin(t * 2.6 + ex));
      ctx.fillStyle = C.peach;
      ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Fire rays, flat lines only.
    for (let i = 0; i < 4; i++) {
      const ang = -1.0 + i * 0.28;
      line(ctx, fx + Math.cos(ang) * 98, fy + Math.sin(ang) * 98,
        fx + Math.cos(ang) * 138, fy + Math.sin(ang) * 138,
        { color: C.peach, width: 2, alpha: 0.28 + 0.08 * i });
    }

    // Objects on the low table: page, image, audio.
    if (worldA > 0) {
      ctx.save();
      ctx.globalAlpha *= worldA;
      line(ctx, 470, 802, 930, 802, { color: C.dim, width: 3, alpha: 0.9, rough: 0.4 });
      // text page
      rr(ctx, 512, 660, 108, 140, 5);
      ctx.fillStyle = C.surface;
      ctx.fill();
      ctx.strokeStyle = C.fg;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        line(ctx, 530, 690 + i * 19, 602, 690 + i * 19, { color: C.muted, width: 2, alpha: 0.7, rough: 0 });
      }
      // image
      rr(ctx, 660, 660, 132, 104, 5);
      ctx.fillStyle = C.surface;
      ctx.fill();
      ctx.strokeStyle = C.fg;
      ctx.stroke();
      line(ctx, 672, 748, 704, 706, { color: C.muted, width: 2.4, alpha: 0.8, rough: 0 });
      line(ctx, 704, 706, 734, 736, { color: C.muted, width: 2.4, alpha: 0.8, rough: 0 });
      line(ctx, 734, 736, 780, 748, { color: C.muted, width: 2.4, alpha: 0.8, rough: 0 });
      ctx.fillStyle = C.modelB;
      ctx.beginPath(); ctx.arc(760, 686, 6, 0, Math.PI * 2); ctx.fill();
      // audio
      for (let i = 0; i < 6; i++) {
        const bh = 18 + ((i * 17) % 52);
        line(ctx, 830 + i * 15, 782, 830 + i * 15, 782 - bh, {
          color: C.modelA, width: 3, alpha: 0.85, rough: 0,
        });
      }
      ctx.restore();
    }

    // Seated watchers, seen from behind, facing the wall.
    ctx.save();
    ctx.globalAlpha = shadowsA * 0.9;
    for (let i = 0; i < 3; i++) {
      const px = 928 + i * 50;
      const py = 838;
      // body
      ctx.fillStyle = C.bg;
      ctx.beginPath();
      ctx.moveTo(px - 18, py);
      ctx.quadraticCurveTo(px - 20, py - 56, px, py - 68);
      ctx.quadraticCurveTo(px + 20, py - 56, px + 18, py);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = C.dim;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // head
      ctx.fillStyle = C.dim;
      ctx.beginPath(); ctx.arc(px, py - 82 + i * 2, 11, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Shadows on the wall: dark, large, readable against the lighter wall.
    if (shadowsA > 0) {
      ctx.save();
      ctx.globalAlpha *= shadowsA;
      ctx.fillStyle = C.crust;
      // page shadow
      ctx.beginPath();
      ctx.moveTo(1166 + sway, 788);
      ctx.lineTo(1218 + sway, 470);
      ctx.lineTo(1318 + sway, 500);
      ctx.lineTo(1270 + sway, 796);
      ctx.closePath(); ctx.fill();
      // image shadow
      ctx.beginPath();
      ctx.moveTo(1300 + sway, 800);
      ctx.lineTo(1352 + sway, 500);
      ctx.lineTo(1484 + sway, 540);
      ctx.lineTo(1432 + sway, 800);
      ctx.closePath(); ctx.fill();
      // audio shadow
      ctx.beginPath();
      ctx.moveTo(1462 + sway, 796);
      ctx.lineTo(1508 + sway, 566);
      ctx.lineTo(1538 + sway, 580);
      ctx.lineTo(1552 + sway, 604);
      ctx.lineTo(1572 + sway, 560);
      ctx.lineTo(1604 + sway, 796);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      text(ctx, 'shadows', 1118, 372, {
        size: 44, weight: 500, color: C.muted, alpha: shadowsA,
      });
      text(ctx, 'on the wall', 1118, 414, {
        size: 36, weight: 400, color: C.dim, alpha: shadowsA * 0.9,
      });
    }

    if (worldA > 0) {
      bracket(ctx, 512, 930, 582, {
        color: C.world, width: 2, alpha: worldA * 0.7, tick: 10, progress: worldA,
      });
      text(ctx, 'one real world', 512, 550, {
        size: 44, weight: 500, color: C.world, alpha: worldA,
      });
    }
    if (textA > 0) {
      text(ctx, 'text', 512, 636, {
        size: 38, weight: 500, color: C.modelA, alpha: textA,
      });
    }
    if (imageA > 0) {
      text(ctx, 'images', 660, 636, {
        size: 38, weight: 500, color: C.modelB, alpha: imageA,
      });
    }
  },
};

// ---------------------------------------------------------------- 10c. evidence

const ev = {
  evidence: at('there was some evidence', 14),
  measured: at('measured the distance', 14),
  similar: at('more and more similar', 14),
};

export const evidence = {
  id: 'evidence',
  title: 'A converging measure',
  start: start(14),
  end: start(15),
  draw(ctx, t) {
    const q = ev;
    const base = p(t, 0.25, 0.6);
    const axes = p(t, q.evidence - 0.05, 0.6);
    const lines = p(t, q.measured - 0.10, 1.0);
    const sim = p(t, q.similar - 0.10, 0.6);

    const x = 560;
    const y = 320;
    const w = 820;
    const h = 430;

    card(ctx, x - 28, y - 28, w + 56, h + 138, {
      fill: C.well, stroke: C.border, lw: 1.4, r: 20, alpha: base * 0.8,
    });

    // A tiny two-line legend, inside the chart and clear of the axes.
    for (const [label, color, xx] of [
      ['vision', C.modelA, 1000],
      ['language', C.modelB, 1170],
    ]) {
      const lg = p(t, 140.55, 0.6);
      line(ctx, xx, 354, xx + 34, 354, { color, width: 4, alpha: lg, rough: 0 });
      text(ctx, label, xx + 46, 364, { size: 36, weight: 400, color: C.muted, alpha: lg });
    }

    // Axes.
    line(ctx, x, y + h, x + w, y + h, { color: C.muted, width: 2, alpha: axes, rough: 0 });
    line(ctx, x, y, x, y + h, { color: C.muted, width: 2, alpha: axes, rough: 0 });
    text(ctx, 'model size', x + w, y + h + 56, {
      size: 38, weight: 400, color: C.muted, align: 'right', alpha: axes,
    });
    text(ctx, 'relative difference', x, y - 30, {
      size: 38, weight: 400, color: C.muted, alpha: axes,
    });

    const vision = [[0, 0.90], [0.18, 0.79], [0.36, 0.64], [0.54, 0.47], [0.72, 0.36], [0.9, 0.30], [1, 0.29]];
    const language = [[0, 0.68], [0.18, 0.62], [0.36, 0.55], [0.54, 0.43], [0.72, 0.35], [0.9, 0.31], [1, 0.31]];
    const toXY = ([u, v]) => [x + u * w, y + h - v * h];

    for (const [pts, color, delay] of [
      [vision, C.modelA, 0.0],
      [language, C.modelB, 0.18],
    ]) {
      const prog = clamp((lines - delay) / 0.8);
      if (prog <= 0) continue;
      const drawPts = pts.map(toXY);
      strokePath(ctx, drawPts, {
        color, width: 5, alpha: 0.95, progress: prog, rough: 0.4,
      });
      const end = toXY(pts[pts.length - 1]);
      ctx.fillStyle = color;
      ctx.globalAlpha = prog;
      ctx.beginPath(); ctx.arc(end[0], end[1], 7, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (sim > 0) {
      // The gap closes at the right; bracket it without touching the labels.
      const bx = x + w * 0.72;
      const by = y + h - 140;
      text(ctx, 'more similar', bx + 92, by - 18, {
        size: 44, weight: 500, color: C.rotate, alpha: sim,
      });
      bracket(ctx, bx - 36, bx + 226, by + 18, {
        color: C.rotate, width: 2, alpha: sim * 0.75, tick: 10, progress: sim,
      });
    }
  },
};

// ---------------------------------------------------------------- 11a. two grids

const gd = {
  people: at('imagine two people', 15),
  sameCity: at('same city', 15),
  north: at('one puts north', 15),
  east: at('the other puts east', 15),
  identical: at('the streets and distances are identical', 15),
  shape: at('the maps match in shape', 15),
  bakery: at('the bakery is three up', 15),
  wrong: at('plot it in the wrong place', 15),
  ways: at('their grids point different ways', 15),
  addresses: at("the addresses don't", 15),
};

// A city panel: the same streets every time, with a grid laid over them.
// The grid can be turned; the city cannot.
function cityPanel(ctx, x, y, w, h, o = {}) {
  const {
    alpha = 1, gridAngle = 0, gridA = 0, compass = 'north', compassA = 0,
    bakeryA = 0, routeA = 0, routeColor = C.rotate, routeTarget = [0.72, 0.30],
    routePoints = null, wrongPoints = null,
    wrongA = 0, label = null, labelA = 0,
  } = o;
  if (alpha <= 0.001) return;
  card(ctx, x, y, w, h, {
    fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha,
  });
  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();
  ctx.globalAlpha *= alpha;

  // Streets: a compact, readable city block pattern.
  const sx = [0.16, 0.36, 0.56, 0.76, 0.92];
  const sy = [0.16, 0.36, 0.56, 0.76, 0.92];
  for (const u of sx) {
    line(ctx, x + u * w, y + 16, x + u * w, y + h - 16, {
      color: C.faint, width: 1.3, alpha: 0.5, rough: 0,
    });
  }
  for (const v of sy) {
    line(ctx, x + 16, y + v * h, x + w - 16, y + v * h, {
      color: C.faint, width: 1.3, alpha: 0.5, rough: 0,
    });
  }
  // City blocks, flat fills.
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if ((i + j * 3) % 4 === 0) continue;
      const bx = x + (sx[i] + 0.018) * w;
      const by = y + (sy[j] + 0.018) * h;
      const bw = (sx[i + 1] - sx[i] - 0.036) * w;
      const bh = (sy[j + 1] - sy[j] - 0.036) * h;
      rr(ctx, bx, by, bw, bh, 4);
      ctx.fillStyle = i === 2 && j === 3 ? C.surface2 : C.surface;
      ctx.globalAlpha = alpha * (i === 2 && j === 3 ? 0.9 : 0.55);
      ctx.fill();
    }
  }
  ctx.globalAlpha = alpha;

  // The grid overlay, turned by gridAngle.
  if (gridA > 0) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(gridAngle);
    ctx.globalAlpha = alpha * gridA;
    ctx.strokeStyle = 'rgba(249,226,175,0.55)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([10, 10]);
    for (let i = 1; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-w / 2 + (i / 6) * w, -h / 2);
      ctx.lineTo(-w / 2 + (i / 6) * w, h / 2);
      ctx.stroke();
    }
    for (let j = 1; j < 4; j++) {
      ctx.beginPath();
      ctx.moveTo(-w / 2, -h / 2 + (j / 5) * h);
      ctx.lineTo(w / 2, -h / 2 + (j / 5) * h);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  // The bakery block: the same physical place in both maps.
  const bx = x + 0.72 * w;
  const by = y + 0.30 * h;
  if (bakeryA > 0) {
    ctx.save();
    ctx.globalAlpha = alpha * bakeryA;
    rr(ctx, bx - 34, by - 30, 68, 60, 5);
    ctx.fillStyle = C.key;
    ctx.fill();
    // awning
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? C.bg : C.peach;
      ctx.beginPath();
      ctx.arc(bx - 34 + 17 + i * 17, by - 30, 8.5, Math.PI, 0);
      ctx.fill();
    }
    ctx.fillStyle = C.bg;
    ctx.fillRect(bx - 8, by + 4, 16, 26);
    ctx.restore();
    text(ctx, 'bakery', bx + 48, by + 10, {
      size: 36, weight: 500, color: C.key, align: 'left', alpha: alpha * bakeryA,
    });
  }

  // A route from the lower-left to a grid address.
  if (routeA > 0) {
    const raw = routePoints || [[0.18, 0.82], [routeTarget[0], 0.82], [routeTarget[0], routeTarget[1]]];
    const pts = raw.map(([u, v]) => [x + u * w, y + v * h]);
    strokePath(ctx, pts, {
      color: routeColor, width: 4.5, alpha: alpha * 0.95,
      progress: routeA, rough: 0.3, dash: [12, 9],
    });
    ctx.save();
    ctx.globalAlpha = alpha * routeA;
    ctx.fillStyle = routeColor;
    ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // The same address, plotted on a turned grid: it lands in the wrong block.
  if (wrongA > 0) {
    const raw = wrongPoints || [[0.10, 0.18], [0.58, 0.18], [0.58, 0.82]];
    const pts = raw.map(([u, v]) => [x + u * w, y + v * h]);
    strokePath(ctx, pts, {
      color: C.wrong, width: 4.5, alpha: alpha * 0.95,
      progress: wrongA, rough: 0.3, dash: [12, 9],
    });
    const ex = pts[pts.length - 1][0];
    const ey = pts[pts.length - 1][1];
    ctx.save();
    ctx.globalAlpha = alpha * wrongA;
    ctx.strokeStyle = C.wrong;
    ctx.lineWidth = 4;
    ctx.fillStyle = C.wrong;
    ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ex - 10, ey - 10); ctx.lineTo(ex + 10, ey + 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ex + 10, ey - 10); ctx.lineTo(ex - 10, ey + 10); ctx.stroke();
    ctx.restore();
  }

  // Grid directions, attached to the map as a small legend.
  // The word "up" is the point: one grid puts north up, the other east up.
  if (compassA > 0) {
    const iw = 252;
    const ih = 142;
    const north = compass === 'north';
    const ix = north ? x + w - iw - 24 : x + 24;
    const iy = y + h - ih - 24;
    card(ctx, ix, iy, iw, ih, {
      fill: C.mantle, stroke: C.border, lw: 1.3, r: 12,
      alpha: alpha * compassA * 0.94,
    });
    text(ctx, north ? 'up ↑ north' : 'up → east', ix + 22, iy + 56, {
      size: 36, weight: 500, color: C.modelA, alpha: alpha * compassA,
    });
    text(ctx, north ? 'across →' : 'across ↓', ix + 22, iy + 112, {
      size: 36, weight: 400, color: C.muted, alpha: alpha * compassA * 0.9,
    });
  }

  ctx.restore();

  if (label) {
    text(ctx, label, x + w / 2, y + h + 56, {
      size: 40, weight: 400, color: C.muted, align: 'center', alpha: alpha * labelA,
    });
  }
}

export const twoGrids = {
  id: 'two-grids',
  title: 'Two grids, one city',
  start: start(15),
  end: 163.30,
  draw(ctx, t) {
    const q = gd;
    const base = p(t, 0.25, 0.6);
    const mapsA = p(t, 149.50, 1.0);
    const cityA = p(t, q.sameCity - 0.10, 0.6);
    const northA = p(t, q.north - 0.06, 0.6);
    const eastA = p(t, q.east - 0.06, 0.6);
    const sameA = p(t, q.identical - 0.06, 0.6);
    const shapeA = p(t, q.shape - 0.10, 0.6);
    const turnA = p(t, q.east - 0.10, 0.9);

    const lx = 200;
    const rx = 1100;
    const my = 250;
    const mw = 620;
    const mh = 560;

    const opening = p(t, 0.30, 0.55) * (1 - p(t, q.people - 0.30, 0.45));
    if (opening > 0) {
      text(ctx, 'looking alike is not the same as being usable', 960, 206, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: opening * 0.9,
      });
    }

    if (mapsA <= 0.02) {
      // Ghost shells only: no city, no answer.
      card(ctx, lx, my, mw, mh, {
        fill: 'rgba(30,30,46,0.55)', stroke: C.borderStrong, lw: 1.4, r: 20,
        dash: [8, 8], alpha: base * 0.75,
      });
      card(ctx, rx, my, mw, mh, {
        fill: 'rgba(30,30,46,0.55)', stroke: C.borderStrong, lw: 1.4, r: 20,
        dash: [8, 8], alpha: base * 0.75,
      });
    } else {
      cityPanel(ctx, lx, my, mw, mh, {
        alpha: mapsA, gridAngle: 0, gridA: northA, compass: 'north',
        compassA: northA, label: cityA > 0 ? 'the same city' : null, labelA: cityA,
      });
      cityPanel(ctx, rx, my, mw, mh, {
        alpha: mapsA, gridAngle: (Math.PI / 2) * turnA, gridA: eastA, compass: 'east',
        compassA: eastA, label: cityA > 0 ? 'the same city' : null, labelA: cityA,
      });
    }

    if (turnA > 0.02 && turnA < 0.995) {
      rotationGlyph(ctx, rx + mw / 2, my + mh / 2, 262, {
        color: C.rotate, alpha: 0.70 * turnA, progress: turnA,
        start: -1.35, end: 1.55, width: 3.2,
      });
    }
    if (eastA > 0) {
      text(ctx, 'grid turned 90°', rx + mw / 2, my - 22, {
        size: 36, weight: 500, color: C.rotate, align: 'center', alpha: eastA,
      });
    }

    if (sameA > 0) {
      text(ctx, 'streets and distances: identical', 960, 186, {
        size: 40, weight: 400, color: C.muted, align: 'center', alpha: sameA * 0.9,
      });
    }

    if (shapeA > 0) {
      ctx.save();
      ctx.globalAlpha = 0.55 * shapeA;
      ctx.strokeStyle = C.rotate;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(lx + mw, my + mh / 2);
      ctx.lineTo(rx, my + mh / 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      text(ctx, 'same shape', 960, my + mh / 2 - 22, {
        size: 44, weight: 500, color: C.rotate, align: 'center', alpha: shapeA,
      });
    }
  },
};

// ---------------------------------------------------------------- 11b. the wrong address

export const wrongAddress = {
  id: 'wrong-address',
  title: 'The addresses do not match',
  start: 163.30,
  end: start(16),
  hardCut: true,
  draw(ctx, t) {
    const q = gd;
    const base = p(t, 0.25, 0.6);
    const mapsA = 1;
    const northA = 1;
    const eastA = 1;
    const addressA = p(t, q.bakery - 0.06, 0.6);
    const routeA = p(t, q.bakery + 0.10, 0.9);
    const wrongA = p(t, q.wrong - 0.06, 0.7);
    const waysA = p(t, q.ways - 0.06, 0.6);
    const addrA = p(t, q.addresses - 0.10, 0.6);

    const lx = 200;
    const rx = 1100;
    const my = 250;
    const mw = 620;
    const mh = 560;

    cityPanel(ctx, lx, my, mw, mh, {
      alpha: mapsA, gridAngle: 0, gridA: northA, compass: 'north',
      compassA: northA, bakeryA: addressA, routeA, routeColor: C.rotate,
      routePoints: [[0.18, 0.82], [0.18, 0.361], [0.72, 0.361]],
    });
    cityPanel(ctx, rx, my, mw, mh, {
      alpha: mapsA, gridAngle: Math.PI / 2, gridA: eastA, compass: 'east',
      compassA: eastA, bakeryA: addressA, wrongA, routeColor: C.wrong,
      wrongPoints: [[0.10, 0.18], [0.58, 0.18], [0.58, 0.82]],
    });
    text(ctx, 'grid turned 90°', rx + mw / 2, my - 22, {
      size: 36, weight: 500, color: C.rotate, align: 'center', alpha: base,
    });

    // The address itself, between the two maps.
    if (addressA > 0) {
      const w = 380;
      const h = 66;
      card(ctx, 960 - w / 2, 156, w, h, {
        fill: C.surface, stroke: 'rgba(249,226,175,0.55)', lw: 1.6, r: 14, alpha: addressA,
      });
      text(ctx, '3 up  ·  4 across', 960, 200, {
        size: 40, weight: 550, color: C.key, align: 'center', alpha: addressA,
      });
    }

    if (waysA > 0) {
      text(ctx, 'the grids point different ways', 960, 858, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: waysA * 0.9,
      });
    }
    if (addrA > 0) {
      text(ctx, 'the shapes match,', 960, 928, {
        size: 54, weight: 500, color: C.fg, align: 'center', alpha: addrA,
      });
      text(ctx, "the addresses don't", 960, 992, {
        size: 54, weight: 500, color: C.wrong, align: 'center', alpha: addrA,
      });
    }
  },
};

// ---------------------------------------------------------------- 12. thesis

const th = {
  question: at('so the real question', 16),
  use: at('one ai can actually use', 16),
  thought: at("another ai's thought", 16),
};

export const thesis = {
  id: 'thesis',
  title: 'The real question',
  start: start(16),
  end: start(17),
  draw(ctx, t) {
    const q = th;
    const base = p(t, 0.25, 0.6);
    const q1 = p(t, q.question - 0.10, 0.6);
    const q2 = p(t, q.use + 0.20, 0.6);
    const cards = p(t, 0.35, 0.7);

    // Two small models and a key between them: the question made concrete.
    const cy = 760;
    modelCard(ctx, 470, cy, 250, 120, {
      label: 'model A', color: C.modelA, iconName: 'chip', alpha: cards * 0.9, compact: true,
    });
    modelCard(ctx, 1200, cy, 250, 120, {
      label: 'model B', color: C.modelB, iconName: 'chip', alpha: cards * 0.9, compact: true,
    });
    keyChip(ctx, 760, cy + 18, 400, 84, {
      label: 'a thought', color: C.key, alpha: cards * p(t, q.thought - 0.35, 0.6),
    });
    line(ctx, 720, cy + 60, 760, cy + 60, { color: C.border, width: 1.4, alpha: cards * 0.7, rough: 0 });
    line(ctx, 1160, cy + 60, 1200, cy + 60, { color: C.border, width: 1.4, alpha: cards * 0.7, rough: 0 });

    if (q1 > 0) {
      text(ctx, 'can one AI use', 960, 410, {
        size: 84, weight: 500, color: C.fg, align: 'center', alpha: q1, ls: -2,
      });
    }
    if (q2 > 0) {
      text(ctx, "another's thought?", 960, 524, {
        size: 84, weight: 500, color: C.fg, align: 'center', alpha: q2, ls: -2,
      });
      underline(ctx, 480, 558, 960, {
        color: C.key, width: 5, alpha: q2, progress: q2,
      });
    }
  },
};
