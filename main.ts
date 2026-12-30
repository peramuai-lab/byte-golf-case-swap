import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
var n = readdirSync('/input')[0], b = readFileSync('/input/' + n).map(c => c ^ 32 * (c > 64 & c < 91 | c > 96 & c < 123));
10 - b.at(-1) && b.push(10);
writeFileSync('/output/' + n.slice(0, -2) + 'out', b);
