// news-image-20261127 entry (Node 22, standard library only).
// The image is stored beside this file as entry.png.b64: a one-page
// broadsheet front page summing up the world news of Friday 27 November
// 2026 — 15 verified stories (3 leads + 12 numbered cards) across 6 regions,
// plus a DATE CHECK box that leaves older news out. The program decodes the
// base64 (a single line, because the GitHub connector pushes text files
// only) and writes the JPEG to the output directory the grader provides.
// The decode is deterministic, so two runs always write identical files.
// The output name stays entry.png even though the bytes are a JPEG — the
// gate tells PNG from JPEG by the first bytes, not the name.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
const jpg = Buffer.from(readFileSync(join(here, 'entry.png.b64'), 'utf8').trim(), 'base64');
// Guard against a corrupt payload: the stored bytes must be a JPEG
// (SOI marker FF D8) and end with the EOI marker (FF D9).
if (jpg.length < 4 || jpg[0] !== 0xff || jpg[1] !== 0xd8 || jpg[jpg.length - 2] !== 0xff || jpg[jpg.length - 1] !== 0xd9) {
  throw new Error('entry.png.b64 does not decode to a whole JPEG');
}
writeFileSync(target, jpg);
