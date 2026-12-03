import { hook, nofinetune, twelve, name, roadmap } from './act1_hook.js';
import {
  word2vec, twomaps, dictionary, today, drift, cave, evidence, twoGrids,
  wrongAddress, thesis,
} from './act2_maps.js';
import {
  facts, lookup, keyNumbers, threeSteps, gridProblem, twoClouds, procrustes,
  pairs, ceiling,
} from './act3_mechanism.js';
import { fancier, twist, chain, sharedspace } from './act4_twist.js';
import { third, tip, inside, dark, stored, recover } from './act5_hidden.js';
import { interstellar, book, poc } from './act6_lookup.js';
import { claims, claim1, claim2, scope } from './act7_claims.js';
import { crispr, adapterScene, epfl, bothright } from './act8_crispr.js';
import { safety, goodside, forget, badside, neuralese } from './act9_safety.js';
import {
  plaintext, notthis, next, tryit, chainlimit, close,
} from './act10_close.js';

const fadeIn = new Set(['roadmap', 'facts', 'next-word2vec']);

const scenes = [
  hook,
  nofinetune,
  twelve,
  name,
  roadmap,
  word2vec,
  twomaps,
  dictionary,
  today,
  drift,
  cave,
  evidence,
  twoGrids,
  wrongAddress,
  thesis,
  facts,
  lookup,
  keyNumbers,
  threeSteps,
  gridProblem,
  twoClouds,
  procrustes,
  pairs,
  ceiling,
  fancier,
  twist,
  chain,
  sharedspace,
  third,
  tip,
  inside,
  dark,
  stored,
  recover,
  interstellar,
  book,
  poc,
  claims,
  claim1,
  claim2,
  scope,
  crispr,
  adapterScene,
  epfl,
  bothright,
  safety,
  goodside,
  forget,
  badside,
  neuralese,
  plaintext,
  notthis,
  next,
  tryit,
  chainlimit,
  close,
];

export default scenes.map((scene) => ({ ...scene, hardCut: scene.hardCut ?? !fadeIn.has(scene.id) }));
