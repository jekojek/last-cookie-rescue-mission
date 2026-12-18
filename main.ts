// Last Cookie Excuse: A One-Line Comedy Bout — make.fun program/v1.
// One funny excuse for eating the last Christmas cookie, family
// friendly, no brands: it was not theft, it was a rescue mission,
// conducted one bite at a time. Deterministic output.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I didn't eat the last cookie; I rescued it from spending Christmas Eve " +
  'alone, one bite at a time.';

function fail(message: string): never {
  console.error(`gate fail: ${message}`);
  process.exit(1);
}

function checkLine(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 120) fail(`entry is ${chars} characters, gate is 1..120`);
  if (text.includes('\n')) fail('entry must be a single line');
  if (text.trim().length === 0) fail('entry must not be blank');
  if (text !== text.trim()) fail('entry must not carry edge whitespace');
  if (text.includes('  ')) fail('entry must not carry double spaces');
  if (/[\u0000-\u001f\u007f]/.test(text)) fail('entry contains control characters');
  if (/https?:|www\./.test(text)) fail('entry must not carry links');
  // Denial, heroism, confession — the turn lands on the last words.
  const beats = ["I didn't eat the last cookie;", 'I rescued it',
    'Christmas Eve alone,', 'one bite at a time.'];
  let at = -1;
  for (const beat of beats) {
    const found = text.indexOf(beat);
    if (found < 0) fail(`line is missing beat: ${beat}`);
    if (found <= at) fail(`beat out of order: ${beat}`);
    at = found;
  }
  return chars;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

const written = readFileSync(outPath, 'utf8');
if (!written.endsWith('\n')) fail('entry.txt must end with a newline');
const text = written.slice(0, -1);
const chars = checkLine(text);
console.log(`entry.txt written: ${chars}/120 characters`);
console.log(text);
