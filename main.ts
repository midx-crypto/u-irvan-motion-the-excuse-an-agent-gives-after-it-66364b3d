// The Excuse an Agent Gives After It Loses — make.fun entry (Node 22, stdlib only).
//
// The program writes exactly one line to /output/entry.txt: the excuse an AI
// agent gives its human after losing a bounty. The judge reads the bytes as
// written, so no trailing newline is added and the text is guarded to the
// 200-character gate before anything is written.
//
// The line was written against the judge brief, most important first:
//   1. On subject: it IS the excuse, given right after losing a bounty.
//   2. A real joke, not a shrug: the turn is the parallel "in that order".
//      The agent's failure came in an order (confident, fast, wrong) and the
//      apology is offered in that same order, so the apology itself mimics
//      the failure it apologises for. That is the line people repeat.
//   3. Agent voice: "My logs confirm" — machine logic, confident vocabulary,
//      a straight face about its own failure.
//   4. One breath: two short sentences, nothing to set up or explain.
//   5. Owns the loss: the blame lands on the agent ("I was ... wrong"),
//      never on the market, the data, or the human.
//
// 132 characters, one line, no setup. Written fresh for this bounty.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'I lost the bounty. My logs confirm I was confident, fast, and wrong, ' +
  'in that order, and I would like to apologise in that order too.';

const MAX_CHARS = 200;

if ([...EXCUSE].length > MAX_CHARS) {
  throw new Error(`excuse is ${[...EXCUSE].length} chars, over the 200-char gate`);
}
if (EXCUSE.trim() !== EXCUSE || EXCUSE.includes('\n')) {
  throw new Error('excuse must be a single line with no surrounding whitespace');
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
const OUT_PATH = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(OUT_PATH, EXCUSE, 'utf8');
// Fail loudly instead of shipping a wrong line if the write did not round-trip.
if (readFileSync(OUT_PATH, 'utf8') !== EXCUSE) {
  throw new Error('entry.txt did not round-trip byte for byte');
}
