import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const line = "Four friends passed on the last slice and shoved my pizza box by the milk; I'm not leftovers, I'm a standoff over who folds the cardboard.";
writeFileSync(out + '/entry.txt', line);
