import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const entry = 'A guest-ready house proves we had time to clean; we just needed an audience.';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';

await mkdir(outputDirectory, { recursive: true });
await writeFile(join(outputDirectory, 'entry.txt'), `${entry}\n`, 'utf8');
