import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, hbar, bracket, dotGrid, numberedChip,
} from '../kit.js';
import {
  modelCard, keyChip, headProfile, thoughtBubble, rotationGlyph,
} from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 25a. third result

const tr = {
  third: at('the third result is the strangest', 29),
  knows: at('what an ai knows', 29),
  say: at("can't say", 29),
};

export const third = {
  id: 'third-result',
  title: 'The third result',
  start: start(29),
  end: start(30),
  draw(ctx, t) {
    const q = tr;
    const base = p(t, 0.25, 0.6);
    const thirdA = p(t, q.third - 0.10, 0.5);
    const knowsA = p(t, q.knows - 0.10, 0.6);
    const sayA = p(t, q.say - 0.35, 0.6);

    // A big 3, with the two halves of the result attached.
    card(ctx, 250, 300, 440, 460, {
      fill: 'rgba(24,24,37,0.32)', stroke: C.border, lw: 1.6, r: 28,
      dash: [9, 9], alpha: base * 0.55,
    });
    ctx.save();
    ctx.globalAlpha = base * 0.6;
    ctx.strokeStyle = C.border;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.arc(470, 530, 180, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    if (thirdA > 0) {
      text(ctx, '3', 470, 620, {
        size: 240, weight: 500, color: C.fg, align: 'center', alpha: thirdA, ls: -10,
      });
    }
    line(ctx, 720, 330, 720, 760, { color: C.border, width: 1.6, alpha: base * 0.8, rough: 0 });
    card(ctx, 760, 360, 780, 420, {
      fill: 'rgba(49,50,68,0.18)', stroke: C.border, lw: 1.3, r: 20,
      dash: [8, 8], alpha: base * 0.45,
    });

    if (knowsA > 0) {
      text(ctx, 'knows it', 800, 470, {
        size: 64, weight: 500, color: C.fg, alpha: knowsA, ls: -1,
      });
      text(ctx, 'inside the model', 800, 530, {
        size: 40, weight: 400, color: C.muted, alpha: knowsA * 0.9,
      });
    }
    if (sayA > 0) {
      text(ctx, "can't say it", 800, 680, {
        size: 64, weight: 500, color: C.wrong, alpha: sayA, ls: -1,
      });
      text(ctx, 'the next word never comes', 800, 740, {
        size: 40, weight: 400, color: C.muted, alpha: sayA * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 25b. tip of tongue

const tp = {
  tongue: at('tip of your tongue', 30),
  know: at('you know it', 30),
  reach: at("you can't reach it", 30),
};

export const tip = {
  id: 'tip-of-tongue',
  title: 'Tip of the tongue',
  start: start(30),
  end: start(31),
  draw(ctx, t) {
    const q = tp;
    const base = p(t, 0.25, 0.6);
    const bubbleA = p(t, q.tongue - 0.10, 0.6);
    const knowA = p(t, q.know - 0.10, 0.6);
    const reachA = p(t, q.reach - 0.35, 0.6);

    headProfile(ctx, 470, 700, 2.65, {
      color: C.fg, alpha: base * 0.9,
    });
    if (bubbleA < 0.05) {
      card(ctx, 820, 330, 540, 240, {
        fill: 'rgba(49,50,68,0.30)', stroke: C.border, lw: 1.4, r: 30,
        dash: [8, 8], alpha: base * 0.5,
      });
    }

    if (bubbleA > 0) {
      thoughtBubble(ctx, 820, 330, 540, 240, {
        label: '...', alpha: bubbleA, fill: C.surface, stroke: C.borderStrong,
      });
      // The word sits at the edge, out of reach.
      card(ctx, 1440, 402, 250, 96, {
        fill: C.surface, stroke: 'rgba(249,226,175,0.45)', lw: 1.6, r: 16, alpha: bubbleA,
      });
      text(ctx, 'a name', 1565, 464, {
        size: 46, weight: 550, color: C.key, align: 'center', alpha: bubbleA,
      });
      // a dashed reach that stops short
      line(ctx, 1360, 450, 1420, 450, {
        color: C.faint, width: 2, alpha: bubbleA * 0.7, dash: [6, 8], rough: 0,
      });
    }

    if (knowA > 0) {
      text(ctx, 'you know it', 820, 700, {
        size: 52, weight: 500, color: C.fg, alpha: knowA,
      });
    }
    if (reachA > 0) {
      text(ctx, "you can't reach it", 820, 780, {
        size: 52, weight: 500, color: C.wrong, alpha: reachA,
      });
    }
  },
};

// ---------------------------------------------------------------- 26a. inside

const ins = {
  models: at('models do this too', 31),
  google: at('google and the technion', 31),
  three: at('three open models', 31),
  forty: at('forty percent more', 31),
  say: at('than they ever say out loud', 31),
  rank: at('ranked the right answer first', 31),
  tries: at('thousand tries', 31),
};

export const inside = {
  id: 'more-inside',
  title: 'More inside than said',
  start: start(31),
  end: start(32),
  draw(ctx, t) {
    const q = ins;
    const base = p(t, 0.25, 0.6);
    const google = p(t, q.google - 0.10, 0.6);
    const three = p(t, q.three - 0.10, 0.6);
    const forty = p(t, q.forty - 0.10, 0.8);
    const say = p(t, q.say - 0.10, 0.6);
    const rank = p(t, q.rank - 0.10, 0.6);
    const tries = p(t, q.tries - 0.55, 0.6);

    // The model box.
    card(ctx, 300, 300, 800, 540, {
      fill: C.surface, stroke: 'rgba(205,214,244,0.20)', lw: 1.8, r: 24, alpha: base * 0.9,
    });
    text(ctx, 'model', 340, 366, {
      size: 44, weight: 500, color: C.fg, alpha: base * 0.9,
    });
    // A quiet interior grid, so the model is not a blank box before the bars.
    ctx.save();
    ctx.globalAlpha = base * 0.5;
    ctx.fillStyle = C.current;
    for (let yy = 410; yy <= 640; yy += 38) {
      for (let xx = 360; xx <= 1040; xx += 38) {
        ctx.beginPath(); ctx.arc(xx, yy, 1.8, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
    text(ctx, 'three open models', 1060, 352, {
      size: 38, weight: 400, color: C.muted, align: 'right', alpha: three,
    });

    // Relative bars inside the box.
    if (forty > 0) {
      text(ctx, 'said', 444, 480, {
        size: 38, weight: 400, color: C.muted, align: 'right', alpha: say > 0 ? say : forty,
      });
      rr(ctx, 470, 446, 400, 46, 6);
      ctx.fillStyle = C.modelA; ctx.globalAlpha = forty; ctx.fill(); ctx.globalAlpha = 1;

      text(ctx, 'stored', 444, 590, {
        size: 38, weight: 400, color: C.muted, align: 'right', alpha: forty,
      });
      rr(ctx, 470, 556, 560, 46, 6);
      ctx.fillStyle = C.key; ctx.globalAlpha = forty; ctx.fill(); ctx.globalAlpha = 1;

      text(ctx, '≈ 40% more inside', 1040, 420, {
        size: 48, weight: 550, color: C.key, align: 'right', alpha: forty, ls: -1,
      });
    }

    // Extreme case.
    if (rank > 0) {
      card(ctx, 1180, 380, 470, 340, {
        fill: C.well, stroke: C.border, lw: 1.6, r: 20, alpha: rank,
      });
      text(ctx, 'ranked #1 inside', 1218, 470, {
        size: 44, weight: 500, color: C.fg, alpha: rank,
      });
      icon(ctx, 'check', 1218, 500, 40, { color: C.rotate, alpha: rank, width: 3.8 });
      text(ctx, 'the right answer', 1278, 530, {
        size: 40, weight: 500, color: C.rotate, alpha: rank,
      });
      if (tries > 0) {
        text(ctx, '0 / 1,000', 1218, 650, {
          size: 56, weight: 550, color: C.wrong, alpha: tries, ls: -2,
        });
        text(ctx, 'answers produced', 1218, 692, {
          size: 36, weight: 400, color: C.muted, alpha: tries * 0.9,
        });
      }
    }

    // Attribution.
    if (google > 0) {
      text(ctx, 'Google · Technion · 2025', 960, 232, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: google * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 26b. dark memories

const dk = {
  dark: at('dark memories', 32),
  recall: at('stores but fails to recall', 32),
};

export const dark = {
  id: 'dark-memories',
  title: 'Dark memories',
  start: start(32),
  end: start(33),
  draw(ctx, t) {
    const q = dk;
    const base = p(t, 0.25, 0.6);
    const darkA = p(t, q.dark - 0.10, 0.7);
    const recall = p(t, q.recall - 0.10, 0.6);

    // A deep well with facts still inside.
    card(ctx, 560, 310, 800, 380, {
      fill: C.well, stroke: C.border, lw: 1.8, r: 26, alpha: base * 0.85,
    });
    ctx.save();
    rr(ctx, 560, 310, 800, 380, 26);
    ctx.clip();
    ctx.fillStyle = 'rgba(17,17,27,0.65)';
    ctx.fillRect(560, 310, 800, 380);
    for (let i = 0; i < 9; i++) {
      const x = 610 + i * 78;
      const h = 90 + ((i * 37) % 60);
      const a = clamp(darkA * 10 - i);
      ctx.fillStyle = C.key;
      ctx.globalAlpha = a * 0.8;
      ctx.beginPath();
      ctx.roundRect(x, 640 - h, 28, h, 6);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (darkA < 0.05) {
      // Empty key slots before the memories are named.
      for (let i = 0; i < 9; i++) {
        card(ctx, 610 + i * 78, 560, 28, 80, {
          fill: 'rgba(49,50,68,0.35)', stroke: C.border, lw: 1, r: 6,
          dash: [5, 5], alpha: base * 0.35,
        });
      }
    }
    // A lid, half open.
    ctx.fillStyle = C.surface2;
    ctx.globalAlpha = 0.8 * base;
    ctx.fillRect(560, 310, 800, 28);
    ctx.globalAlpha = 1;
    ctx.restore();

    icon(ctx, 'lock', 900, 330, 44, { color: C.key, alpha: base, width: 3.4 });

    if (darkA > 0) {
      text(ctx, 'dark memories', 960, 800, {
        size: 64, weight: 500, color: C.fg, align: 'center', alpha: darkA, ls: -1,
      });
    }
    if (recall > 0) {
      text(ctx, 'stored, but not recalled', 960, 866, {
        size: 44, weight: 400, color: C.muted, align: 'center', alpha: recall,
      });
    }
  },
};

// ---------------------------------------------------------------- 27. stored

const st = {
  count: at('two thousand six hundred facts', 33),
  wrong: at('one model got wrong', 33),
  half: at('more than half', 33),
  percent: at('fifty six percent', 33),
  stored: at('really stored', 33),
  probes: at('few examples', 33),
};

export const stored = {
  id: 'stored',
  title: '56% still stored',
  start: start(33),
  end: start(34),
  draw(ctx, t) {
    const q = st;
    const base = p(t, 0.25, 0.6);
    const count = p(t, q.count - 1.20, 0.7);
    const wrong = p(t, q.wrong - 0.10, 0.6);
    const half = p(t, q.half - 0.10, 0.8);
    const percent = p(t, q.percent - 0.10, 0.6);
    const really = p(t, q.stored - 0.10, 0.6);
    const probes = p(t, q.probes - 0.10, 0.7);

    // Count.
    if (count > 0) {
      text(ctx, '2,600', 250, 430, {
        size: 110, weight: 550, color: C.fg, alpha: count, ls: -5,
      });
      text(ctx, 'facts', 256, 486, {
        size: 40, weight: 400, color: C.muted, alpha: count * 0.9,
      });
    }
    if (wrong > 0) {
      text(ctx, 'one model got wrong, the other right', 250, 570, {
        size: 38, weight: 400, color: C.muted, alpha: wrong * 0.9,
      });
    }

    // 100 dots, 56 stored.
    const gx = 1000;
    const gy = 300;
    if (half < 0.05) {
      dotGrid(ctx, gx, gy, 10, 10, {
        gap: 38, r: 5.5, color: C.surface2, alpha: base * 0.55,
        lit: -1, progress: 1,
      });
    }
    dotGrid(ctx, gx, gy, 10, 10, {
      gap: 38, r: 5.5, color: C.current, alpha: base,
      lit: 56, litColor: C.key, progress: half,
    });
    if (percent > 0) {
      text(ctx, '56%', 1182, 740, {
        size: 64, weight: 550, color: C.key, align: 'center', alpha: percent, ls: -2,
      });
    }
    if (really > 0) {
      text(ctx, 'really stored', 1182, 794, {
        size: 42, weight: 500, color: C.fg, align: 'center', alpha: really,
      });
    }

    // Three probes.
    const cards = [
      { x: 280, label: 'few examples' },
      { x: 740, label: 'reworded' },
      { x: 1200, label: 'top 50' },
    ];
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const a = clamp(probes * 4 - i * 0.2);
      if (a <= 0) continue;
      card(ctx, c.x, 856, 400, 130, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 16, alpha: a,
        accent: i === 0 ? C.key : i === 1 ? C.modelA : C.modelB, accentW: 3,
      });
      text(ctx, c.label, c.x + 32, 930, {
        size: 40, weight: 500, color: C.fg, alpha: a,
      });
    }
  },
};

// ---------------------------------------------------------------- 28. recover

const rc = {
  swapped: at('swapped in the rotated key', 34),
  eighteen: at('eighteen percent', 34),
  hidden: at('hidden facts', 34),
  weights: at('changing any weights', 34),
  control: at('best control', 34),
  one: at('one point one percent', 34),
};

export const recover = {
  id: 'recover',
  title: '18% recovered',
  start: start(34),
  end: start(35),
  draw(ctx, t) {
    const q = rc;
    const base = p(t, 0.25, 0.6);
    const swapped = p(t, q.swapped - 0.10, 0.6);
    const eighteen = p(t, q.eighteen - 0.10, 0.6);
    const weights = p(t, q.weights - 0.10, 0.6);
    const control = p(t, q.control - 0.10, 0.6);
    const one = p(t, q.one - 0.55, 0.6);

    text(ctx, 'hidden facts recovered', 560, 300, {
      size: 44, weight: 500, color: C.fg, alpha: base * 0.9,
    });

    const bx = 560;
    const bw = 900;
    if (swapped < 0.05) {
      card(ctx, bx, 400, bw, 76, { fill: 'rgba(205,214,244,0.045)', r: 8, alpha: base, stroke: null });
      card(ctx, bx, 580, bw, 76, { fill: 'rgba(205,214,244,0.045)', r: 8, alpha: base, stroke: null });
    }
    hbar(ctx, bx, 400, bw, 76, 0.18, {
      color: C.key, alpha: swapped, r: 8, label: 'rotated key', labelSize: 44,
      baseline: false,
    });
    if (eighteen > 0) {
      text(ctx, '18%', bx + bw * 0.18 + 24, 456, {
        size: 62, weight: 550, color: C.key, alpha: eighteen, ls: -2,
      });
    }
    hbar(ctx, bx, 580, bw, 76, 0.011, {
      color: C.wrong, alpha: control, r: 8, label: 'best control', labelSize: 44,
      baseline: false,
    });
    if (one > 0) {
      text(ctx, '1.1%', bx + bw * 0.011 + 24, 636, {
        size: 56, weight: 550, color: C.wrong, alpha: one, ls: -2,
      });
    }
    if (weights > 0) {
      text(ctx, 'no weights changed', 960, 820, {
        size: 44, weight: 400, color: C.muted, align: 'center', alpha: weights,
      });
    }
  },
};
