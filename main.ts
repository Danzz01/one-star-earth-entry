import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW =
  'Gravity is a scam: you pay to stand up, you pay to sit down, and the floor never once offered a refund. One star.';

// Gate: the entry must be 1–250 characters and at most 2 sentences.
// Shorter is better — the tie-break favours smaller text.
const sentenceCount = REVIEW.split(/(?<=[.!?])\s+/).filter(Boolean).length;
if (REVIEW.length < 1 || REVIEW.length > 250 || sentenceCount > 2) {
  throw new Error(
    `entry outside the gate: ${REVIEW.length} chars, ${sentenceCount} sentences`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), REVIEW, 'utf8');
