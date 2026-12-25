import { readdirSync, readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';

const rules = {
  'T1-T3': /bg-(gradient|linear|radial|conic)|(linear|radial|conic)-gradient\(|bg-clip-text|blur-/i,
  T7: /text-(white|black)\/\d+/,
  'T12 T14': /rounded-(full|xl|2xl|3xl)/,
  T17: /\buppercase\b|\btracking-wid/,
  T18: /['">]\s*0\d\s*(\/\/|\/|\.)\s/,
  T22: /lucide-react|react-icons|@heroicons/,
  T28: /\bfont-mono\b/,
  T35: /passionate|cutting-edge|seamless|blazing|robust|innovative|state-of-the-art|comprehensive|leverage|leveraging|showcase|showcasing/i,
  'T45 T54': /\banimate-|framer-motion|from\s*['"]motion|whileInView|IntersectionObserver|animation-timeline/i,
  T55: /hover:(-?translate|scale|shadow)/i,
  T58: /\btransition-all\b|transition\s*:\s*all\b|\binfinite\b|\bwill-change\s*:/i,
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

const files = ['index.html', ...sources('src')];
const motionFile = normalize('src/styles/motion.css');
const motionText = readFileSync(motionFile, 'utf8');
if (!/prefers-reduced-motion\s*:\s*reduce/.test(motionText)) {
  console.error(motionFile + ': missing prefers-reduced-motion: reduce block');
  process.exitCode = 1;
}

let tellOkCount = 0;
for (const file of files) {
  const norm = normalize(file);
  const text = readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);

  // enforce max one Mascot per component file and never inside Header/Shell header
  const mascotUses = (text.match(/<Mascot\b/g) || []).length;
  if (mascotUses > 1 && !norm.endsWith('App.tsx')) {
    console.error(file + ': more than one <Mascot> in one file (' + mascotUses + ')');
    process.exitCode = 1;
  }
  const headerMatch = text.match(/<header\b[\s\S]*?<\/header>/i);
  if (headerMatch && /<Mascot\b/.test(headerMatch[0])) {
    console.error(file + ': <Mascot> must not sit inside <header>');
    process.exitCode = 1;
  }

  lines.forEach((line, index) => {
    if (line.includes('tell-ok')) {
      tellOkCount += 1;
      if (!/tell-ok\s*:\s*\S+/.test(line)) {
        console.error(file + ':' + (index + 1), 'tell-ok missing reason', line.trim());
        process.exitCode = 1;
      }
      return;
    }
    if (line.includes(': initial;')) return;
    if (norm.endsWith('.css') && norm !== motionFile && /\btransition\s*:/.test(line)) {
      console.error(file + ':' + (index + 1), 'transition outside motion.css', line.trim());
      process.exitCode = 1;
    }
    if (norm === motionFile) {
      for (const m of line.matchAll(/(\d+)\s*ms\b/g)) {
        if (Number(m[1]) > 240) {
          console.error(file + ':' + (index + 1), 'T58 >240ms', line.trim());
          process.exitCode = 1;
        }
      }
    }
    for (const [id, rule] of Object.entries(rules)) {
      if (id === 'T73' && line.includes('focus-visible')) continue;
      if (rule.test(line)) {
        console.error(file + ':' + (index + 1), id, line.trim());
        process.exitCode = 1;
      }
    }
  });
}

if (tellOkCount > 2) {
  console.error('Too many tell-ok exceptions:', tellOkCount, '(max 2)');
  process.exitCode = 1;
}
if (!process.exitCode) console.log('No tells found');
