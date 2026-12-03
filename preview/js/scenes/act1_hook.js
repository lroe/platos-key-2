import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, line, arrow, underline,
  measure, icon, vectorStrip, numberedChip, bracket, rr,
} from '../kit.js';
import { modelCard, answerCard, keyChip, rotationGlyph } from '../motifs.js';
import { at, start, end } from '../data/timeline.js';

// ---------------------------------------------------------------- 1. hook

const h = {
  prompt: at('capital of germany is', 1),
  berlin: at('answers berlin', 1),
  donor: at('now take a completely different', 2),
  numbers: at('list of numbers it uses internally', 2),
  france: at('internally for france', 2),
  turn: at('turn those numbers', 2),
  drop: at('drop them into the first model', 2),
  where: at('right where germany was', 2),
  paris: at('the first model now says paris', 3),
};

function keyRow(ctx, x, y, w, hgt, o = {}) {
  const { alpha = 1, rot = 0, color = C.key } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x + w / 2, y + hgt / 2);
  ctx.rotate(rot);
  ctx.translate(-w / 2, -hgt / 2);
  card(ctx, 0, 0, w, hgt, {
    fill: C.surface, stroke: 'rgba(249,226,175,0.42)', lw: 1.8, r: 10, alpha: 1,
  });
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 4, hgt);
  // Icon, not a label: the key can turn without rotating any text.
  icon(ctx, 'key', 18, hgt / 2 - 19, 38, { color, alpha: 1, width: 3.4 });
  const n = 8;
  const cw = (w - 88) / n;
  for (let i = 0; i < n; i++) {
    const a = 0.30 + Math.abs(Math.sin((i * 19 + 7) * 12.9898) % 1) * 0.70;
    ctx.globalAlpha = alpha * a;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(72 + i * cw, hgt / 2 - 22, cw - 5, 44, 3);
    ctx.fill();
  }
  ctx.restore();
}

