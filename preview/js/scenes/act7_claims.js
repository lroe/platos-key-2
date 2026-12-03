import {
  C, F, W, H, clamp, lerp, p, enter, text, card, pill, rr, line, arrow,
  strokePath, underline, measure, icon, numberedChip, bracket,
} from '../kit.js';
import { at, start } from '../data/timeline.js';

// ---------------------------------------------------------------- 31. three claims

const cl = {
  researcher: at('one ai researcher', 39),
  three: at('made three of them', 39),
  door: at('door that opens for beginners', 39),
  gpus: at('pile of gpus', 39),
  run: at('running models', 39),
  train: at('not training them', 39),
  blackbox: at('foothold into the black box', 39),
  crispr: at('crispr for language models', 39),
};

export const claims = {
  id: 'three-claims',
  title: 'Three claims',
  start: 494.76,
  end: 522.08,
  draw(ctx, t) {
    const q = cl;
    const base = p(t, 0.25, 0.6);
    const researcher = p(t, q.researcher - 0.10, 0.6);
    const three = p(t, q.three - 0.10, 0.7);
    const door = p(t, q.door - 0.10, 0.6);
    const gpus = p(t, q.gpus - 0.10, 0.6);
    const run = p(t, q.run - 0.10, 0.6);
    const train = p(t, q.train - 0.10, 0.6);
    const blackbox = p(t, q.blackbox - 0.10, 0.6);
    const crispr = p(t, q.crispr - 0.10, 0.6);

    text(ctx, 'three claims', 960, 248, {
      size: 46, weight: 500, color: C.fg, align: 'center', alpha: base * 0.9,
    });
    if (researcher > 0) {
      text(ctx, 'one researcher, after the post went up', 960, 296, {
        size: 38, weight: 400, color: C.muted, align: 'center', alpha: researcher * 0.9,
      });
    }

    const cards = [
      {
        x: 180, n: 1, a: three, title: 'a door for beginners', sub: 'once a decade',
        note: 'like word2vec', cue: door, c: C.modelA,
      },
      {
        x: 720, n: 2, a: three, title: 'no GPU pile', sub: 'run, don\'t train',
        note: 'run the models', cue: Math.max(gpus, run, train), c: C.key,
      },
      {
        x: 1260, n: 3, a: three, title: 'into the black box', sub: 'like CRISPR',
        note: 'a foothold', cue: Math.max(blackbox, crispr), c: C.claim,
      },
    ];

    for (const c of cards) {
      card(ctx, c.x, 360, 480, 380, {
        fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 22,
        dash: c.a < 0.9 ? [7, 7] : null, alpha: base * 0.7,
      });
      if (c.a <= 0) continue;
      card(ctx, c.x, 360, 480, 380, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 22, alpha: c.a,
        accent: c.c, accentW: 4,
      });
      numberedChip(ctx, c.x + 42, 414, c.n, { color: c.c, size: 46, alpha: c.a, filled: true });
      text(ctx, c.title, c.x + 36, 520, {
        size: 48, weight: 550, color: C.fg, alpha: c.a, ls: -1,
      });
      text(ctx, c.sub, c.x + 36, 572, {
        size: 40, weight: 400, color: C.muted, alpha: c.a * 0.9,
      });
      text(ctx, c.note, c.x + 36, 648, {
        size: 36, weight: 400, color: c.c, alpha: c.a * 0.9,
      });
      if (c.cue > 0) {
        underline(ctx, c.x + 36, 676, 330, {
          color: c.c, width: 3.4, alpha: c.cue, progress: c.cue,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 32. claim 1

const c1 = {
  first: at('first no training needed', 41),
  true: at("that's true", 41),
  formula: at('solved with a formula', 41),
  open: at('you do need open models', 41),
  read: at('read the numbers inside', 41),
  chatbot: at("chatbot's website", 41),
  api: at('or api', 41),
  run: at('still have to run the models', 41),
};

export const claim1 = {
  id: 'claim-1',
  title: 'No training',
  start: 522.08,
  end: start(42),
  draw(ctx, t) {
    const q = c1;
    const base = p(t, 0.25, 0.6);
    const first = p(t, q.first - 0.10, 0.6);
    const formula = p(t, q.formula - 0.10, 0.6);
    const open = p(t, q.open - 0.10, 0.6);
    const read = p(t, q.read - 0.10, 0.6);
    const bot = p(t, q.chatbot - 0.10, 0.6);
    const api = p(t, q.api - 0.10, 0.6);
    const run = p(t, q.run - 0.20, 0.6);

    // Empty rows before the first requirement is spoken.
    if (first < 0.05) {
      numberedChip(ctx, 340, 300, 1, { color: C.surface2, size: 54, alpha: base * 0.7, filled: false });
      card(ctx, 400, 284, 520, 42, { fill: C.surface2, stroke: null, r: 10, alpha: base * 0.12 });
      for (const yy of [520, 660, 800]) {
        line(ctx, 340, yy + 80, 1580, yy + 80, { color: C.border, width: 1.2, alpha: base * 0.45, rough: 0 });
        card(ctx, 410, yy - 16, 340, 30, { fill: C.surface2, stroke: null, r: 6, alpha: base * 0.12 });
      }
    }

    // Claim statement.
    numberedChip(ctx, 340, 300, 1, { color: C.modelA, size: 54, alpha: first, filled: true });
    text(ctx, 'no training needed', 400, 322, {
      size: 58, weight: 550, color: C.fg, alpha: first, ls: -1,
    });
    icon(ctx, 'check', 1080, 282, 46, { color: C.rotate, alpha: p(t, q.true - 0.10, 0.6), width: 4 });
    if (formula > 0) {
      text(ctx, 'the map is solved with a formula', 400, 382, {
        size: 40, weight: 400, color: C.muted, alpha: formula * 0.9,
      });
    }

    const rows = [
      { y: 520, label: 'open weights', a: open, sub: 'read the numbers inside', s: read, ok: true },
      { y: 660, label: 'chatbot / API', a: bot, sub: 'no access to the numbers', s: api, ok: false },
      { y: 800, label: 'run the models', a: run, sub: 'you still need the compute', s: run, ok: true },
    ];
    for (const r of rows) {
      if (r.a <= 0) continue;
      line(ctx, 340, r.y + 80, 1580, r.y + 80, { color: C.border, width: 1.3, alpha: r.a * 0.7, rough: 0 });
      icon(ctx, r.ok ? 'check' : 'cross', 340, r.y - 10, 42, {
        color: r.ok ? C.rotate : C.wrong, alpha: r.a, width: 4,
      });
      text(ctx, r.label, 410, r.y + 24, {
        size: 48, weight: 500, color: C.fg, alpha: r.a,
      });
      if (r.s > 0) {
        text(ctx, r.sub, 410, r.y + 68, {
          size: 38, weight: 400, color: C.muted, alpha: r.s * 0.9,
        });
      }
    }
  },
};

// ---------------------------------------------------------------- 33. claim 2

const c2 = {
  second: at('second the open door', 42),
  partly: at('partly true', 42),
  leaves: at('leaves something out', 42),
  groups: at('other groups', 42),
  august: at('in august', 42),
  cambridge: at('cambridge and eleutherai', 42),
  five: at('five languages', 42),
  separate: at('models trained separately', 42),
  work2025: at('work in two thousand and twenty five', 42),
  knobs: at('steering knobs', 42),
  stanford: at('stanford team has its own next steps', 42),
  early: at('area is early', 42),
  empty: at("isn't empty", 42),
};

export const claim2 = {
  id: 'claim-2',
  title: 'An open door',
  start: start(42),
  end: start(43),
  draw(ctx, t) {
    const q = c2;
    const base = p(t, 0.25, 0.6);
    const second = p(t, q.second - 0.10, 0.6);
    const partly = p(t, q.partly - 0.10, 0.6);
    const leaves = p(t, q.leaves - 0.10, 0.6);
    const groups = p(t, q.groups - 0.10, 0.6);
    const card1 = p(t, q.august - 0.10, 0.7);
    const five = p(t, q.five - 0.10, 0.6);
    const separate = p(t, q.separate - 0.10, 0.6);
    const card2 = p(t, q.work2025 - 0.10, 0.7);
    const knobs = p(t, q.knobs - 0.10, 0.6);
    const card3 = p(t, q.stanford - 0.10, 0.7);
    const early = p(t, q.early - 0.10, 0.6);
    const empty = p(t, q.empty - 0.60, 0.6);

    text(ctx, 'an open door', 960, 250, {
      size: 58, weight: 500, color: C.fg, align: 'center', alpha: second, ls: -1,
    });
    if (partly > 0) {
      text(ctx, 'partly true', 960, 316, {
        size: 46, weight: 500, color: C.rotate, align: 'center', alpha: partly,
      });
    }

    const cards = [
      {
        x: 170, a: card1, head: 'Cambridge + EleutherAI', date: 'Aug 2024',
        line1: 'one rotation', line2: 'five languages', c: C.modelA, tag: five,
      },
      {
        x: 730, a: card2, head: 'steering knobs', date: '2025',
        line1: 'moved between models', line2: 'one model to another', c: C.modelB, tag: knobs,
      },
      {
        x: 1290, a: card3, head: 'next steps', date: 'Stanford',
        line1: 'its own plan', line2: 'already under way', c: C.rotate, tag: card3,
      },
    ];

    for (const c of cards) {
      card(ctx, c.x, 450, 460, 320, {
        fill: 'rgba(49,50,68,0.40)', stroke: C.border, lw: 1.4, r: 20,
        dash: c.a < 0.9 ? [7, 7] : null, alpha: base * 0.7,
      });
      if (c.a <= 0) continue;
      card(ctx, c.x, 450, 460, 320, {
        fill: C.surface, stroke: C.border, lw: 1.6, r: 20, alpha: c.a,
        accent: c.c, accentW: 4,
      });
      text(ctx, c.date, c.x + 32, 500, {
        size: 36, weight: 400, color: c.c, alpha: c.a * 0.9,
      });
      text(ctx, c.head, c.x + 32, 560, {
        size: 40, weight: 550, color: C.fg, alpha: c.a,
      });
      text(ctx, c.line1, c.x + 32, 626, {
        size: 40, weight: 400, color: C.fg, alpha: c.a * 0.95,
      });
      text(ctx, c.line2, c.x + 32, 674, {
        size: 38, weight: 400, color: C.muted, alpha: c.a * 0.9,
      });
    }

    // A line connecting the three pieces of prior art.
    if (groups > 0) {
      line(ctx, 260, 430, 1570, 430, { color: C.border, width: 1.6, alpha: groups * 0.7, rough: 0 });
      text(ctx, 'other groups are already here', 260, 406, {
        size: 36, weight: 400, color: C.dim, alpha: groups * 0.85,
      });
    }

    if (early > 0) {
      text(ctx, 'early', 960, 860, {
        size: 56, weight: 500, color: C.key, align: 'center', alpha: early,
      });
    }
    if (empty > 0) {
      text(ctx, "but it isn't empty", 960, 930, {
        size: 50, weight: 500, color: C.fg, align: 'center', alpha: empty, ls: -0.5,
      });
    }
  },
};

// ---------------------------------------------------------------- 34. scope

const sc = {
  narrow: at('the scope is also narrow', 43),
  facts: at('facts raw models', 43),
  word: at('single word swapped', 43),
  reasoning: at('multi step reasoning', 43),
  chat: at('chat tuned models', 43),
  bigger: at('bigger models', 43),
  data: at('other kinds of data', 43),
  untested: at('untested', 43),
  beginner: at('where a beginner could contribute', 43),
};

export const scope = {
  id: 'scope',
  title: 'The scope',
  start: start(43),
  end: start(44),
  draw(ctx, t) {
    const q = sc;
    const base = p(t, 0.25, 0.6);
    const narrow = p(t, q.narrow - 0.10, 0.6);
    const facts = p(t, q.facts - 0.10, 0.6);
    const word = p(t, q.word - 0.10, 0.6);
    const reasoning = p(t, q.reasoning - 0.10, 0.6);
    const chat = p(t, q.chat - 0.10, 0.6);
    const bigger = p(t, q.bigger - 0.10, 0.6);
    const data = p(t, q.data - 0.10, 0.6);
    const untested = p(t, q.untested - 0.10, 0.6);
    const beginner = p(t, q.beginner - 0.55, 0.6);

    // Tested.
    card(ctx, 230, 300, 600, 500, {
      fill: C.surface, stroke: C.border, lw: 1.8, r: 24, alpha: base * 0.9,
      accent: C.modelA, accentW: 4,
    });
    text(ctx, 'tested', 270, 366, {
      size: 40, weight: 500, color: C.modelA, alpha: narrow,
    });
    const inside = [
      { label: 'facts', a: facts, y: 460 },
      { label: 'raw models', a: facts, y: 540 },
      { label: 'one word', a: word, y: 620 },
    ];
    for (const row of inside) {
      if (row.a <= 0) continue;
      icon(ctx, 'check', 270, row.y - 30, 32, { color: C.rotate, alpha: row.a, width: 3.6 });
      text(ctx, row.label, 320, row.y, {
        size: 46, weight: 500, color: C.fg, alpha: row.a,
      });
    }
    if (narrow > 0) {
      text(ctx, 'one fact, one spot', 270, 740, {
        size: 38, weight: 400, color: C.muted, alpha: word * 0.9,
      });
    }

    // Untested.
    text(ctx, 'untested', 1000, 366, {
      size: 40, weight: 500, color: C.claim, alpha: Math.max(untested, reasoning),
    });
    const outside = [
      { x: 1000, y: 420, label: 'reasoning', a: reasoning },
      { x: 1340, y: 420, label: 'chat models', a: chat },
      { x: 1000, y: 620, label: 'bigger models', a: bigger },
      { x: 1340, y: 620, label: 'other data', a: data },
    ];
    for (const c of outside) {
      card(ctx, c.x, c.y, 300, 160, {
        fill: 'rgba(49,50,68,0.35)', stroke: C.border, lw: 1.4, r: 18,
        dash: [7, 7], alpha: base * 0.7,
      });
      if (c.a > 0) {
        text(ctx, c.label, c.x + 26, c.y + 94, {
          size: 42, weight: 500, color: C.fg, alpha: c.a,
        });
        icon(ctx, 'clock', c.x + 250, c.y + 70, 30, { color: C.claim, alpha: c.a, width: 3 });
      }
    }

    if (untested > 0) {
      text(ctx, 'the authors name what they did not test', 1000, 830, {
        size: 38, weight: 400, color: C.muted, alpha: untested * 0.9,
      });
    }
    if (beginner > 0) {
      text(ctx, 'room for a beginner', 1000, 920, {
        size: 48, weight: 500, color: C.rotate, alpha: beginner,
      });
    }
  },
};
