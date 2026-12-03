import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, vectorStrip, numberedChip, bracket,
} from '../kit.js';
import { modelCard, keyChip, plainTextWindow, rotationGlyph } from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 43. plain text

const pt = {
  worry: at('that worries people', 49),
  plain: at('think out loud in plain text', 49),
  labs: at('anthropic openai google deepmind', 49),
  fragile: at('fragile opportunity', 49),
  notes: at('models start passing notes', 49),
  numbers: at('numbers that no human can read', 49),
};

export const plaintext = {
  id: 'plain-text',
  title: 'A fragile window',
  start: start(49),
  end: start(50),
  draw(ctx, t) {
    const q = pt;
    const base = p(t, 0.25, 0.6);
    const windowA = p(t, q.worry - 0.05, 0.6);
    const plain = p(t, q.plain - 0.10, 0.6);
    const labs = p(t, q.labs - 0.10, 0.6);
    const fragile = p(t, q.fragile - 0.10, 0.6);
    const notes = p(t, q.notes - 0.10, 0.8);
    const numbers = p(t, q.numbers - 0.55, 0.6);

    // Two models at the edges.
    card(ctx, 120, 390, 300, 200, {
      fill: C.surface, stroke: C.border, lw: 1.5, r: 20, alpha: base * 0.8,
      accent: C.modelA, accentW: 3,
    });
    card(ctx, 1500, 390, 300, 200, {
      fill: C.surface, stroke: C.border, lw: 1.5, r: 20, alpha: base * 0.8,
      accent: C.modelB, accentW: 3,
    });
    icon(ctx, 'chip', 148, 418, 38, { color: C.modelA, alpha: base, width: 3 });
    text(ctx, 'model A', 198, 456, { size: 38, weight: 500, color: C.fg, alpha: base });
    icon(ctx, 'chip', 1528, 418, 38, { color: C.modelB, alpha: base, width: 3 });
    text(ctx, 'model B', 1578, 456, { size: 38, weight: 500, color: C.fg, alpha: base });

    // The readable window.
    if (windowA < 0.05) {
      card(ctx, 520, 270, 880, 440, {
        fill: 'rgba(24,24,37,0.35)', stroke: C.border, lw: 1.4, r: 14,
        dash: [8, 8], alpha: base * 0.55,
      });
      for (let i = 0; i < 5; i++) {
        line(ctx, 552, 360 + i * 46, 552 + 300 + i * 60, 360 + i * 46, {
          color: C.surface2, width: 10, alpha: base * 0.35, rough: 0,
        });
      }
    }
    if (windowA > 0) {
      plainTextWindow(ctx, 520, 270, 880, 440, {
        alpha: windowA, lines: 6, color: C.fg,
      });
      text(ctx, 'plain text', 960, 750, {
        size: 44, weight: 500, color: C.fg, align: 'center', alpha: plain * (1 - numbers),
      });
      text(ctx, 'we can read this', 960, 806, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: plain * (1 - numbers) * 0.9,
      });
    }

    if (labs > 0) {
      text(ctx, 'Anthropic · OpenAI · Google DeepMind', 960, 930, {
        size: 36, weight: 400, color: C.dim, align: 'center', alpha: labs * 0.9,
      });
    }

    // Numeric notes cross the window.
    if (notes > 0) {
      for (let i = 0; i < 8; i++) {
        const u = (i / 8 + t * 0.05) % 1;
        const x = lerp(420, 1500, u);
        const y = 430 + Math.sin(i * 1.7 + t * 0.9) * 52;
        vectorStrip(ctx, x - 9, y - 26, 18, 52, {
          color: C.key, alpha: notes * 0.75, seed: i + 2, cells: 6,
        });
      }
    }

    if (fragile > 0) {
      text(ctx, 'a fragile window', 960, 870, {
        size: 50, weight: 500, color: C.key, align: 'center', alpha: fragile,
      });
    }
    if (numbers > 0) {
      ctx.save();
      ctx.globalAlpha = numbers * 0.82;
      ctx.fillStyle = C.bg;
      ctx.fillRect(520, 270, 880, 440);
      ctx.restore();
      for (let i = 0; i < 6; i++) {
        for (let k = 0; k < 10; k++) {
          ctx.fillStyle = C.key;
          ctx.globalAlpha = numbers * (0.25 + ((i * 13 + k * 7) % 10) / 14);
          ctx.beginPath();
          ctx.roundRect(600 + k * 62, 360 + i * 46, 36, 24, 4);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      text(ctx, 'no human can read this', 960, 760, {
        size: 40, weight: 500, color: C.wrong, align: 'center', alpha: numbers,
      });
    }
  },
};

// ---------------------------------------------------------------- 44. not this

const nt = {
  not: at("plato's key doesn't do this", 50),
  easy: at('translating between models is easy', 50),
  nobody: at('nobody knows yet', 50),
  built: at('what gets built on top', 50),
};

export const notthis = {
  id: 'not-this',
  title: 'Not this',
  start: start(50),
  end: start(51),
  draw(ctx, t) {
    const q = nt;
    const base = p(t, 0.25, 0.6);
    const not = p(t, q.not - 0.10, 0.6);
    const easy = p(t, q.easy - 0.10, 0.6);
    const nobody = p(t, q.nobody - 0.10, 0.6);
    const built = p(t, q.built - 0.10, 0.6);

    // A crossed-out Neuralese label at the top.
    if (not > 0) {
      pill(ctx, 960, 250, 'Neuralese', {
        size: 40, weight: 500, color: C.muted, bg: C.surface,
        stroke: C.border, padX: 24, padY: 12, align: 'center', alpha: not,
      });
      line(ctx, 790, 250, 1130, 250, { color: C.wrong, width: 3.4, alpha: not, rough: 0.5 });
      icon(ctx, 'cross', 1140, 230, 36, { color: C.wrong, alpha: not, width: 3.4 });
      text(ctx, "Plato's Key doesn't do this", 960, 334, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: not * 0.9,
      });
    }

    // The key and the unknown.
    if (easy < 0.05) {
      icon(ctx, 'key', 540, 470, 160, { color: C.surface2, alpha: base * 0.5, width: 3.4 });
    }
    ctx.save();
    ctx.globalAlpha = easy;
    icon(ctx, 'key', 540, 470, 160, { color: C.key, width: 3.4 });
    ctx.restore();
    if (easy > 0) {
      text(ctx, 'translation is easy', 700, 700, {
        size: 48, weight: 500, color: C.rotate, align: 'center', alpha: easy,
      });
    }

    if (nobody > 0) {
      text(ctx, '?', 1220, 650, {
        size: 180, weight: 500, color: C.claim, align: 'center', alpha: nobody, ls: -6,
      });
    }
    if (built > 0) {
      text(ctx, 'what gets built?', 1220, 760, {
        size: 44, weight: 400, color: C.claim, align: 'center', alpha: built,
      });
      text(ctx, 'nobody knows yet', 1220, 820, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: built * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 45. next word2vec?

const nx = {
  next: at("so is plato's key the next word two vec", 51),
  notYet: at('not yet', 52),
  predictions: at('still predictions', 52),
  proven: at("what's proven is smaller", 52),
};

const pv = {
  teams: at('two models built by different teams', 52),
  rotation: at('one rotation', 52),
  holds: at('if that holds for reasoning', 52),
  changes: at('changes how these systems get built', 52),
  ifnot: at("if it doesn't", 52),
  clean: at('clean result', 52),
  lookup: at('how models look things up', 52),
};

export const next = {
  id: 'next-word2vec',
  title: 'The next word2vec?',
  start: start(51),
  end: start(53),
  draw(ctx, t) {
    const q = nx;
    const base = p(t, 0.25, 0.6);
    const next = p(t, q.next - 0.10, 0.6);
    const notYet = p(t, q.notYet - 0.10, 0.6);
    const preds = p(t, q.predictions - 0.10, 0.6);
    const proven = p(t, q.proven - 0.10, 0.7);
    const topA = 1 - p(t, q.proven - 0.55, 0.45);

    // The question and the verdict, while they are the focus.
    if (topA > 0.01) {
      ctx.save();
      ctx.globalAlpha *= topA;
      text(ctx, 'is it the next word2vec?', 960, 330, {
        size: 70, weight: 500, color: C.fg, align: 'center', alpha: next, ls: -2,
      });
      if (notYet < 0.05) {
        card(ctx, 750, 434, 420, 112, {
          fill: 'rgba(49,50,68,0.25)', stroke: C.border, lw: 1.4, r: 12,
          dash: [8, 8], alpha: base * 0.55,
        });
      }
      if (notYet > 0) {
        ctx.save();
        ctx.globalAlpha *= notYet;
        ctx.translate(960, 490);
        ctx.rotate(-0.03);
        ctx.strokeStyle = C.wrong;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(-210, -56, 420, 112, 12);
        ctx.stroke();
        ctx.restore();
        text(ctx, 'not yet', 960, 528, {
          size: 82, weight: 550, color: C.wrong, align: 'center', alpha: notYet, ls: -2,
        });
      }
      if (preds > 0) {
        const chips = ['foothold', 'control', 'door'];
        let total = 0;
        const widths = chips.map((label) => measure(ctx, label, 38, 500) + 42);
        total = widths.reduce((a, b) => a + b, 0) + 20 * (chips.length - 1);
        let xx = 960 - total / 2;
        for (let i = 0; i < chips.length; i++) {
          pill(ctx, xx + widths[i] / 2, 690, chips[i], {
            size: 38, weight: 500, color: C.claim, bg: C.surface,
            stroke: C.border, padX: 20, padY: 10, align: 'center', alpha: preds,
          });
          xx += widths[i] + 20;
        }
        text(ctx, 'still predictions', 960, 760, {
          size: 40, weight: 400, color: C.muted, align: 'center', alpha: preds * 0.9,
        });
      }
      ctx.restore();
    }

    // The smaller, solid result takes over.
    if (proven > 0) {
      text(ctx, "what's proven is smaller", 960, 206, {
        size: 46, weight: 500, color: C.fg, align: 'center', alpha: proven, ls: -0.5,
      });

      const teams = p(t, pv.teams - 0.10, 0.6);
      const rot = p(t, pv.rotation - 0.10, 0.6);
      const holds = p(t, pv.holds - 0.10, 0.6);
      const changes = p(t, pv.changes - 0.10, 0.6);
      const ifnot = p(t, pv.ifnot - 0.10, 0.6);
      const clean = p(t, pv.clean - 0.10, 0.6);

      const cards = [
        { x: 220, y: 280, label: 'model A', c: C.modelA },
        { x: 1260, y: 280, label: 'model B', c: C.modelB },
      ];
      for (const c of cards) {
        card(ctx, c.x, c.y, 440, 190, {
          fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: teams,
          accent: c.c, accentW: 4,
        });
        icon(ctx, 'chip', c.x + 26, c.y + 26, 38, { color: c.c, alpha: teams, width: 3.2 });
        text(ctx, c.label, c.x + 82, c.y + 60, {
          size: 40, weight: 500, color: C.fg, alpha: teams,
        });
        text(ctx, 'different data', c.x + 82, c.y + 106, {
          size: 36, weight: 400, color: C.muted, alpha: teams * 0.85,
        });
      }

      if (rot > 0) {
        rotationGlyph(ctx, 960, 376, 82, {
          color: C.rotate, alpha: rot, progress: rot, start: -1.3, end: 1.5, width: 4,
        });
        text(ctx, 'one rotation', 960, 500, {
          size: 46, weight: 500, color: C.rotate, align: 'center', alpha: rot,
        });
        text(ctx, 'different teams · different data', 960, 548, {
          size: 38, weight: 400, color: C.muted, align: 'center', alpha: rot * 0.9,
        });
      }

      const forks = [
        {
          x: 220, y: 640, a: holds, head: 'if it holds', c: C.rotate,
        },
        {
          x: 1050, y: 640, a: ifnot, head: 'if not', c: C.muted,
        },
      ];
      for (const f of forks) {
        card(ctx, f.x, f.y, 650, 220, {
          fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 20,
          dash: f.a < 0.9 ? [7, 7] : null, alpha: base * 0.7,
        });
        if (f.a > 0) {
          text(ctx, f.head, f.x + 34, f.y + 62, {
            size: 42, weight: 500, color: f.c, alpha: f.a,
          });
          if (f.head === 'if it holds') {
            text(ctx, 'changes how we build', f.x + 34, f.y + 128, {
              size: 38, weight: 400, color: C.fg, alpha: changes,
            });
            text(ctx, 'and govern', f.x + 34, f.y + 174, {
              size: 38, weight: 400, color: C.fg, alpha: changes,
            });
          } else {
            text(ctx, 'a clean result', f.x + 34, f.y + 128, {
              size: 38, weight: 400, color: C.fg, alpha: clean,
            });
            text(ctx, 'about how models look things up', f.x + 34, f.y + 174, {
              size: 36, weight: 400, color: C.muted, alpha: p(t, pv.lookup - 0.10, 0.6),
            });
          }
        }
      }
    }
  },
};

// ---------------------------------------------------------------- 47. try it

const ty = {
  find: at('you can find out for yourself', 53),
  models: at('two small open models', 53),
  facts: at('few thousand facts', 53),
  hidden: at('hidden state at the last word', 53),
  fit: at('fit the rotation', 53),
  swap: at('swap it in', 53),
  layers: at('try different layers', 53),
  quarter: at('quarter to a third of the way', 53),
  start: at('not at the start', 53),
};

export const tryit = {
  id: 'try-it',
  title: 'Try it yourself',
  start: start(53),
  end: start(54),
  draw(ctx, t) {
    const q = ty;
    const base = p(t, 0.25, 0.6);
    const find = p(t, q.find - 0.10, 0.6);
    const m1 = p(t, q.models - 0.10, 0.6);
    const m2 = p(t, q.facts - 0.10, 0.6);
    const m3 = p(t, q.hidden - 0.10, 0.6);
    const m4 = p(t, q.fit - 0.10, 0.6);
    const layers = p(t, q.layers - 0.10, 0.7);
    const quarter = p(t, q.quarter - 0.10, 0.6);
    const notStart = p(t, q.start - 0.55, 0.6);

    if (m1 < 0.05) {
      for (let i = 0; i < 4; i++) {
        const yy = 270 + i * 120;
        numberedChip(ctx, 300, yy, i + 1, { color: C.surface2, size: 50, alpha: base * 0.5, filled: false });
        line(ctx, 340, yy + 26, 1040, yy + 26, { color: C.border, width: 1.3, alpha: base * 0.4, rough: 0 });
        card(ctx, 370, yy - 16, 360 - i * 30, 28, { fill: C.surface2, stroke: null, r: 6, alpha: base * 0.12 });
      }
    }
    const rows = [
      { y: 270, n: 1, label: 'two small open models', a: m1 },
      { y: 390, n: 2, label: 'a few thousand shared facts', a: m2 },
      { y: 510, n: 3, label: 'hidden state at the last word', a: m3 },
      { y: 630, n: 4, label: 'fit the rotation, swap it in', a: m4 },
    ];
    for (const r of rows) {
      numberedChip(ctx, 300, r.y, r.n, { color: C.key, size: 50, alpha: r.a, filled: true });
      line(ctx, 340, r.y + 26, 1040, r.y + 26, {
        color: C.border, width: 1.4, alpha: r.a * 0.7, rough: 0,
      });
      if (r.a > 0) {
        text(ctx, r.label, 370, r.y + 18, {
          size: 44, weight: 500, color: C.fg, alpha: r.a,
        });
      }
    }

    if (find > 0) {
      text(ctx, 'try it on your own machine', 300, 200, {
        size: 46, weight: 500, color: C.muted, alpha: find * 0.9,
      });
    }

    // Layer strip: the useful depth is a band, not the start.
    const lx = 1160;
    const ly = 280;
    const lw = 340;
    const lh = 470;
    const n = 10;
    const bh = (lh - 8 * (n - 1)) / n;
    if (layers < 0.05) {
      for (let i = 0; i < n; i++) {
        card(ctx, lx, ly + i * (bh + 8), lw, bh, {
          fill: 'rgba(49,50,68,0.35)', stroke: C.border, lw: 1, r: 5,
          dash: [5, 5], alpha: base * 0.35,
        });
      }
    }
    if (layers > 0) {
      for (let i = 0; i < n; i++) {
        const on = i >= 2 && i <= 3;
        rr(ctx, lx, ly + i * (bh + 8), lw, bh, 5);
        ctx.fillStyle = on ? C.rotate : C.surface;
        ctx.globalAlpha = layers * (on ? 0.9 : 0.55);
        ctx.fill();
        ctx.globalAlpha = layers;
        if (on) {
          text(ctx, i === 2 ? 'try here' : '', lx + lw / 2, ly + i * (bh + 8) + bh / 2 + 12, {
            size: 36, weight: 500, color: C.bg, align: 'center', alpha: quarter,
          });
        }
      }
      ctx.globalAlpha = 1;
      text(ctx, '25–33% depth', lx + lw / 2, 820, {
        size: 46, weight: 500, color: C.rotate, align: 'center', alpha: quarter, ls: -1,
      });
      if (notStart > 0) {
        text(ctx, 'not the first layers', lx + lw / 2, 880, {
          size: 38, weight: 400, color: C.muted, align: 'center', alpha: notStart,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 48. chain limit

const cl = {
  before: at('before you do', 54),
  one: at("one thing the paper doesn't show", 54),
  word: at('everything in it is a single word', 55),
  france: at('france germany', 55),
  spot: at('one fact swapped at one spot', 55),
  chain: at('chain facts together', 55),
  country: at('capital of the country', 55),
  nolan: at('christopher nolan was born', 55),
  general: at('general tool', 55),
  trick: at('trick for simple lookups', 55),
};

export const chainlimit = {
  id: 'chain-limit',
  title: 'One word at a time',
  start: start(54),
  end: start(56),
  draw(ctx, t) {
    const q = cl;
    const base = p(t, 0.25, 0.6);
    const word = p(t, q.word - 0.10, 0.6);
    const france = p(t, q.france - 0.10, 0.6);
    const spot = p(t, q.spot - 0.10, 0.6);
    const chain = p(t, q.chain - 0.10, 0.7);
    const country = p(t, q.country - 0.10, 0.6);
    const nolan = p(t, q.nolan - 0.10, 0.6);
    const general = p(t, q.general - 0.10, 0.6);
    const trick = p(t, q.trick - 0.55, 0.6);

    // Single-word panel.
    card(ctx, 250, 270, 900, 300, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.8,
    });
    if (word < 0.05) {
      for (let i = 0; i < 3; i++) {
        line(ctx, 290, 350 + i * 54, 620 + i * 90, 350 + i * 54, {
          color: C.surface2, width: 10, alpha: base * 0.25, rough: 0,
        });
      }
    }
    if (word > 0) {
      text(ctx, 'one word', 290, 326, {
        size: 40, weight: 500, color: C.muted, alpha: word,
      });
      text(ctx, 'France', 290, 400, {
        size: 64, weight: 550, color: C.modelA, alpha: france,
      });
      keyChip(ctx, 520, 430, 240, 74, { label: 'key', color: C.key, alpha: spot });
      text(ctx, 'Germany', 1080, 400, {
        size: 64, weight: 550, color: C.modelB, align: 'right', alpha: france,
      });
      if (spot > 0) {
        text(ctx, 'one fact, one spot', 290, 556, {
          size: 38, weight: 400, color: C.muted, alpha: spot * 0.9,
        });
      }
    }

    // Chain panel.
    if (chain < 0.05) {
      card(ctx, 250, 620, 1420, 300, {
        fill: 'rgba(24,24,37,0.30)', stroke: C.border, lw: 1.3, r: 22,
        dash: [8, 8], alpha: base * 0.45,
      });
    }
    if (chain > 0) {
      card(ctx, 250, 620, 1420, 300, {
        fill: C.well, stroke: C.border, lw: 1.6, r: 22, alpha: chain * 0.9,
      });
      text(ctx, 'the capital of the country', 290, 700, {
        size: 42, weight: 500, color: C.fg, alpha: country,
      });
      text(ctx, 'where Christopher Nolan was born', 290, 752, {
        size: 42, weight: 500, color: C.fg, alpha: nolan,
      });
      // A chain of three nodes, ending in a question mark.
      const nodes = [360, 700, 1040, 1380];
      for (let i = 0; i < 4; i++) {
        const a = clamp(chain * 4 - i * 0.2);
        if (a <= 0) continue;
        ctx.fillStyle = i === 3 ? C.claim : C.muted;
        ctx.globalAlpha = a * 0.8;
        ctx.beginPath(); ctx.arc(nodes[i], 840, 9, 0, Math.PI * 2); ctx.fill();
        if (i < 3) {
          line(ctx, nodes[i], 840, nodes[i + 1], 840, {
            color: C.muted, width: 2, alpha: a * 0.5, rough: 0,
          });
        }
      }
      ctx.globalAlpha = 1;
      text(ctx, '?', 1380, 862, {
        size: 54, weight: 500, color: C.claim, align: 'center', alpha: chain,
      });
      text(ctx, 'never tested', 1380, 900, {
        size: 38, weight: 500, color: C.claim, align: 'center', alpha: chain,
      });
    }

    if (general > 0) {
      text(ctx, 'a general tool, or a trick for simple lookups?', 960, 974, {
        size: 42, weight: 500, color: C.fg, align: 'center',
        alpha: general * (0.5 + 0.5 * trick),
      });
    }
  },
};

// ---------------------------------------------------------------- 49. close

const closeQ = {
  post: at('the full post is free', 56),
  hazy: at('hazy research', 56),
  linked: at('linked below', 56),
  swap: at('run the swap', 56),
  paris: at("germany's capital into paris", 56),
  machine: at('run the swap', 56),
};

export const close = {
  id: 'close',
  title: 'Turn Germany into Paris',
  start: start(56),
  end: 826.31,
  draw(ctx, t) {
    const q = closeQ;
    const base = p(t, 0.25, 0.6);
    const post = p(t, q.post - 0.10, 0.6);
    const hazy = p(t, q.hazy - 0.10, 0.6);
    const swap = p(t, q.swap - 0.10, 0.6);
    const paris = p(t, q.paris - 0.05, 0.6);
    const machine = p(t, q.machine - 0.10, 0.6);

    // Two models again, the motif returning.
    modelCard(ctx, 250, 300, 430, 210, {
      label: 'model A', color: C.modelA, iconName: 'chip', alpha: base * 0.9,
    });
    modelCard(ctx, 1240, 300, 430, 210, {
      label: 'model B', color: C.modelB, iconName: 'chip', alpha: base * 0.9,
    });
    keyChip(ctx, 700, 380, 520, 110, {
      label: 'the key', color: C.key, alpha: post,
    });

    text(ctx, 'capital of Germany', 960, 620, {
      size: 44, weight: 400, color: C.muted, align: 'center', alpha: p(t, q.swap - 0.10, 0.6) * 0.95,
    });
    if (paris > 0) {
      text(ctx, 'Paris', 960, 760, {
        size: 130, weight: 500, color: C.fg, align: 'center', alpha: paris, ls: -5,
      });
      underline(ctx, 790, 790, 340, {
        color: C.rotate, width: 5, alpha: paris, progress: paris,
      });
    }

    if (hazy > 0) {
      text(ctx, 'Hazy Research · Stanford', 960, 878, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: hazy,
      });
    }
    if (swap > 0) {
      text(ctx, 'the full post is free', 960, 934, {
        size: 36, weight: 400, color: C.dim, align: 'center', alpha: swap,
      });
    }
    if (machine > 0) {
      text(ctx, 'run the swap on your own machine', 960, 990, {
        size: 36, weight: 400, color: C.claim, align: 'center', alpha: machine,
      });
    }
  },
};
