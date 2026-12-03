import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon,
} from '../kit.js';
import { modelCard, bookshelf, rotationGlyph } from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 29. Interstellar

const it = {
  question: at('who directed interstellar', 35),
  villeneuve: at('denis villeneuve', 35),
  nolan: at('christopher nolan', 35),
};

export const interstellar = {
  id: 'interstellar',
  title: 'Who directed Interstellar?',
  start: start(35),
  end: start(36),
  hardCut: true,
  draw(ctx, t) {
    const q = it;
    const base = p(t, 0.25, 0.6);
    const question = p(t, q.question - 0.10, 0.6);
    const vill = p(t, q.villeneuve - 0.10, 0.6);
    const swap = p(t, q.nolan - 1.2, 0.7);
    const nolan = p(t, q.nolan - 0.20, 0.6);

    text(ctx, 'Who directed Interstellar?', 960, 252, {
      size: 46, weight: 500, color: C.fg, align: 'center', alpha: question, ls: -0.5,
    });

    const cards = [
      { x: 240, label: 'model A', sub: 'its own key', color: C.modelA },
      { x: 1060, label: 'model B', sub: 'the rotated key', color: C.modelB },
    ];
    for (const c of cards) {
      card(ctx, c.x, 340, 620, 400, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.85,
        accent: c.color, accentW: 4,
      });
      text(ctx, c.label, c.x + 36, 396, { size: 40, weight: 500, color: C.fg, alpha: base });
      const subA = c.sub === 'the rotated key' ? p(t, q.nolan - 1.0, 0.6) : base * 0.9;
      text(ctx, c.sub, c.x + 36, 436, { size: 36, weight: 400, color: C.muted, alpha: subA });
    }

    if (vill > 0) {
      text(ctx, 'Denis Villeneuve', 276, 620, {
        size: 54, weight: 500, color: C.wrong, alpha: vill, ls: -1,
      });
      text(ctx, 'wrong director', 276, 680, {
        size: 38, weight: 400, color: C.muted, alpha: vill * 0.9,
      });
    }

    if (swap > 0) {
      arrow(ctx, 900, 560, 1020, 560, {
        color: C.rotate, width: 3, alpha: swap, progress: swap, head: 14,
      });
      text(ctx, 'swap in', 960, 520, {
        size: 38, weight: 500, color: C.rotate, align: 'center', alpha: swap,
      });
    }

    if (nolan > 0) {
      text(ctx, 'Christopher Nolan', 1096, 620, {
        size: 54, weight: 500, color: C.rotate, alpha: nolan, ls: -1,
      });
      text(ctx, 'right director', 1096, 680, {
        size: 38, weight: 400, color: C.muted, alpha: nolan * 0.9,
      });
      icon(ctx, 'check', 1560, 392, 40, { color: C.rotate, alpha: nolan, width: 3.8 });
    }
  },
};

// ---------------------------------------------------------------- 29b. book

const bk = {
  answer: at('so the model did have the answer', 36),
  wrong: at('wrong key', 36),
  book: at('owning the book', 36),
  aisle: at('wrong aisle', 36),
};

