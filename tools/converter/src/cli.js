#!/usr/bin/env node
/**
 * Zippieland clean-room deterministic Exhibit Package converter CLI.
 * Usage: node tools/converter/src/cli.js [--include-car] [--no-car]
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAllExhibits } from './exhibit-builder.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..', '..');
const args = process.argv.slice(2);
const includeCar = !args.includes('--no-car');

const start = Date.now();
const { manifests } = buildAllExhibits(repoRoot, { includeCar });
const elapsed = Date.now() - start;

console.log(`Converted ${manifests.length} exhibit packages in ${elapsed} ms:`);
for (const m of manifests) {
  console.log(`  - exhibits/${m.exhibitId}: ${m.title} (${m.stats.glbBytes.toLocaleString()} B GLB)`);
}
