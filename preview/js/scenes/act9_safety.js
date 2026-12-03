import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, vectorStrip,
} from '../kit.js';
import { modelCard, keyChip, balance, rotationGlyph } from '../motifs.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 39. safety

const sf = {
  tweet: at('the tweet leaned hard on safety', 46),
  both: at('both good and bad for safety', 46),
};

export const safety = {
  id: 'safety',
  hardCut: true,
  title: 'Good and bad',
  start: start(46),
  end: start(47),
  draw(ctx, t) {
    const q = sf;
    const base = p(t, 0.25, 0.6);
    const scaleIn = p(t, 568.4, 0.7);
    const both = p(t, q.both - 0.55, 0.7);

    text(ctx, 'safety', 960, 250, {
      size: 58, weight: 500, color: C.fg, align: 'center', alpha: base, ls: -1,
    });

    // The balance is the anchor: empty geometry first.
    if (scaleIn < 0.05) {
      balance(ctx, 960, 570, 1.18, {
        alpha: base * 0.85, left: C.muted, right: C.muted, tilt: 0, checks: false,
      });
    }
    if (scaleIn > 0) {
      balance(ctx, 960, 570, 1.26, {
        alpha: scaleIn, left: C.green, right: C.red, tilt: 0.08 * both,
      });
      text(ctx, 'both good and bad', 960, 900, {
        size: 58, weight: 500, color: C.fg, align: 'center', alpha: both, ls: -1,
      });
      text(ctx, 'for safety', 960, 960, {
        size: 40, weight: 400, color: C.muted, align: 'center', alpha: both * 0.9,
      });
    }
  },
};

// ---------------------------------------------------------------- 40. good side

const gs = {
  good: at('the good side first', 47),
  tools: at('tools built for one', 47),
  lie: at('lie detector', 47),
  knob: at('steering knob', 47),
  backdoors: at('remove hidden backdoors', 47),
  refuse: at('refuse harmful requests', 47),
};