export const book = {
  id: 'book-aisle',
  title: 'The wrong aisle',
  start: start(36),
  end: start(37),
  hardCut: true,
  draw(ctx, t) {
    const q = bk;
    const base = p(t, 0.25, 0.6);
    const answer = p(t, q.answer - 0.10, 0.6);
    const wrong = p(t, q.wrong - 0.10, 0.6);
    const bookA = p(t, q.book - 0.10, 0.6);
    const aisle = p(t, q.aisle - 0.55, 0.6);

    bookshelf(ctx, 360, 300, 1200, 440, {
      alpha: answer, color: C.dim, highlight: [1, 6], highlightAlpha: clamp(answer * 1.2),
    });

    // The answer book is on the middle shelf.
    card(ctx, 780, 430, 120, 170, {
      fill: C.key, stroke: C.key, lw: 1.4, r: 5, alpha: answer * 0.9,
    });
    line(ctx, 800, 460, 880, 460, { color: C.bg, width: 2, alpha: answer * 0.8, rough: 0 });
    line(ctx, 800, 478, 880, 478, { color: C.bg, width: 2, alpha: answer * 0.6, rough: 0 });

    // The search happens on the bottom shelf.
    if (wrong > 0) {
      ctx.save();
      ctx.globalAlpha = wrong;
      ctx.strokeStyle = C.wrong;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(1000, 660, 48, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(1032, 694); ctx.lineTo(1080, 748); ctx.stroke();
      ctx.restore();
    }

    text(ctx, 'the answer was already on the shelf', 780, 268, {
      size: 40, weight: 400, color: C.muted, alpha: bookA,
    });
    if (aisle > 0) {
      text(ctx, 'wrong aisle', 1080, 810, {
        size: 46, weight: 500, color: C.wrong, align: 'right', alpha: aisle,
      });
      text(ctx, 'not missing knowledge', 960, 930, {
        size: 44, weight: 500, color: C.fg, align: 'center', alpha: aisle,
      });
    }

  },
};

// ---------------------------------------------------------------- 30. proof of concept

const pc = {
  proof: at('proof of concept', 37),
  raw: at('on raw models', 37),
  facts: at('on facts', 37),
  mistakes: at('ai mistakes', 37),
  lookups: at('failed lookups', 37),
};

export const poc = {
  id: 'proof-of-concept',
  title: 'A failed lookup',
  start: start(37),
  end: 494.76,
  hardCut: true,
  draw(ctx, t) {
    const q = pc;
    const base = p(t, 0.25, 0.6);
    const proof = p(t, q.proof - 0.10, 0.6);
    const raw = p(t, q.raw - 0.10, 0.6);
    const facts = p(t, q.facts - 0.10, 0.6);
    const mistakes = p(t, q.mistakes - 0.10, 0.6);
    const lookups = p(t, q.lookups - 0.55, 0.6);

    // Stamp.
    card(ctx, 480, 270, 960, 280, {
      fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.6, r: 24,
      dash: proof < 0.9 ? [9, 9] : null, alpha: base,
    });
    card(ctx, 500, 290, 920, 240, {
      fill: null, stroke: C.border, lw: 1.2, r: 18, alpha: base * 0.65, dash: [6, 8],
    });
    // Empty tag rails before the tags are named.
    if (proof < 0.05) {
      for (let i = 0; i < 3; i++) {
        card(ctx, 760 + i * 160, 580, 140, 44, {
          fill: 'rgba(49,50,68,0.4)', stroke: C.border, lw: 1.2, r: 22,
          dash: [6, 6], alpha: base * 0.35,
        });
      }
    }
    if (proof > 0) {
      text(ctx, 'proof of concept', 960, 400, {
        size: 68, weight: 500, color: C.fg, align: 'center', alpha: proof, ls: -2,
      });
      text(ctx, 'a fair label', 960, 456, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: proof * 0.9,
      });
      // Three qualifiers, one row.
      const tags = [
        { label: '18%', a: proof, c: C.key },
        { label: 'raw models', a: raw, c: C.muted },
        { label: 'on facts', a: facts, c: C.muted },
      ];
      let total = 0;
      const widths = tags.map((x) => measure(ctx, x.label, 40, 500) + 46);
      total = widths.reduce((a, b) => a + b, 0) + 20 * (tags.length - 1);
      let xx = 960 - total / 2;
      for (let i = 0; i < tags.length; i++) {
        const tag = tags[i];
        if (tag.a > 0) {
          pill(ctx, xx + widths[i] / 2, 600, tag.label, {
            size: 40, weight: 500, color: tag.c, bg: C.surface,
            stroke: C.border, padX: 22, padY: 12, align: 'center', alpha: tag.a,
          });
        }
        xx += widths[i] + 20;
      }
    }

    if (mistakes > 0) {
      text(ctx, "some mistakes aren't missing knowledge", 960, 800, {
        size: 46, weight: 400, color: C.muted, align: 'center', alpha: mistakes,
      });
    }
    if (lookups > 0) {
      text(ctx, "they're failed lookups", 960, 890, {
        size: 60, weight: 500, color: C.key, align: 'center', alpha: lookups, ls: -1,
      });
      underline(ctx, 610, 920, 700, { color: C.key, width: 4, alpha: lookups, progress: lookups });
    }
  },
};
