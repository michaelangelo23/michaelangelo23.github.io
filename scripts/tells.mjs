import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const rules = {
  'T1-T3': /bg-(gradient|linear|radial|conic)|(linear|radial|conic)-gradient\(|bg-clip-text|blur-/i,
  T7: /text-(white|black)\/\d+/,
  'T12 T14': /rounded-(full|xl|2xl|3xl)/,
  T17: /\buppercase\b|\btracking-wid/,
  T18: /['">]\s*0\d\s*(\/\/|\/|\.)\s/,
  T22: /lucide-react|react-icons|@heroicons/,
  T28: /\bfont-mono\b/,
  T35: /passionate|cutting-edge|seamless|blazing|robust|innovative|state-of-the-art|comprehensive|leverage|leveraging|showcase|showcasing/i,
  'T45 T54 T55': /\banimate-|framer-motion|from\s*['"]motion|whileInView|hover:(-?translate|scale)|\btransition-all\b/,
  'T59-T61': /(drop-)?shadow-(?!none)|backdrop-/,
  T62: /coming soon|stay tuned/i,
  T66: /(min-)?h-screen|100vh/,
  T73: /\boutline-none\b/,
  T81: /Vite \+ React|vite\.svg/i,
  'Absolute URL': /\b(src|href)=["']\/(?!\/|src\/)/,
  'Long dash or emoji': /\u2014|\p{Emoji_Presentation}/u,
};

function* sources(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) yield* sources(file);
    else if (/\.(tsx?|css|html|md|json)$/.test(file)) yield file;
  }
}
for (const file of ['index.html', ...sources('src')]) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (line.includes('tell-ok') || line.includes(': initial;')) return;
    for (const [id, rule] of Object.entries(rules)) {
      if (id === 'T73' && line.includes('focus-visible')) continue;
      if (rule.test(line)) {
        console.error(file + ':' + (index + 1), id, line.trim());
        process.exitCode = 1;
      }
    }
  });
}
if (!process.exitCode) console.log('No tells found');