export const goodside = {
  id: 'good-side',
  hardCut: true,
  title: 'The good side',
  start: start(47),
  end: 673.18,
  draw(ctx, t) {
    const q = gs;
    const base = p(t, 0.25, 0.6);
    const good = p(t, q.good - 0.10, 0.6);
    const tools = p(t, q.tools - 0.10, 0.6);
    const lie = p(t, q.lie - 0.10, 0.6);
    const knob = p(t, q.knob - 0.10, 0.6);
    const back = p(t, q.backdoors - 0.10, 0.6);
    const refuse = p(t, q.refuse - 0.10, 0.6);

    text(ctx, 'the good side', 960, 246, {
      size: 54, weight: 500, color: C.fg, align: 'center', alpha: good, ls: -1,
    });

    // Two models, one toolbox.
    const cards = [
      { x: 180, y: 340, label: 'model A', c: C.modelA },
      { x: 180, y: 540, label: 'model B', c: C.modelB },
    ];
    for (const c of cards) {
      card(ctx, c.x, c.y, 420, 150, {
        fill: C.surface, stroke: C.border, lw: 1.5, r: 18, alpha: base * 0.9,
        accent: c.c, accentW: 3,
      });
      icon(ctx, 'chip', c.x + 24, c.y + 26, 38, { color: c.c, alpha: base, width: 3 });
      text(ctx, c.label, c.x + 82, c.y + 62, {
        size: 40, weight: 500, color: C.fg, alpha: base,
      });
      text(ctx, 'one model', c.x + 82, c.y + 106, {
        size: 36, weight: 400, color: C.muted, alpha: base * 0.85,
      });
    }

    if (tools > 0) {
      arrow(ctx, 620, 515, 780, 515, {
        color: C.rotate, width: 2.8, alpha: tools * 0.8, progress: tools, head: 14,
      });
      text(ctx, 'tools port', 700, 438, {
        size: 38, weight: 500, color: C.rotate, align: 'center', alpha: tools,
      });
    }

    const toolsList = [
      { x: 840, y: 340, label: 'lie detector', icon: 'search', a: lie, c: C.modelA },
      { x: 1240, y: 340, label: 'steering knob', icon: 'target', a: knob, c: C.modelB },
      { x: 840, y: 540, label: 'backdoors', icon: 'lock', a: back, c: C.rotate },
      { x: 1240, y: 540, label: 'refusals', icon: 'check', a: refuse, c: C.green },
    ];
    for (const c of toolsList) {
      card(ctx, c.x, c.y, 360, 150, {
        fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 18,
        dash: c.a < 0.9 ? [7, 7] : null, alpha: base * 0.7,
      });
      if (c.a > 0) {
        card(ctx, c.x, c.y, 360, 150, {
          fill: C.surface, stroke: C.border, lw: 1.5, r: 18, alpha: c.a,
          accent: c.c, accentW: 3,
        });
        icon(ctx, c.icon, c.x + 24, c.y + 28, 40, { color: c.c, alpha: c.a, width: 3.2 });
        text(ctx, c.label, c.x + 82, c.y + 86, {
          size: c.label.length > 14 ? 36 : 40, weight: 500, color: C.fg, alpha: c.a,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 41. forgetting

const fg = {
  dark: at('dark memories matter', 47),
  forget: at('make a model forget', 47),
  saying: at('not saying a fact', 47),
  knowing: at('not knowing it', 47),
  hide: at('hide a fact', 47),
  erase: at('erasing it', 47),
  key: at('different key might still open it', 47),
  inference: at('my own inference', 47),
  tested: at('not something the paper tests', 47),
};

export const forget = {
  id: 'forgetting',
  hardCut: true,
  title: 'Hide is not erase',
  start: 673.18,
  end: start(48),
  draw(ctx, t) {
    const q = fg;
    const base = p(t, 0.25, 0.6);
    const dark = p(t, q.dark - 0.10, 0.6);
    const forget = p(t, q.forget - 0.10, 0.6);
    const saying = p(t, q.saying - 0.10, 0.6);
    const knowing = p(t, q.knowing - 0.10, 0.6);
    const hide = p(t, q.hide - 0.10, 0.6);
    const erase = p(t, q.erase - 0.10, 0.6);
    const key = p(t, q.key - 0.10, 0.6);
    const inference = p(t, q.inference - 0.10, 0.6);

    // A quiet context line while the plan to forget is the subject.
    const contextA = dark * (1 - p(t, q.saying - 0.35, 0.4));
    if (contextA > 0) {
      text(ctx, 'a plan to forget', 960, 206, {
        size: 44, weight: 400, color: C.muted, align: 'center', alpha: contextA * 0.9,
      });
    }

    text(ctx, 'not saying', 660, 280, {
      size: 46, weight: 500, color: C.fg, align: 'center', alpha: saying,
    });
    text(ctx, '≠', 960, 292, {
      size: 58, weight: 400, color: C.wrong, align: 'center', alpha: Math.min(saying, knowing),
    });
    text(ctx, 'not knowing', 1260, 280, {
      size: 46, weight: 500, color: C.fg, align: 'center', alpha: knowing,
    });

    const boxes = [
      { x: 260, label: 'hide', a: hide, c: C.key, fact: true },
      { x: 1160, label: 'erase', a: erase, c: C.wrong, fact: false },
    ];
    for (const b of boxes) {
      card(ctx, b.x, 400, 540, 380, {
        fill: C.well, stroke: C.border, lw: 1.8, r: 22, alpha: base * 0.8,
      });
      if (b.a > 0) {
        text(ctx, b.label, b.x + 34, 456, {
          size: 40, weight: 500, color: b.c, alpha: b.a,
        });
        if (b.fact) {
          card(ctx, b.x + 150, 520, 240, 140, {
            fill: C.surface, stroke: C.key, lw: 1.6, r: 12, alpha: b.a,
          });
          text(ctx, 'the fact', b.x + 270, 584, {
            size: 36, weight: 400, color: C.muted, align: 'center', alpha: b.a,
          });
          text(ctx, 'still inside', b.x + 270, 630, {
            size: 36, weight: 500, color: C.key, align: 'center', alpha: b.a,
          });
        } else {
          text(ctx, 'empty', b.x + 270, 600, {
            size: 44, weight: 400, color: C.dim, align: 'center', alpha: b.a,
          });
        }
      }
    }

    if (key > 0) {
      icon(ctx, 'key', 720, 620, 84, { color: C.key, alpha: key, width: 3.4 });
      arrow(ctx, 800, 660, 670, 660, {
        color: C.rotate, width: 2.4, alpha: key * 0.7, progress: key, head: 12,
      });
      text(ctx, 'a different key might still open it', 960, 830, {
        size: 42, weight: 500, color: C.key, align: 'center', alpha: key,
      });
    }

    if (inference > 0) {
      text(ctx, 'my inference, not something the paper tests', 960, 930, {
        size: 36, weight: 400, color: C.claim, align: 'center', alpha: inference * 0.9,
      });
    }

    if (dark > 0) {
      text(ctx, 'forgetting is not erasing', 960, 900, {
        size: 50, weight: 500, color: C.fg, align: 'center', alpha: hide * (1 - key),
      });
    }
  },
};

// ---------------------------------------------------------------- 42a. bad side

const bs = {
  bad: at('the bad side', 48),
  both: at('translator works in both directions', 48),
  knob: at('knob controls', 48),
  fix: at('port a safety fix', 48),
  attack: at('port an attack', 48),
};

export const badside = {
  id: 'bad-side',
  hardCut: true,
  title: 'The bad side',
  start: start(48),
  end: 701.86,
  draw(ctx, t) {
    const q = bs;
    const base = p(t, 0.25, 0.6);
    const bad = p(t, q.bad - 0.10, 0.6);
    const both = p(t, q.both - 0.10, 0.6);
    const knob = p(t, q.knob - 0.10, 0.6);
    const fix = p(t, q.fix - 0.10, 0.6);
    const attack = p(t, q.attack - 0.45, 0.6);

    text(ctx, 'the bad side', 960, 246, {
      size: 54, weight: 500, color: C.fg, align: 'center', alpha: bad, ls: -1,
    });
    if (both > 0) {
      text(ctx, 'a translator works both ways', 960, 306, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: both * 0.9,
      });
    }

    if (both < 0.05) {
      line(ctx, 680, 520, 1240, 520, {
        color: C.faint, width: 1.6, alpha: base * 0.35, dash: [9, 9], rough: 0,
      });
    }

    // Two models.
    modelCard(ctx, 230, 390, 430, 210, {
      label: 'model A', color: C.modelA, iconName: 'chip', alpha: base * 0.9, compact: false,
    });
    modelCard(ctx, 1260, 390, 430, 210, {
      label: 'model B', color: C.modelB, iconName: 'chip', alpha: base * 0.9, compact: false,
    });

    if (both > 0) {
      arrow(ctx, 700, 450, 1220, 450, {
        color: C.green, width: 3, alpha: both * 0.8, progress: both, head: 14,
      });
      arrow(ctx, 1220, 560, 700, 560, {
        color: C.wrong, width: 3, alpha: both * 0.8, progress: both, head: 14,
      });
    }

    if (knob > 0) {
      icon(ctx, 'target', 890, 450, 140, { color: C.key, alpha: knob, width: 3 });
      text(ctx, 'the same knob', 960, 660, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: knob * (1 - attack) * 0.9,
      });
    }

    if (fix > 0) {
      text(ctx, 'safety fix', 960, 380, {
        size: 38, weight: 500, color: C.green, align: 'center', alpha: fix,
      });
    }
    if (attack > 0) {
      text(ctx, 'an attack', 960, 612, {
        size: 38, weight: 500, color: C.wrong, align: 'center', alpha: attack,
      });
    }
  },
};

// ---------------------------------------------------------------- 42b. Neuralese

const ne = {
  notes: at('models start passing notes', 49),
  neuralese: at('neuralese', 48),
};

export const neuralese = {
  id: 'neuralese',
  hardCut: true,
  title: 'Neuralese',
  start: 701.86,
  end: start(49),
  draw(ctx, t) {
    const q = ne;
    const base = p(t, 0.25, 0.6);
    const notes = p(t, 623.0, 0.8);
    const label = p(t, q.neuralese - 0.85, 0.6);

    card(ctx, 260, 380, 420, 250, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.9,
      accent: C.modelA, accentW: 4,
    });
    card(ctx, 1240, 380, 420, 250, {
      fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: base * 0.9,
      accent: C.modelB, accentW: 4,
    });
    icon(ctx, 'chip', 290, 410, 40, { color: C.modelA, alpha: base, width: 3.2 });
    text(ctx, 'model A', 350, 446, { size: 40, weight: 500, color: C.fg, alpha: base });
    icon(ctx, 'chip', 1270, 410, 40, { color: C.modelB, alpha: base, width: 3.2 });
    text(ctx, 'model B', 1330, 446, { size: 40, weight: 500, color: C.fg, alpha: base });

    // Ghost path before the notes move.
    if (notes < 0.05) {
      line(ctx, 700, 520, 1220, 520, {
        color: C.faint, width: 1.5, alpha: base * 0.4, dash: [8, 8], rough: 0,
      });
    }

    // Numeric notes crossing the gap, no human text.
    if (notes > 0) {
      for (let i = 0; i < 7; i++) {
        const u = (i / 6 + t * 0.06) % 1;
        const x = lerp(720, 1200, u);
        const y = 500 + Math.sin(i * 2.1 + t * 0.8) * 52;
        vectorStrip(ctx, x - 9, y - 26, 18, 52, {
          color: C.key, alpha: notes * (0.45 + 0.55 * Math.sin(u * Math.PI)), seed: i + 3, cells: 6,
        });
      }
    }

    if (label > 0) {
      text(ctx, 'Neuralese', 960, 790, {
        size: 66, weight: 500, color: C.fg, align: 'center', alpha: label, ls: -2,
      });
      text(ctx, 'models talking in numbers', 960, 850, {
        size: 42, weight: 400, color: C.muted, align: 'center', alpha: label * 0.9,
      });
    }
  },
};
