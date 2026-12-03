// Timeline-only QA. Visual checks use the capture URLs in README.md.
import scenes from '../preview/js/scenes/index.js';
import { DURATION } from '../preview/js/data/timeline.js';

const ordered = scenes.slice().sort((a, b) => a.start - b.start);
let prev = 0;
let gaps = 0;
let badEnds = 0;

for (const scene of ordered) {
  if (Math.abs(scene.start - prev) > 0.02) {
    console.log(`GAP ${prev.toFixed(3)} -> ${scene.start.toFixed(3)} (${scene.id})`);
    gaps += 1;
  }
  if (scene.end <= scene.start) {
    console.log(`BAD END ${scene.id}: ${scene.start} -> ${scene.end}`);
    badEnds += 1;
  }
  prev = scene.end;
}

console.log(`scenes ${ordered.length}`);
console.log(`gaps ${gaps}`);
console.log(`bad-ends ${badEnds}`);
console.log(`timeline end ${prev.toFixed(3)}s`);
console.log(`timeline duration ${DURATION.toFixed(3)}s`);
console.log(`timeline delta ${Math.abs(prev - DURATION).toFixed(3)}s`);
console.log(Math.abs(prev - DURATION) <= 0.1 ? 'OK' : 'FAIL');
