// One Bold Line: Crypto and AI Predictions for 2027 — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The prediction: a named chain (Ethereum), a concrete, checkable
// milestone (the busiest wallet on it), a hard number (over $1 billion),
// and the twist that makes it bold — the wallet belongs to an AI agent
// whose private key no human alive knows. Crypto and AI compounding in
// one sentence, specific enough to be proven wrong in 2027.
const SENTENCE =
  'In 2027, the busiest wallet on Ethereum will belong to an AI agent holding over $1 billion in crypto — and no human alive will know its private key.';

// The gate is the brief itself: one line, 1 to 200 characters, no line
// breaks, no links, no wallet addresses. Character count uses code points,
// so the em dash counts as one character. Fail loudly here rather than
// shipping a bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 200 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
