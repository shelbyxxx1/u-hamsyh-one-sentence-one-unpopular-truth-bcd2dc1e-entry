import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const entry = 'A guest-ready house proves we had time to clean; we just needed an audience.';
function resolveOutputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || '/output';
}
const outputDirectory = resolveOutputDirectory();
const entryFilePath = join(outputDirectory, 'entry.txt');

await mkdir(outputDirectory, { recursive: true });
await writeFile(entryFilePath, `${entry}\n`, 'utf8');
