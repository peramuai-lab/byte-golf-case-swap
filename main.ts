import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync(path).map((line) => line ^ 32 * (26 > (line | 32) - 97 >>> 0)));
}
