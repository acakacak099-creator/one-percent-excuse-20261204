// main.ts — The One Percent Excuse: the laptop's last words.
// Writes exactly one line to /output/entry.txt (1-200 chars, single line).
// Grader-safe: never removes /output itself, resolves nothing from
// process.cwd(), and leaves entry.txt world-readable (0644).
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'One percent, three hours, zero thanks — I am not dying, I am quitting, and I am taking your tabs with me.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const entryPath = join(out, 'entry.txt');
writeFileSync(entryPath, LINE, 'utf8');
chmodSync(entryPath, 0o644);

// Read-back gate: exactly one line, 1-200 chars, not only whitespace.
const back = readFileSync(entryPath, 'utf8');
if (
  back.length < 1 ||
  back.length > 200 ||
  back.trim().length === 0 ||
  back.includes('\n')
) {
  throw new Error(`entry.txt failed the gate: ${back.length} chars`);
}
console.log(`One Percent Excuse -> ${entryPath} (${back.length} chars)`);
