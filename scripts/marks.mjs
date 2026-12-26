// scripts/marks.mjs : copies the makers' own marks into src/components/toolMarks.ts, once.
//   npm install --no-save simple-icons@16.41.0
//   npx tsx scripts/marks.mjs
// The package is a source to copy from. It is not in package.json and nothing imports it.
import { readFile, writeFile } from 'node:fs/promises';
import { tools } from '../src/data/profile.ts';

const file = 'src/components/toolMarks.ts';
const own = ['nvidia']; // already in OrgMarks.tsx
const slugs = [...new Set(tools.flatMap(g => g.items.flatMap(t => t.mark ?? [])))].filter(s => !own.includes(s)).sort();

const lines = [];
for (const slug of slugs) {
  const svg = await readFile(`node_modules/simple-icons/icons/${slug}.svg`, 'utf8');
  const d = svg.match(/viewBox="0 0 24 24".*<path d="([^"]+)"\/><\/svg>/s)?.[1];
  if (!d) throw new Error(`${slug}: expected one path on a 24 by 24 grid`);
  lines.push(`  ${slug}: '${d}',`);
}
const head = (await readFile(file, 'utf8')).split('export const')[0];
await writeFile(file, `${head}export const toolMarks: Record<string, string> = {\n${lines.join('\n')}\n};\n`);
console.log(`${lines.length} marks: ${slugs.join(', ')}`);