export const hook = {
  id: 'hook',
  title: 'Germany becomes Paris',
  start: 0,
  end: start(4),
  draw(ctx, t) {
    const q = h;
    const slide = p(t, q.donor - 0.28, 0.78);
    const settle = p(t, 0.0, 0.8);
    const ax = lerp(612, 190, slide);
    const ay = 258 + 14 * (1 - settle);
    const aw = 700;
    const ah = 500;
    const donorIn = enter(t, q.donor - 0.06, 0.62, 18, 22);
    const dx = 1046;
    const dw = 676;
    const dh = 500;

    // The card is the anchor. Its header lands on the spoken words.
    const base = 0.95;
    const titleA = p(t, 0.56, 0.45);
    const subA = p(t, 0.86, 0.45);
    const dividerA = p(t, 0.90, 0.40);
    card(ctx, ax, ay, aw, ah, {
      fill: C.surface, stroke: 'rgba(205,214,244,0.18)', lw: 1.8, r: 24,
      alpha: 0.92 * base, accent: C.modelA, accentW: 5,
    });

    // Empty header geometry before the name arrives.
    if (titleA < 0.99) {
      card(ctx, ax + 38, ay + 26, 220, 34, {
        fill: C.surface2, stroke: null, r: 8, alpha: base * 0.18 * (1 - titleA),
      });
    }
    if (subA < 0.99) {
      card(ctx, ax + 38, ay + 84, 300, 20, {
        fill: C.surface2, stroke: null, r: 6, alpha: base * 0.12 * (1 - subA),
      });
    }

    text(ctx, 'model A', ax + 38, ay + 62 + 6 * (1 - titleA), {
      size: 50, weight: 550, color: C.fg, alpha: titleA,
    });
    text(ctx, 'the one being asked', ax + 38, ay + 106 + 6 * (1 - subA), {
      size: 38, weight: 400, color: C.muted, alpha: subA,
    });

    // The divider belongs with the subtitle, not with the card outline.
    line(ctx, ax + 38, ay + 132, ax + aw - 38, ay + 132, {
      color: C.border, width: 1.4, alpha: base * 0.18, rough: 0,
    });
    line(ctx, ax + 38, ay + 132, ax + aw - 38, ay + 132, {
      color: C.borderStrong, width: 1.4, alpha: 0.65 * dividerA,
      progress: dividerA, rough: 0,
    });

    // Neutral token rail, appearing after the header.
    const rail = 0.50 * p(t, 0.98, 0.45) * (1 - p(t, q.berlin - 0.20, 0.4));
    if (rail > 0) {
      for (let i = 0; i < 8; i++) {
        card(ctx, ax + 38 + i * 42, ay + ah - 74, 30, 30, {
          fill: C.mantle, stroke: C.border, lw: 1, r: 6, alpha: rail * 0.55,
        });
      }
    }

    const promptA = p(t, q.prompt - 0.10, 0.55);
    const pre = 'The capital of ';
    const word = 'Germany';
    const post = ' is';
    const px = ax + 40;
    const py = ay + 208;
    const ps = 40;
    if (promptA < 0.02) {
      // A quiet input cursor before the question is spoken.
      const blink = 0.55 + 0.45 * Math.sin(t * 5.2);
      ctx.fillStyle = C.modelA;
      ctx.globalAlpha = 0.25 * (1 - promptA) * blink;
      ctx.fillRect(px, py - 32, 3, 40);
      ctx.globalAlpha = 1;
      const skel = p(t, 1.04, 0.40);
      for (let i = 0; i < 2; i++) {
        const len = 190 + i * 60;
        line(ctx, px, py - 4 + i * 24, px + len, py - 4 + i * 24, {
          color: C.surface2, width: 4, alpha: 0.09 * (1 - promptA), rough: 0,
        });
        line(ctx, px, py - 4 + i * 24, px + len * skel, py - 4 + i * 24, {
          color: C.surface2, width: 4, alpha: 0.32 * (1 - promptA), rough: 0,
        });
      }
    }
    if (promptA > 0) {
      text(ctx, pre, px, py, { size: ps, weight: 400, color: C.muted, alpha: promptA });
      const pw = measure(ctx, pre, ps, 400);
      text(ctx, word, px + pw, py, { size: ps, weight: 550, color: C.modelA, alpha: promptA });
      const ww = measure(ctx, word, ps, 550);
      text(ctx, post, px + pw + ww, py, { size: ps, weight: 400, color: C.muted, alpha: promptA });
      // Answer well
      const wellA = p(t, q.berlin - 0.25, 0.45);
      card(ctx, px - 2, py + 40, aw - 76, 168, {
        fill: C.mantle, stroke: 'rgba(205,214,244,0.10)', lw: 1.2, r: 16, alpha: wellA * 0.9,
      });

      const berlinA = p(t, q.berlin, 0.5) * (1 - p(t, q.paris - 0.24, 0.18));
      const parisA = p(t, q.paris - 0.02, 0.45);
      if (berlinA > 0) {
        text(ctx, 'Berlin', px + 30, py + 174, {
          size: 124, weight: 500, color: C.fg, alpha: berlinA, ls: -4,
        });
      }
      if (parisA > 0) {
        text(ctx, 'Paris', px + 30, py + 174, {
          size: 124, weight: 500, color: C.fg, alpha: parisA, ls: -4,
        });
        underline(ctx, px + 32, py + 196, 238, {
          color: C.rotate, width: 5, alpha: parisA, progress: p(t, q.paris, 0.5),
        });
      }
    }

    // Donor model arrives and slides in from the right.
    if (donorIn.a > 0) {
      const donorDim = 1 - 0.32 * p(t, q.drop + 0.15, 0.5);
      ctx.save();
      ctx.globalAlpha = donorIn.a * donorDim;
      ctx.translate(donorIn.dx, donorIn.dy);
      card(ctx, dx, ay, dw, dh, {
        fill: C.surface, stroke: 'rgba(205,214,244,0.18)', lw: 1.8, r: 24,
        accent: C.modelB, accentW: 5,
      });
      text(ctx, 'model B', dx + 38, ay + 62, { size: 50, weight: 550, color: C.fg });
      text(ctx, 'a different team', dx + 38, ay + 106, { size: 38, weight: 400, color: C.muted });
      line(ctx, dx + 38, ay + 132, dx + dw - 38, ay + 132, { color: C.border, width: 1.4, rough: 0 });

      const franceA = p(t, q.france - 0.08, 0.55);
      text(ctx, 'France', dx + 40, ay + 216, {
        size: 60, weight: 500, color: C.fg, alpha: franceA,
      });
      text(ctx, 'its internal numbers', dx + 40, ay + 262, {
        size: 38, weight: 400, color: C.muted, alpha: franceA,
      });
      // A quiet constellation behind the key.
      if (franceA > 0) {
        const pts = [[dx + 410, ay + 186], [dx + 458, ay + 210], [dx + 494, ay + 174], [dx + 438, ay + 156]];
        ctx.strokeStyle = C.line;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = donorIn.a * donorDim * franceA * 0.7;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        pts.forEach(([x, y], i) => {
          ctx.beginPath();
          ctx.arc(x, y, i === 1 ? 6 : 4, 0, Math.PI * 2);
          ctx.fillStyle = i === 1 ? C.modelB : C.muted;
          ctx.fill();
        });
        ctx.globalAlpha = donorIn.a * donorDim;
      }

      const keyA = p(t, q.numbers + 0.05, 0.6);
      const turnA = p(t, q.turn - 0.05, 0.75);
      const keyGone = 1 - p(t, q.drop, 0.26);
      const rot = -0.20 * Math.sin(Math.min(1, turnA) * Math.PI) - 0.03 * turnA;
      const kx = dx + 40;
      const ky = ay + 330;
      if (keyA > 0) {
        ctx.save();
        ctx.globalAlpha = keyA * keyGone;
        keyRow(ctx, kx, ky, 360, 96, { rot, alpha: keyA * keyGone });
        ctx.restore();
        if (turnA > 0 && keyGone > 0.001) {
          rotationGlyph(ctx, kx + 180, ky - 62, 36, {
            alpha: turnA * 0.9 * keyGone, color: C.rotate, progress: turnA, start: -0.8, end: 1.7,
          });
        }
      }
      ctx.restore();
    }

    // The key travels into the first model, landing where "Germany" was.
    const travel = p(t, q.drop - 0.02, 0.82);
    const landed = p(t, q.where - 0.02, 0.45);
    if (travel > 0 && travel < 0.999) {
      const promptW = measure(ctx, 'The capital of ', ps, 400) + measure(ctx, 'Germany', ps, 550);
      const tx = ax + 40 + promptW - 30;
      const ty = py + 34;
      const sx = dx + 40;
      const sy = ay + 330;
      const cx = (sx + tx) / 2;
      const cy = Math.min(sy, ty) - 170;
      const u = 1 - travel;
      const bx = u * u * sx + 2 * u * travel * cx + travel * travel * tx;
      const by = u * u * sy + 2 * u * travel * cy + travel * travel * ty;
      // A faint dotted trace of the path.
      ctx.save();
      ctx.globalAlpha = 0.38 * Math.sin(Math.min(1, travel) * Math.PI);
      ctx.strokeStyle = C.rotate;
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(sx + 180, sy + 48);
      ctx.quadraticCurveTo(cx, cy + 48, tx + 100, ty + 20);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      keyRow(ctx, bx, by, 220, 72, { alpha: 1, rot: -0.04, label: 'key', labelAlpha: 1 });
    }

    if (landed > 0) {
      const pw = measure(ctx, 'The capital of ', ps, 400);
      const ww = measure(ctx, 'Germany', ps, 550);
      // The key settles into the word itself.
      const kx = ax + 40 + pw - 8;
      const ky = py - 36;
      ctx.save();
      ctx.globalAlpha = landed;
      ctx.fillStyle = 'rgba(249,226,175,0.20)';
      ctx.beginPath();
      ctx.roundRect(kx, ky, ww + 16, 48, 9);
      ctx.fill();
      ctx.strokeStyle = 'rgba(249,226,175,0.70)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // A small key mark above the word, not on top of the sentence.
      // The key settles into the word itself; the yellow mark carries it.
      ctx.restore();
    }

    // A quiet end mark: the answer changed, nothing else moved.
    const endA = p(t, q.paris + 0.55, 0.5);
    if (endA > 0) {
      text(ctx, 'no weights changed', ax + aw - 38, ay + ah - 30, {
        size: 36, weight: 400, color: C.muted, align: 'right', alpha: endA * 0.8,
      });
    }
  },
};

