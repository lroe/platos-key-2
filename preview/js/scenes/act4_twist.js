import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, hbar, bracket, numberedChip, dotGrid,
} from '../kit.js';
import { modelCard, keyChip, rotationGlyph, mapPanel, WORD_POINTS } from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 21. fancier maps

const fm = {
  open: at('fancier maps', 26),
  neural: at('trained neural networks', 26),
  ridge: at('ridge regression', 26),
  noBetter: at('no better', 26),
  worse: at('often worse', 26),
  rotation: at('simple rotation was close', 26),
};

export const fancier = {
  id: 'fancier',
  title: 'Fancier maps',
  start: start(26),
  end: start(27),
  draw(ctx, t) {
    const q = fm;
    const base = p(t, 0.25, 0.6);
    const neural = p(t, q.neural - 0.10, 0.6);
    const ridge = p(t, q.ridge - 0.10, 0.6);
    const noBetter = p(t, q.noBetter - 0.10, 0.6);
    const worse = p(t, q.worse - 0.10, 0.6);
    const rot = p(t, q.rotation - 0.10, 0.6);

    const cards = [
      { x: 230, y: 300, w: 420, h: 400, n: 1, title: 'trained net', a: neural, c: C.modelB, verdict: 'no better', v: noBetter },
      { x: 750, y: 300, w: 420, h: 400, n: 2, title: 'ridge', a: ridge, c: C.lavender, verdict: 'often worse', v: worse },
      { x: 1270, y: 300, w: 420, h: 400, n: 3, title: 'rotation', a: rot, c: C.rotate, verdict: 'close to best', v: rot },
    ];

    for (const c of cards) {
      card(ctx, c.x, c.y, c.w, c.h, {
        fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 22,
        dash: c.a < 0.9 ? [7, 7] : null, alpha: base * 0.75,
      });
      if (c.a <= 0) continue;
      card(ctx, c.x, c.y, c.w, c.h, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: c.a,
        accent: c.c, accentW: 4,
      });
      numberedChip(ctx, c.x + 44, c.y + 56, c.n, { color: c.c, size: 48, alpha: c.a, filled: true });
      text(ctx, c.title, c.x + 84, c.y + 74, {
        size: 44, weight: 550, color: C.fg, alpha: c.a,
      });

      // A small diagram of the method.
      if (c.n === 1) {
        const pts = [[c.x + 70, c.y + 220], [c.x + 140, c.y + 160], [c.x + 210, c.y + 250], [c.x + 290, c.y + 180], [c.x + 350, c.y + 230]];
        strokePath(ctx, pts, { color: c.c, width: 3, alpha: c.a, rough: 1.4 });
        for (const [x, y] of pts) {
          ctx.fillStyle = c.c; ctx.globalAlpha = c.a;
          ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (c.n === 2) {
        for (let i = 0; i < 4; i++) {
          line(ctx, c.x + 70, c.y + 250 - i * 30, c.x + 350, c.y + 250 - i * 22, {
            color: c.c, width: 2, alpha: c.a * 0.45, rough: 0,
          });
        }
      } else {
        rotationGlyph(ctx, c.x + 210, c.y + 220, 64, {
          color: c.c, alpha: c.a, progress: c.a, start: -1.3, end: 1.5, width: 4,
        });
      }

      if (c.v > 0) {
        const good = c.n === 3;
        if (good) icon(ctx, 'check', c.x + 34, c.y + c.h - 90, 44, { color: C.rotate, alpha: c.v, width: 4 });
        else icon(ctx, 'cross', c.x + 34, c.y + c.h - 90, 40, { color: C.wrong, alpha: c.v, width: 3.6 });
        text(ctx, c.verdict, c.x + 90, c.y + c.h - 48, {
          size: 42, weight: 500, color: good ? C.rotate : C.wrong, alpha: c.v,
        });
      }
    }

    const foot = p(t, q.rotation + 0.25, 0.6);
    if (foot > 0) {
      text(ctx, 'the simple rotation was close to the best option', 960, 820, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: foot * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 22. twist

const tw = {
  twist: at("then there's a twist", 27),
  measure: at('standard way of measuring', 27),
  wrong: at('points at the wrong place', 27),
  similarity: at('similarity score', 27),
  first: at('first few percent', 27),
  quarter: at('quarter to a third', 27),
  drops: at('success drops', 27),
  four: at('four point five percent', 27),
  tenth: at('about a tenth', 27),
  looking: at('looking similar and being interchangeable', 27),
};

export const twist = {
  id: 'twist',
  title: 'The wrong layer',
  start: start(27),
  end: start(28),
  draw(ctx, t) {
    const q = tw;
    const base = p(t, 0.25, 0.6);
    const measureA = p(t, q.measure - 0.10, 0.6);
    const wrongA = p(t, q.wrong - 0.10, 0.6);
    const firstA = p(t, q.first - 0.10, 0.6);
    const quarterA = p(t, q.quarter - 0.10, 0.6);
    const dropsA = p(t, q.drops - 0.10, 0.6);
    const fourA = p(t, q.four - 0.15, 0.6);
    const tenthA = p(t, q.tenth - 0.10, 0.6);
    const lookA = p(t, q.looking - 0.10, 0.7);

    const rx = 320;
    const rw = 1280;
    const ry = 350;

    // The depth rail is a strip of layers, so it is visible from the first frame.
    const nCells = 24;
    const gapC = 3;
    const cw = (rw - gapC * (nCells - 1)) / nCells;
    for (let i = 0; i < nCells; i++) {
      const firstBand = i < 2 && firstA > 0;
      const midBand = i >= 6 && i <= 7 && quarterA > 0;
      rr(ctx, rx + i * (cw + gapC), ry - 17, cw, 34, 3);
      ctx.fillStyle = firstBand ? C.key : midBand ? C.rotate : C.surface;
      ctx.globalAlpha = base * (firstBand ? firstA * 0.95 : midBand ? quarterA * 0.95 : 0.72);
      ctx.fill();
      ctx.strokeStyle = C.border;
      ctx.lineWidth = 1;
      ctx.globalAlpha = base * 0.65;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    text(ctx, '0', rx, ry + 48, { size: 36, weight: 400, color: C.dim, align: 'center', alpha: base });
    text(ctx, '100%', rx + rw, ry + 48, { size: 36, weight: 400, color: C.dim, align: 'center', alpha: base });
    text(ctx, 'network depth', rx + rw, ry - 32, {
      size: 38, weight: 400, color: C.muted, align: 'right', alpha: base,
    });

    const sx = rx + rw * 0.05;
    const wx = rx + rw * 0.35;

    // Similarity score marker.
    if (measureA > 0) {
      ctx.fillStyle = C.key;
      ctx.globalAlpha = measureA;
      ctx.beginPath(); ctx.arc(sx, ry, 9, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      text(ctx, 'similarity score', sx, ry - 76, {
        size: 44, weight: 500, color: C.key, align: 'left', alpha: measureA,
      });
      text(ctx, 'best here', sx, ry - 38, {
        size: 36, weight: 400, color: C.muted, align: 'left', alpha: measureA * 0.9,
      });
    }
    if (firstA > 0) {
      bracket(ctx, rx, rx + rw * 0.10, ry + 86, {
        color: C.key, width: 2, alpha: firstA * 0.8, tick: 10, progress: firstA,
      });
      text(ctx, 'first few %', rx + rw * 0.05, ry + 140, {
        size: 36, weight: 400, color: C.muted, align: 'center', alpha: firstA,
      });
    }

    // Swapping marker.
    if (quarterA > 0) {
      ctx.fillStyle = C.rotate;
      ctx.globalAlpha = quarterA;
      ctx.beginPath(); ctx.arc(wx, ry, 9, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      text(ctx, 'swapping works', wx, ry - 76, {
        size: 44, weight: 500, color: C.rotate, align: 'left', alpha: quarterA,
      });
      text(ctx, '25–33%', wx, ry - 38, {
        size: 40, weight: 500, color: C.rotate, align: 'left', alpha: quarterA,
      });
      bracket(ctx, rx + rw * 0.25, rx + rw * 0.33, ry + 86, {
        color: C.rotate, width: 2.4, alpha: quarterA, tick: 12, progress: quarterA,
      });
    }

    if (wrongA > 0) {
      text(ctx, 'the wrong place', sx, ry + 200, {
        size: 36, weight: 400, color: C.wrong, align: 'center', alpha: wrongA * 0.9,
      });
    }

    // Empty result tracks appear only when the comparison starts.
    if (dropsA > 0.01) {
      for (const gy of [600, 720]) {
        card(ctx, 560, gy, 820, 64, {
          fill: 'rgba(205,214,244,0.045)', stroke: null, r: 7, alpha: base * 0.9,
        });
      }
    }

    // Result bars.
    if (dropsA > 0) {
      const bx = 560;
      const bw = 820;
      hbar(ctx, bx, 600, bw, 64, 0.41, {
        color: C.rotate, alpha: dropsA, r: 7, label: 'best layer', labelSize: 40, baseline: false,
      });
      text(ctx, '41%', bx + bw * 0.41 + 18, 650, {
        size: 54, weight: 550, color: C.rotate, alpha: dropsA, ls: -2,
      });
      hbar(ctx, bx, 720, bw, 64, 0.045, {
        color: C.wrong, alpha: dropsA, r: 7, label: 'by similarity', labelSize: 40, baseline: false,
      });
      if (fourA > 0) {
        text(ctx, '4.5%', bx + 58, 770, {
          size: 54, weight: 550, color: C.wrong, alpha: fourA, ls: -2,
        });
      }
      if (tenthA > 0) {
        text(ctx, '≈ a tenth of the best', bx + 270, 766, {
          size: 38, weight: 400, color: C.muted, alpha: tenthA,
        });
      }
    }

    if (lookA > 0) {
      text(ctx, 'looking similar  ≠  being interchangeable', 960, 930, {
        size: 52, weight: 500, color: C.fg, align: 'center', alpha: lookA, ls: -1,
      });
    }
  },
};

// ---------------------------------------------------------------- 23. chain

const ch = {
  chain: at('chain a map', 28),
  abc: at('model a to b to c', 28),
  ninety: at('ninety nine percent', 28),
  shrink: at('shrink each model', 28),
  dims: at('two hundred and fifty six directions', 28),
  quarters: at('three quarters', 28),
};

export const chain = {
  id: 'chain',
  title: 'Chain without fitting',
  start: start(28),
  end: 384.54,
  draw(ctx, t) {
    const q = ch;
    const base = p(t, 0.25, 0.6);
    const chainA = p(t, q.chain - 0.10, 0.6);
    const ninety = p(t, q.ninety - 0.10, 0.6);
    const shrink = p(t, q.shrink - 0.10, 0.7);
    const dims = p(t, q.dims - 0.10, 0.6);
    const quarters = p(t, q.quarters - 0.55, 0.6);

    const cards = [
      { x: 250, y: 300, w: 360, h: 250, label: 'A', c: C.modelA },
      { x: 780, y: 300, w: 360, h: 250, label: 'B', c: C.modelB },
      { x: 1310, y: 300, w: 360, h: 250, label: 'C', c: C.rotate },
    ];
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const a = clamp(chainA * 4 - i * 0.2);
      card(ctx, c.x, c.y, c.w, c.h, {
        fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 22,
        dash: a < 0.9 ? [7, 7] : null, alpha: base * 0.7,
      });
      if (a <= 0) continue;
      card(ctx, c.x, c.y, c.w, c.h, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: a,
        accent: c.c, accentW: 4,
      });
      icon(ctx, 'chip', c.x + 28, c.y + 32, 44, { color: c.c, alpha: a, width: 3.2 });
      text(ctx, c.label, c.x + c.w - 36, c.y + 70, {
        size: 56, weight: 550, color: c.c, align: 'right', alpha: a,
      });
    }

    arrow(ctx, 620, 425, 770, 425, { color: C.muted, width: 2.6, alpha: chainA * 0.8, progress: chainA, head: 13 });
    arrow(ctx, 1150, 425, 1300, 425, { color: C.muted, width: 2.6, alpha: chainA * 0.8, progress: chainA, head: 13 });

    // A dashed A-to-C link, never fitted.
    if (chainA > 0.4) {
      ctx.save();
      ctx.globalAlpha = 0.45 * chainA;
      ctx.strokeStyle = C.faint;
      ctx.lineWidth = 2;
      ctx.setLineDash([9, 9]);
      ctx.beginPath();
      ctx.moveTo(430, 570);
      ctx.quadraticCurveTo(960, 700, 1490, 570);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      icon(ctx, 'cross', 930, 612, 34, { color: C.wrong, alpha: chainA * 0.8, width: 3.2 });
    }

    if (ninety > 0) {
      text(ctx, '99% kept', 1490, 640, {
        size: 56, weight: 550, color: C.rotate, align: 'right', alpha: ninety, ls: -1,
      });
      text(ctx, 'without ever fitting A to C', 1490, 686, {
        size: 36, weight: 400, color: C.muted, align: 'right', alpha: ninety * 0.85,
      });
    }

    if (shrink > 0) {
      // A wide list of directions compresses to 256.
      for (let i = 0; i < 12; i++) {
        const a = clamp(shrink * 14 - i) * (1 - 0.65 * dims);
        ctx.fillStyle = C.modelA;
        ctx.globalAlpha = a * 0.55;
        ctx.beginPath();
        ctx.roundRect(420 + i * 50, 790, 34, 54, 5);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      arrow(ctx, 1060, 816, 1120, 816, {
        color: C.muted, width: 2.6, alpha: dims * 0.8, progress: dims, head: 12,
      });
      ctx.fillStyle = C.key;
      ctx.globalAlpha = dims;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.roundRect(1150 + i * 22, 790, 14, 54, 4);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      text(ctx, '256 directions', 1180, 890, {
        size: 44, weight: 500, color: C.key, align: 'center', alpha: dims,
      });
      if (quarters > 0) {
        text(ctx, '≈ three quarters kept', 1180, 950, {
          size: 44, weight: 500, color: C.rotate, align: 'center', alpha: quarters, ls: -0.5,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 24. shared space

const sp = {
  hub: at('one rotation into a shared space', 28),
  notShown: at("haven't shown that yet", 28),
  hypothesis: at("it's a hypothesis", 28),
};

export const sharedspace = {
  id: 'shared-space',
  title: 'One shared space?',
  start: 384.54,
  end: start(29),
  draw(ctx, t) {
    const q = sp;
    const base = p(t, 0.25, 0.6);
    const hub = p(t, q.hub - 0.10, 0.9);
    const notShown = p(t, q.notShown - 0.10, 0.6);
    const hypo = p(t, q.hypothesis - 0.55, 0.6);

    const cx = 960;
    const cy = 560;
    const cards = [
      { x: 810, y: 210, w: 300, h: 150, label: 'A', c: C.modelA },
      { x: 330, y: 690, w: 300, h: 150, label: 'B', c: C.modelB },
      { x: 1290, y: 690, w: 300, h: 150, label: 'C', c: C.rotate },
    ];

    // Pairwise web, fading as the hub arrives.
    const webA = base * (1 - 0.8 * hub);
    if (webA > 0) {
      ctx.save();
      ctx.globalAlpha = webA * 0.55;
      ctx.strokeStyle = C.faint;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([8, 8]);
      const centers = cards.map((c) => [c.x + c.w / 2, c.y + c.h / 2]);
      for (let i = 0; i < centers.length; i++) {
        for (let j = i + 1; j < centers.length; j++) {
          ctx.beginPath();
          ctx.moveTo(centers[i][0], centers[i][1]);
          ctx.lineTo(centers[j][0], centers[j][1]);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Shared centre.
    if (hub > 0) {
      ctx.save();
      ctx.globalAlpha = hub;
      ctx.strokeStyle = 'rgba(180,190,254,0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 104, 0, Math.PI * 2); ctx.stroke();
      icon(ctx, 'globe', cx - 70, cy - 70, 140, { color: C.world, width: 3.2 });
      ctx.restore();
      text(ctx, 'one shared space', cx, cy + 156, {
        size: 44, weight: 500, color: C.world, align: 'center', alpha: hub,
      });
    }

    for (const c of cards) {
      const a = base;
      card(ctx, c.x, c.y, c.w, c.h, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: a * 0.9,
        accent: c.c, accentW: 4,
      });
      icon(ctx, 'chip', c.x + 24, c.y + 26, 40, { color: c.c, alpha: a, width: 3.2 });
      text(ctx, c.label, c.x + c.w - 34, c.y + 66, {
        size: 48, weight: 550, color: c.c, align: 'right', alpha: a,
      });
      if (hub > 0) {
        const center = [c.x + c.w / 2, c.y + c.h / 2];
        const ang = Math.atan2(center[1] - cy, center[0] - cx);
        const sx = cx + Math.cos(ang) * 112;
        const sy = cy + Math.sin(ang) * 112;
        arrow(ctx, center[0] - Math.cos(ang) * 60, center[1] - Math.sin(ang) * 60, sx, sy, {
          color: C.rotate, width: 2.8, alpha: hub * 0.8, progress: hub, head: 14,
        });
      }
    }

    if (notShown > 0) {
      text(ctx, 'not shown yet', cx, 858, {
        size: 42, weight: 500, color: C.claim, align: 'center', alpha: notShown,
      });
    }
    if (hypo > 0) {
      text(ctx, 'a hypothesis', cx, 918, {
        size: 44, weight: 400, color: C.muted, align: 'center', alpha: hypo,
      });
    }
  },
};
