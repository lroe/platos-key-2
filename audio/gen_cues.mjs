// One-shot cue sheet for the new narration. Times are in the delivered WAV's timeline.
import fs from 'node:fs';
import { at } from '../preview/js/data/timeline.js';
import scenes from '../preview/js/scenes/index.js';

const S = (id) => {
  const scene = scenes.find((s) => s.id === id);
  if (!scene) throw new Error(`scene not found: ${id}`);
  return scene.start;
};
const A = (phrase, line) => {
  const t = at(phrase, line);
  if (!t) throw new Error(`phrase not found: ${phrase} (line ${line})`);
  return t;
};

const rows = [
  // Act I — the claim
  ['H01', 0.56, 'marimba', -22, 'model A lands'],
  ['H02', A('capital of germany is', 1), 'latch', -22, 'prompt lands'],
  ['H03', A('answers berlin', 1), 'latch', -22, 'Berlin'],
  ['H04', A('now take a completely different', 2), 'whoosh_soft', -19, 'donor enters'],
  ['H05', A('list of numbers it uses internally', 2), 'marimba', -23, 'the numbers'],
  ['H06', A('turn those numbers', 2), 'tick', -25, 'turn'],
  ['H07', A('drop them into the first model', 2), 'coin', -24, 'key drops in'],
  ['H08', A('the first model now says paris', 3), 'chime', -21, 'Paris'],
  ['A01', S('no-finetune'), 'whoosh_soft', -20, 'act change'],
  ['A02', A('just a rotation', 4), 'marimba', -23, 'rotation'],
  ['A03', A('one number to resize', 4), 'latch', -23, 'one scale'],
  ['A04', S('twelve-models'), 'whoosh_act', -19, 'twelve models'],
  ['A05', A('four times out of ten', 5), 'chime', -22, '4 in 10'],
  ['A06', S('name'), 'whoosh_soft', -20, "Plato's Key"],
  ['A07', A("they call it plato's key", 6) + 0.22, 'marimba', -22, 'name'],
  ['A08', A('word2vec did a decade ago', 6), 'tick', -24, 'word2vec'],
  ['A09', A('crispr for ai models', 6), 'latch', -23, 'CRISPR'],
  ['A10', S('roadmap'), 'whoosh_soft', -20, 'roadmap'],
  ['A11', A('how it works', 7), 'tick', -25, 'item 1'],
  ['A12', A('why four out of ten', 7), 'tick', -25, 'item 2'],
  ['A13', A("knows but can't say", 7), 'tick', -25, 'item 3'],
  ['A14', A('which of the big claims', 7), 'tick', -25, 'item 4'],

  // Act II — maps of meaning
  ['A15', S('word2vec'), 'whoosh_soft', -20, '2013'],
  ['A16', A('trick from two thousand and thirteen', 8), 'marimba', -23, 'a decade back'],
  ['A17', A('released word2vec', 9), 'latch', -23, 'word2vec'],
  ['A18', A('list of numbers', 9), 'tick', -25, 'a list of numbers'],
  ['A19', A('sits close to cat', 9), 'chime', -22, 'dog and cat'],
  ['A20', S('two-maps'), 'whoosh_soft', -20, 'two maps'],
  ['A21', A('one map from english', 10), 'marimba', -23, 'English map'],
  ['A22', A('another from spanish', 10), 'latch', -23, 'Spanish map'],
  ['A23', A('shape might be the same', 10), 'chime', -22, 'same shape'],
  ['A24', S('dictionary'), 'whoosh_soft', -20, 'dictionary'],
  ['A25', A('small dictionary', 11), 'tick', -25, 'dictionary'],
  ['A26', A('almost ninety percent', 11), 'chime', -22, '90%'],
  ['A27', A('later work found', 11), 'latch', -23, 'pure rotation'],
  ['A28', S('today'), 'whoosh_act', -19, 'today'],
  ['A29', A('far bigger', 12), 'marimba', -23, 'bigger models'],
  ['A30', A('old trick would still work', 12), 'tick', -25, 'unknown'],
  ['A31', S('drift'), 'whoosh_soft', -20, 'the hypothesis'],
  ['A32', A('platonic representation hypothesis', 13), 'chime', -22, 'PRH'],
  ['A33', S('cave'), 'whoosh_act', -19, "Plato's cave"],
  ['A34', A('shadows on a wall', 13), 'boom', -21, 'shadows'],
  ['A35', A('one real world', 13), 'marimba', -23, 'one world'],
  ['A36', S('evidence'), 'whoosh_soft', -20, 'evidence'],
  ['A37', A('more and more similar', 14), 'chime', -22, 'converging'],
  ['A38', S('two-grids'), 'whoosh_soft', -20, 'two grids'],
  ['A39', A('same city', 15), 'marimba', -23, 'same city'],
  ['A40', A('one puts north', 15), 'tick', -25, 'north'],
  ['A41', A('the other puts east', 15), 'tick', -25, 'east'],
  ['A42', A('the maps match in shape', 15), 'chime', -22, 'same shape'],
  ['A43', S('wrong-address'), 'whoosh_soft', -20, 'the address'],
  ['A44', A('the bakery is three up', 15), 'latch', -23, '3 up, 4 across'],
  ['A45', A('plot it in the wrong place', 15), 'thud', -23, 'wrong place'],
  ['A46', A("the addresses don't", 15), 'thud', -23, 'addresses fail'],

  // Act III — the lookup
  ['A47', S('thesis'), 'whoosh_act', -19, 'the question'],
  ['A48', A("another ai's thought", 16), 'chime', -22, 'a thought'],
  ['A49', S('facts'), 'whoosh_soft', -20, 'facts'],
  ['A50', A('hazy research', 17), 'latch', -23, 'Hazy'],
  ['A51', A('easy to check', 17), 'chime', -22, 'easy to check'],
  ['A52', S('lookup'), 'whoosh_soft', -20, 'lookup'],
  ['A53', A('builds a key', 18), 'marimba', -23, 'key at France'],
  ['A54', A('paris', 18), 'chime', -21, 'Paris retrieved'],
  ['A55', S('key-numbers'), 'whoosh_soft', -20, 'a list of numbers'],
  ['A56', A('fifteen hundred', 19), 'tick', -25, '1,500'],
  ['A57', A('five thousand of them', 19), 'tick', -25, '5,000'],
  ['A58', A('think of it as an address', 19), 'marimba', -23, 'an address'],
  ['A59', A('one number for each direction', 19), 'latch', -23, 'one number per direction'],
  ['A60', S('three-steps'), 'whoosh_soft', -20, 'three steps'],
  ['A61', A('there are three steps', 21), 'tick', -25, 'three steps'],
  ['A62', A('first take the key', 21), 'latch', -23, 'step 1'],
  ['A63', A('second convert it', 21), 'marimba', -23, 'step 2'],
  ['A64', A('third drop it in', 21), 'latch', -23, 'step 3'],
  ['A65', A('the key worked', 21), 'chime', -22, 'key worked'],
  ['A66', S('grid-problem'), 'whoosh_soft', -20, 'the grid problem'],
  ['A67', A('the grid problem from earlier', 22), 'tick', -25, 'the grid problem'],
  ['A68', A('its own arbitrary axes', 22), 'marimba', -23, 'arbitrary axes'],
  ['A69', A("until it's turned to match", 22), 'chime', -22, 'turned to match'],
  ['A70', S('two-clouds'), 'whoosh_soft', -20, 'two clouds'],
  ['A71', A('say japan', 22), 'latch', -23, 'Japan'],
  ['A72', A('two clouds of points', 22), 'marimba', -23, 'two clouds'],
  ['A73', S('procrustes'), 'whoosh_act', -19, 'Procrustes'],
  ['A74', A('a single formula', 22) + 0.15, 'tick', -25, 'one formula'],
  ['A75', A('the one rotation that lines', 22), 'marimba', -23, 'one rotation'],
  ['A76', A('plus one number to resize', 22), 'latch', -23, 'one scale'],
  ['A77', A('called a procrustes rotation', 22), 'tick', -25, 'Procrustes'],
  ['A78', A('from then on', 23), 'chime', -22, 'from then on'],
  ['A79', S('pairs'), 'whoosh_soft', -20, '20 pairs'],
  ['A80', A('forty one percent', 24), 'chime', -21, '41%'],
  ['A81', A('random rotations', 24), 'thud', -23, 'random'],
  ['A82', S('ceiling'), 'whoosh_soft', -20, 'ceiling'],
  ['A83', A('fifty five percent', 25), 'marimba', -23, '55%'],
  ['A84', A('three quarters of it', 25), 'chime', -22, 'three quarters'],

  // Act IV — the twist
  ['A85', S('fancier'), 'whoosh_soft', -20, 'fancier maps'],
  ['A86', A('no better', 26), 'thud', -24, 'no better'],
  ['A87', S('twist'), 'whoosh_act', -19, 'the twist'],
  ['A88', A('four point five percent', 27), 'thud', -23, '4.5%'],
  ['A89', A('looking similar and being interchangeable', 27), 'boom', -22, 'not interchangeable'],
  ['A90', S('chain'), 'whoosh_soft', -20, 'chain'],
  ['A91', A('ninety nine percent', 28), 'chime', -22, '99%'],
  ['A92', A('two hundred and fifty six directions', 28), 'latch', -23, '256 directions'],
  ['A93', S('shared-space'), 'whoosh_soft', -20, 'shared space'],
  ['A94', A('one rotation into a shared space', 28), 'chime', -22, 'one shared space'],
  ['A95', A("it's a hypothesis", 28), 'tick', -25, 'hypothesis'],

  // Act V — hidden knowledge
  ['A96', S('third-result'), 'whoosh_soft', -20, 'the third result'],
  ['A97', A('the third result is the strangest', 29) + 0.17, 'marimba', -23, 'third'],
  ['A98', S('tip-of-tongue'), 'whoosh_soft', -20, 'tip of the tongue'],
  ['A99', A('tip of your tongue', 30), 'tick', -25, 'tip of the tongue'],
  ['A100', S('more-inside'), 'whoosh_act', -19, 'inside'],
  ['A101', A('forty percent more', 31), 'chime', -21, '40% more'],
  ['A102', A('thousand tries', 31), 'thud', -23, '0 / 1,000'],
  ['A103', S('dark-memories'), 'whoosh_soft', -20, 'dark memories'],
  ['A104', A('dark memories', 32), 'boom', -21, 'dark memories'],
  ['A105', S('stored'), 'whoosh_soft', -20, 'stored'],
  ['A106', A('fifty six percent', 33), 'chime', -21, '56%'],
  ['A107', S('recover'), 'whoosh_soft', -20, 'recover'],
  ['A108', A('eighteen percent', 34), 'chime', -21, '18%'],

  // Act VI — the example
  ['A109', S('interstellar'), 'whoosh_soft', -20, 'Interstellar'],
  ['A110', A('denis villeneuve', 35), 'thud', -23, 'Villeneuve'],
  ['A111', A('christopher nolan', 35), 'chime', -21, 'Nolan'],
  ['A112', S('book-aisle'), 'whoosh_soft', -20, 'the wrong aisle'],
  ['A113', A('wrong aisle', 36), 'thud', -23, 'wrong aisle'],
  ['A114', S('proof-of-concept'), 'whoosh_act', -19, 'proof of concept'],
  ['A115', A('proof of concept', 37), 'latch', -22, 'proof'],
  ['A116', A('failed lookups', 37), 'thud', -23, 'failed lookups'],

  // Act VII — the claims
  ['A117', S('three-claims'), 'whoosh_act', -19, 'three claims'],
  ['A118', A('made three of them', 39), 'marimba', -22, 'three claims'],
  ['A119', S('claim-1'), 'whoosh_soft', -20, 'first claim'],
  ['A120', A("that's true", 41), 'chime', -22, 'true'],
  ['A121', A('still have to run the models', 41), 'latch', -23, 'run the models'],
  ['A122', S('claim-2'), 'whoosh_soft', -20, 'second claim'],
  ['A123', A('cambridge and eleutherai', 42), 'latch', -23, 'Cambridge'],
  ['A124', A("isn't empty", 42), 'chime', -22, 'not empty'],
  ['A125', S('scope'), 'whoosh_soft', -20, 'the scope'],
  ['A126', A('multi step reasoning', 43), 'tick', -25, 'untested'],
  ['A127', A('where a beginner could contribute', 43), 'chime', -22, 'room to contribute'],

  // Act VIII — the pushback
  ['A128', S('crispr'), 'whoosh_act', -19, 'CRISPR'],
  ['A129', A('edits nothing', 44), 'latch', -23, 'edits nothing'],
  ['A130', A('works less than half the time', 44), 'thud', -23, 'less than half'],
  ['A131', S('travel-adapter'), 'whoosh_soft', -20, 'adapter'],
  ['A132', A('cheap small and reusable', 44), 'tick', -25, 'cheap, small, reusable'],
  ['A133', A('prediction not a result', 44), 'thud', -24, 'prediction'],
  ['A134', S('epfl'), 'whoosh_act', -19, 'EPFL'],
  ['A135', A('similarity scores get inflated', 45), 'thud', -24, 'inflated'],
  ['A136', A("what's left is local", 45), 'chime', -22, 'local'],
  ['A137', S('both-right'), 'whoosh_soft', -20, 'both right'],
  ['A138', A('both can be partly right', 45) + 0.21, 'chime', -22, 'both partly right'],

  // Act IX — safety
  ['A139', S('safety'), 'whoosh_soft', -20, 'safety'],
  ['A140', A('both good and bad for safety', 46), 'chime', -22, 'good and bad'],
  ['A141', S('good-side'), 'whoosh_soft', -20, 'the good side'],
  ['A142', A('tools built for one', 47), 'marimba', -23, 'tools port'],
  ['A143', A('remove hidden backdoors', 47), 'latch', -23, 'backdoors'],
  ['A144', A('refuse harmful requests', 47), 'chime', -22, 'refusals'],
  ['A145', S('forgetting'), 'whoosh_soft', -20, 'forgetting'],
  ['A146', A('a different key might still open it', 47), 'latch', -23, 'different key'],
  ['A147', S('bad-side'), 'whoosh_act', -19, 'the bad side'],
  ['A148', A('port an attack', 48), 'thud', -23, 'attack'],
  ['A149', S('neuralese'), 'whoosh_act', -19, 'Neuralese'],
  ['A150', A('which researchers call neuralese', 48), 'boom', -22, 'Neuralese'],

  // Act X — the close
  ['A151', S('plain-text'), 'whoosh_soft', -20, 'plain text'],
  ['A152', A('fragile opportunity', 49), 'thud', -23, 'fragile'],
  ['A153', S('not-this'), 'whoosh_soft', -20, 'not this'],
  ['A154', A('translating between models is easy', 50), 'chime', -22, 'translation is easy'],
  ['A155', S('next-word2vec'), 'whoosh_act', -19, 'next word2vec?'],
  ['A156', A('not yet', 52), 'thud', -23, 'not yet'],
  ['A157', A("what's proven is smaller", 52), 'chime', -22, 'what is proven'],
  ['A158', S('try-it'), 'whoosh_soft', -20, 'try it'],
  ['A159', A('try different layers', 53), 'latch', -23, 'layers'],
  ['A160', A('quarter to a third of the way', 53), 'chime', -22, '25–33%'],
  ['A161', S('chain-limit'), 'whoosh_soft', -20, 'the limit'],
  ['A162', A('everything in it is a single word', 55), 'marimba', -23, 'one word'],
  ['A163', A('chain facts together', 55), 'latch', -23, 'chain'],
  ['A164', A('trick for simple lookups', 55), 'thud', -24, 'a trick'],
  ['A165', S('close'), 'whoosh_act', -19, 'close'],
  ['A166', A('hazy research', 56), 'chime', -22, 'Hazy'],
  ['A167', A("germany's capital into paris", 56), 'chime', -20, 'Paris'],
];

const cues = rows.map(([id, time, sound, peak, note]) => ({
  id, time: +Number(time).toFixed(3), sound, peak, note,
}));
cues.sort((a, b) => a.time - b.time);
fs.writeFileSync(new URL('./sfx_cues.json', import.meta.url), JSON.stringify({
  duration: 826.31,
  target: { voice: '-14 LUFS', bgm: 'CC0 ambient, quiet under voice', sfx: '-18 to -25 dBFS peaks' },
  cues,
}, null, 2));
console.log(`wrote ${cues.length} cues, ${cues[0].time}s .. ${cues[cues.length - 1].time}s`);