// ---------------------------------------------------------------- 2. no finetune

const n = {
  noTrain: at('there was no retraining', 4),
  noTune: at('no fine tuning', 4),
  rotation: at('just a rotation', 4),
  number: at('one number to resize', 4),
};

export const nofinetune = {
  id: 'no-finetune',
  title: 'No retraining',
  start: start(4),
  end: start(5),
  draw(ctx, t) {
    const q = n;
    const base = 0.95;
    const chipIn = p(t, q.noTrain - 0.05, 0.5);
    const tuneIn = p(t, q.noTune - 0.05, 0.5);
    const dimNeg = 1 - p(t, q.rotation, 0.35) * 0.55;

    // A large, quiet map frame is already present before the words arrive.
    const mx = 520;
    const my = 306;
    const mw = 540;
    const mh = 500;
    card(ctx, mx, my, mw, mh, {
      fill: C.well, stroke: C.border, lw: 1.6, r: 24, alpha: base * 0.75,
    });
    ctx.save();
    rr(ctx, mx, my, mw, mh, 24);
    ctx.clip();
    ctx.fillStyle = 'rgba(205,214,244,0.09)';
    for (let gx = mx + 34; gx < mx + mw; gx += 54) {
      for (let gy = my + 34; gy < my + mh; gy += 54) {
        ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    // Two absent things, crossed out. One band above the map.
    const chips = [
      { label: 'retraining', x: 700, a: chipIn },
      { label: 'fine-tuning', x: 1080, a: tuneIn },
    ];
    for (const ch of chips) {
      if (ch.a <= 0) continue;
      const tw = measure(ctx, ch.label, 48, 450);
      ctx.save();
      ctx.globalAlpha = ch.a * dimNeg;
      pill(ctx, ch.x, 206, ch.label, {
        size: 48, weight: 450, color: C.muted, bg: C.surface,
        stroke: C.border, padX: 28, padY: 16, align: 'center',
      });
      line(ctx, ch.x - tw / 2 - 26, 206, ch.x + tw / 2 + 26, 206, {
        color: C.wrong, width: 3.4, alpha: ch.a * dimNeg, rough: 0.5,
      });
      ctx.restore();
    }

    // The whole method: a map rotates, then gets one scale.
    const rot = p(t, q.rotation - 0.12, 1.0);
    const scaleIn = p(t, q.number - 0.10, 0.6);
    const cx = 790;
    const cy = 556;
    const size = 374;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.34 * rot);
    ctx.scale(0.94 + 0.06 * scaleIn, 0.94 + 0.06 * scaleIn);
    const pts = [[-118, 44], [-60, 96], [4, 66], [62, 126], [126, 26], [78, -52], [-26, -86], [-104, -30]];
    ctx.strokeStyle = C.line;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.18 + 0.67 * p(t, q.rotation - 0.4, 0.6);
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    const dotA = 0.18 + 0.82 * p(t, q.rotation - 0.45, 0.6);
    pts.forEach(([x, y], i) => {
      ctx.beginPath();
      ctx.arc(x, y, i === 2 ? 9 : 6, 0, Math.PI * 2);
      ctx.fillStyle = i === 2 ? C.key : C.muted;
      ctx.globalAlpha = dotA * (i === 2 ? 1 : 0.75);
      ctx.fill();
    });
    ctx.restore();

    if (rot > 0) {
      rotationGlyph(ctx, cx, cy, 252, {
        alpha: 0.9, color: C.rotate, progress: rot, start: -1.35, end: 1.45, width: 4,
      });
      text(ctx, 'rotation', 1092, 510, {
        size: 56, weight: 500, color: C.rotate, alpha: p(t, q.rotation + 0.15, 0.5),
      });
      text(ctx, 'R', 1092, 566, {
        size: 40, weight: 400, color: C.muted, alpha: p(t, q.rotation + 0.25, 0.5),
      });
    }

    if (scaleIn > 0) {
      const sx = 1200;
      const sy = 658;
      card(ctx, sx, sy, 386, 212, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: scaleIn,
      });
      text(ctx, 'one scale', sx + 30, sy + 64, {
        size: 48, weight: 550, color: C.fg, alpha: scaleIn,
      });
      text(ctx, 's', sx + 30, sy + 152, {
        size: 76, weight: 500, color: C.key, alpha: scaleIn, ls: -1,
      });
      text(ctx, 'one number', sx + 100, sy + 146, {
        size: 38, weight: 400, color: C.muted, alpha: scaleIn,
      });
      arrow(ctx, cx + 230, cy + 14, sx - 20, sy + 102, {
        color: C.muted, width: 2.4, alpha: scaleIn * 0.7, progress: scaleIn, head: 12,
      });
    }

    const foot = p(t, q.number + 0.55, 0.6);
    if (foot > 0) {
      text(ctx, 'no training involved', 960, 946, {
        size: 40, weight: 400, color: C.muted, align: 'center', alpha: foot * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 3. twelve models

const tw = {
  models: at('twelve models', 5),
  families: at('eight different families', 5),
  result: at('four times out of ten', 5),
};

export const twelve = {
  id: 'twelve-models',
  title: '12 models, 8 families',
  start: start(5),
  end: start(6),
  draw(ctx, t) {
    const q = tw;
    const base = p(t, 0.25, 0.6);
    const nModels = p(t, q.models - 0.1, 0.7);
    const nFam = p(t, q.families - 0.1, 0.6);
    const res = p(t, q.result - 0.1, 0.7);

    // Eight family columns. Ghost cards first, empty.
    const cols = 8;
    const gap = 22;
    const cw = 158;
    const totalW = cols * cw + (cols - 1) * gap;
    const x0 = (W - totalW) / 2;
    const y0 = 214;
    const ch = 188;
    const counts = [2, 1, 2, 1, 1, 2, 1, 2];
    let modelIndex = 0;
    for (let i = 0; i < cols; i++) {
      const x = x0 + i * (cw + gap);
      card(ctx, x, y0, cw, ch, {
        fill: 'rgba(49,50,68,0.50)', stroke: C.border, lw: 1.4, r: 16,
        dash: nModels < 0.9 ? [7, 7] : null, alpha: base * 0.8,
      });
      text(ctx, String(i + 1).padStart(2, '0'), x + 22, y0 + 40, {
        size: 36, weight: 400, color: C.dim, alpha: base * 0.7,
      });
      for (let k = 0; k < counts[i]; k++) {
        const show = clamp(nModels * 12 - modelIndex);
        if (show > 0) {
          const mx = x + cw / 2 + (counts[i] === 2 ? (k === 0 ? -30 : 30) : 0);
          const my = y0 + ch / 2 + 22;
          card(ctx, mx - 24, my - 24, 48, 48, {
            fill: k === 0 ? C.surface2 : C.surface, stroke: C.borderStrong,
            lw: 1.2, r: 8, alpha: show,
          });
          ctx.fillStyle = k === 0 ? C.modelA : C.muted;
          ctx.globalAlpha = show;
          ctx.beginPath();
          ctx.arc(mx, my, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        modelIndex++;
      }
    }

    // One summary line under the families, not two corner labels.
    const sumIn = Math.min(nModels, nFam);
    if (sumIn > 0) {
      text(ctx, '12 models  ·  8 families', 960, 510, {
        size: 56, weight: 500, color: C.fg, align: 'center', alpha: sumIn, ls: -0.5,
      });
    }

    // 10 trials, 4 land.
    if (res > 0) {
      const rowY = 600;
      const sq = 54;
      const sg = 18;
      const rowW = 10 * sq + 9 * sg;
      const rx = 684;
      for (let i = 0; i < 10; i++) {
        const on = i < 4;
        const a = clamp(res * 12 - i) * (on ? 1 : 0.55);
        card(ctx, rx + i * (sq + sg), rowY, sq, sq, {
          fill: on ? C.key : C.surface, stroke: on ? C.key : C.border, lw: 1.4, r: 8, alpha: a,
        });
        if (on) {
          ctx.fillStyle = C.bg;
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.arc(rx + i * (sq + sg) + sq / 2, rowY + sq / 2, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
      text(ctx, '4 in 10', rx + rowW + 56, rowY + 52, {
        size: 86, weight: 550, color: C.fg, alpha: res, ls: -2,
      });
      text(ctx, 'worked', rx + rowW + 58, rowY + 94, {
        size: 36, weight: 400, color: C.muted, alpha: res * 0.9,
      });
    }

    const same = p(t, q.models + 1.0, 0.5);
    if (same > 0) {
      text(ctx, 'the same test, across labs', 960, 862, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: same * 0.85,
      });
    }
  },
};

// ---------------------------------------------------------------- 4. the name

const nm = {
  name: at("they call it plato's key", 6),
  word2vec: at('word2vec did a decade ago', 6),
  crispr: at('crispr for ai models', 6),
};

export const name = {
  id: 'name',
  title: "Plato's Key",
  start: start(6),
  end: start(7),
  draw(ctx, t) {
    const q = nm;
    const keyIn = p(t, q.name - 0.15, 0.65);
    const titleIn = p(t, q.name + 0.05, 0.7);
    const wIn = p(t, q.word2vec - 0.12, 0.6);
    const cIn = p(t, q.crispr - 0.12, 0.6);
    const attr = p(t, q.word2vec + 0.5, 0.6);

    // One anchor: the key itself, with the name attached to it.
    ctx.save();
    ctx.globalAlpha = keyIn;
    ctx.translate(590, 480);
    ctx.rotate(-0.10 + 0.10 * keyIn);
    icon(ctx, 'key', -140, -140, 280, { color: C.key, width: 3.2, alpha: keyIn });
    ctx.restore();

    text(ctx, "Plato's Key", 820, 470, {
      size: 112, weight: 500, color: C.fg, alpha: titleIn, ls: -4,
    });
    line(ctx, 820, 516, 1520, 516, { color: C.border, width: 1.6, alpha: titleIn, rough: 0 });

    // Two comparisons, stacked in one reading column.
    const rows = [
      { text: 'like word2vec, 2013', sub: 'a door for beginners', a: wIn, y: 626 },
      { text: 'like CRISPR, for models', sub: 'a way into the black box', a: cIn, y: 752 },
    ];
    for (const row of rows) {
      if (row.a <= 0) continue;
      text(ctx, row.text, 820, row.y, {
        size: 54, weight: 500, color: C.fg, alpha: row.a,
      });
      text(ctx, row.sub, 820, row.y + 48, {
        size: 38, weight: 400, color: C.muted, alpha: row.a * 0.9,
      });
    }

    if (attr > 0) {
      text(ctx, "one researcher's comparison", 820, 902, {
        size: 36, weight: 400, color: C.dim, alpha: attr * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 5. roadmap

const rd = {
  intro: at('in this video', 7),
  how: at('how it works', 7),
  why: at('why four out of ten', 7),
  hidden: at('knows but can\'t say', 7),
  claims: at('which of the big claims', 7),
};

export const roadmap = {
  id: 'roadmap',
  title: 'What we will see',
  start: start(7),
  end: start(8),
  draw(ctx, t) {
    const q = rd;
    const base = p(t, 0.25, 0.6);
    const all = p(t, q.intro - 0.08, 0.65);
    const items = [
      { label: 'how it works', cue: q.how, n: 1 },
      { label: 'why 4 in 10 is good', cue: q.why, n: 2 },
      { label: 'known, but unsaid', cue: q.hidden, n: 3 },
      { label: 'the big claims', cue: q.claims, n: 4 },
    ];
    const x = 440;
    const y0 = 276;
    const rowh = 176;

    for (let i = 0; i < 4; i++) {
      const it = items[i];
      const y = y0 + i * rowh;
      const a = all;
      const focus = p(t, it.cue - 0.06, 0.5);
      // Ghost geometry before the list is named.
      numberedChip(ctx, x, y, i + 1, {
        color: a > 0 ? C.mauve : C.surface2, size: 62, alpha: base * 0.8,
      });
      line(ctx, x + 64, y + 2, 1490, y + 2, {
        color: C.border, width: 1.4, alpha: base * 0.7, rough: 0,
      });
      if (a > 0) {
        const qIn = clamp(a * 1.6 - i * 0.15);
        text(ctx, it.label, x + 108, y + 36, {
          size: 62, weight: 500, color: focus > 0.2 ? C.fg : C.muted,
          alpha: qIn * (focus > 0.2 ? 1 : 0.72), ls: -1,
        });
        const tw = measure(ctx, it.label, 62, 500, undefined, -1);
        underline(ctx, x + 108, y + 58, tw + 10, {
          color: C.key, width: 3.2, alpha: focus * 0.9, progress: focus,
        });
      } else {
        // Empty label skeleton, geometry only.
        card(ctx, x + 108, y + 8, 320 + i * 60, 26, {
          fill: C.surface2, stroke: null, r: 6, alpha: 0.14,
        });
      }
    }

    // A single rule anchors the list; no title.
    line(ctx, x, 214, 1490, 214, { color: C.border, width: 2, alpha: base * 0.9, rough: 0 });
  },
};
