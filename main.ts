import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
var n = readdirSync('/input')[0], b = readFileSync('/input/' + n).map(c => c ^ 32 * (26 > (c | 32) - 97 >>> 0));
b.at(-1) - 10 && b.push(10);
writeFileSync('/output/' + n.slice(0, -2) + 'out', b);
