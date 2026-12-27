// fails the build when a banned pattern appears in src/
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT = 0; // raise it only with a reason on the line itself

// line checks
const rules = [
  ['T1-T3 gradient or glow', /\bbg-(gradient|linear|radial|conic)\b|(linear|radial|conic)-gradient\(|bg-clip-text|\bblur-|\bblur\(/],
  ['T7 text by opacity', /\btext-(white|black)\/\d+/],
  ['T12 T14 pill or big radius', /\brounded-(full|xl|2xl|3xl)\b/],
  ['T17 uppercase label', /\buppercase\b|\btracking-wid/],
  ['T18 numbered section', /['">]\s*0\d\s*(\/\/|\/|\.)\s/],
  ['T22 icon library', /lucide-react|react-icons|@heroicons|@primer\/octicons|from ['"]simple-icons/],
  ['Badge loaded from another site', /images\.credly\.com/],
  ['T28 mono outside code', /\bfont-mono\b/],
  ['T35 adjective pile', /\b(passionate|cutting-edge|seamless(ly)?|blazing|robust|innovative|state-of-the-art|comprehensive|leverag(e|ing)|showcas(e|ing))\b/i],
  ['T45 T54 T55 motion', /\banimate-|framer-motion|from ['"]motion|whileInView|hover:(-?translate|scale)|\btransition-all\b/],
  ['T54 appears on scroll', /IntersectionObserver|data-aos|animation-timeline/],
  ['T56 follows the pointer', /on(Mouse|Pointer)Move|(mouse|pointer)move|perspective\(|rotate[XY]\(/],
  ['T58 transition on everything', /transition(-property)?:\s*['"]?(all\b|[\d.]+m?s)/],
  ['T58 motion in a class name', /className=.*\b(transition|duration-\d|delay-\d|ease-(in|out|linear)\b)/],
  ['T58 time not from a token', /(transition|animation)[\w-]*:[^;]*\b(?!0s\b)[\d.]+m?s\b/],
  // any custom property, in ms or s; the block drop (380 ms) and the caret blink are the two exceptions
  ['T58 time over 240 ms', /--(?!t-drop\b|blink\b)[\w-]+:\s*(?:(?:24[1-9]|2[5-9]\d|[3-9]\d\d|\d{4,})ms|(?:0?\.(?:24[1-9]|2[5-9]|[3-9])\d*|[1-9]\d*(?:\.\d+)?)s)\b/],
  ['Motion timed in JS', /\.animate\([^;]*\b(?:duration:\s*[\d.]|iterations:\s*Infinity)/],
  ['Motion that moves layout', /(transition[\w-]*:[^;]*|^\s*)\b(width|height|top|right|bottom|left|margin|padding|grid-template-\w+|block-size|inline-size|inset(?:-[\w-]+)?)\s+(var\(--(ms|t)|[\d.]+m?s)/],
  ['Bounce or overshoot', /cubic-bezier\(\s*[\d.]+\s*,\s*(-|1\.0*[1-9]|[2-9])|cubic-bezier\([^,]+,[^,]+,[^,]+,\s*(-|1\.0*[1-9]|[2-9])|linear\([^)]*(?:[,(\s]-\d|\b(?:1\.0*[1-9]|[2-9]\d*(?:\.\d+)?)(?![\d.%]))|['"]spring['"]/],
  ['Endless motion', /\binfinite\b/],
  ['will-change left on', /will-change/],
  ['T59-T61 shadow or glass', /\b(drop-)?shadow-(?!none)|\bdrop-shadow\(|box-shadow:(?!\s*none)|backdrop-/],
  ['T62 empty state', /coming soon|stay tuned/i],
  ['T66 full-height hero', /\b(min-)?h-screen\b|100vh/],
  ['T73 focus removed', /\boutline-none\b(?!.*focus-visible)/],
  ['T81 template leftover', /Vite \+ React|vite\.svg/],
  ['Hash route is back', /\b(href|path)=[{"'`]+#\//],
  ['Search is back', /CommandPalette|\bcmdk\b|\b(meta|ctrl)Key\b|key\s*===?\s*['"]\/['"]|type=['"]search|role=['"](search|combobox)|\bCtrl\s*\+?\s*K\b/i],
  ['Banned printer is back', new RegExp(['ep', 'son'].join('') + '|L5' + '290|EU-?23' + '6W', 'i')],
  ['Middle dot between words', /\S\s*\u00b7\s*\S/],
  ['Colored left stripe', /\bborder-(?:left|inline-start)(?:-width)?\s*:(?![^;]*\btransparent\b)[^;]*\b(?:[2-9]|\d{2,})(?:\.\d+)?px\b/i],
  ['Long dash or emoji', /[\u2013\u2014\ufe0f]|\p{Emoji_Presentation}/u],
  ['Straight apostrophe in copy', /(?:^\s*|>)[A-Z][^'"`{}<>=;]*\w'(?:s|t|m|re|ve|ll|d)\b/],
  ['Picture from another host', /\bsrc=["'{`]+https?:/],
  ['Path from my machine', /\b[A-Z]:\\\w/],
  ['Skill bars', /role=['"]progressbar['"]|<progress\b|skill-bar|proficiency/i],
  ['Numbers that count up', /\b(CountUp|count-?up|useCountUp|animateNumber)\b/i],
  ['3D or WebGL', /from ['"]three['"/]|@react-three|@splinetool|getContext\(\s*['"](webgl2?|webgpu)['"]\)/i],
  ['Widgets from other hosts', /github-readme-stats|ghchart\.rshah\.org|spotify\.com\/embed|wakatime\.com|buymeacoffee\.com|ko-fi\.com/i],
  ['Logo wall or quotes', /\b(testimonial|trusted-by|marquee)\b/i],
  ['Theme switch', /data-theme|prefers-color-scheme/],
  ['Canvas glow or frame loop', /requestAnimationFrame|getContext\(|create(Linear|Radial|Conic)Gradient/],
  ['T14 radius over 8 px', /\brounded-\[|border-radius:[^;]*(?:\b(?:9|[1-9]\d+)px|[\d.](?:%|r?em)(?![\w]))/],
];

const decodeEntities = (line) => line
  .replace(/&middot;|&#0*183;|&#x0*b7;|\\u00b7/gi, '\u00b7')
  .replace(/&mdash;|&#0*8212;|&#x0*2014;|\\u2014/gi, '\u2014');

// css block checks (selector and rule sit on different lines)
const blocks = [
  ['Keyframes that move layout', /^(from|to|[\d.]+%)$/, /(^|[;\s])(width|height|top|right|bottom|left|margin|padding|inset|font-size)[\w-]*:/],
  ['Stripe drawn with a pseudo-element', /::(before|after)/, /inset:\s*\S+ auto 0 0;[^}]*\bwidth:/],
  ['T55 lift, scale or shadow on hover', /^.*:hover(?!.*::)/, /translateY\(\s*-|translate\([^)]*,\s*-|scale\(|rotate\(|box-shadow/],
  ['Lift outside the tiles and the wordmark', /^(?!.*\.(tile|wordmark)\b).*:(hover|focus-visible|focus-within|has\()/, /translate/],
  ['Keyframes started by hover', /:(hover|focus-visible|focus-within|has\()/, /animation(-name)?:\s*(?!none)/],
  ['T58 time not from a token', /./, /(transition|animation)[\w-]*:[^;]*\n[^;]*\b(?!0s\b)[\d.]+m?s\b/],
  ['Weight changes on selection', /\[aria-(pressed|selected|current|checked)/, /font-weight/],
  ['T54 hidden until something shows it', /^(?!.*(::|dialog|\.swap|starting-style|\.(pane|light|dot|pad)\b)|from$|to$|[\d.]+%$).*$/, /(^|[;\s])opacity:\s*0\s*(;|$)/],
];

// file checks
const perFile = [
  ['Transition outside motion.css', (f, s) => /\.css$/.test(f) && !f.endsWith('motion.css') && /(transition|animation)[\w-]*:(?!\s*none)|@keyframes/.test(s)],
  ['Two mascots on one page', (f, s) => (s.match(/<Mascot\w*\b/g) ?? []).length > 1],
  ['Mascot in the header', (f, s) => /(Header|Nav|Shell)\.tsx$/.test(f) && /<Mascot\w*\b/.test(s)],
  ['Mascot color used elsewhere', (f, s) => !/mascot/i.test(f) && /#(0f1520|535662|fbf8f1|2a3a72|1a2347|3f5598|d9ccb2|3a3843|77788c|a3a7b2|ebb88f|c98a60|e88a86|bd625f|7d818e|e4d6b7|6dbb5a|3c7d4a|b57f4e|7a4a2c|d8453e)\b/i.test(s)],
  ['No reduced motion rule', (f, s) => f.endsWith('motion.css') && !/prefers-reduced-motion:\s*reduce/.test(s)],
];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);

const files = ['index.html', 'README.md', ...walk('src')].filter((f) => /\.(tsx?|css|html|mdx?|json)$/.test(f));
const allowed = [];
let hits = 0;
const report = (where, name, what = '') => { hits += 1; console.log(`${where}  ${name}${what && `  "${what}"`}`); };

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  text.split('\n').forEach((line, i) => {
    if (line.includes(': initial;')) return; // theme reset
    const pass = line.match(/tell-ok:\s*(\S.{9,}?)\s*(\*\/|$)/);
    if (pass) { allowed.push(`${file}:${i + 1}  ${pass[1]}`); return; }
    if (line.includes('tell-ok')) report(`${file}:${i + 1}`, 'tell-ok without a reason');
    const decoded = decodeEntities(line);
    for (const [name, pattern] of rules) {
      const m = decoded.match(pattern);
      if (m) report(`${file}:${i + 1}`, name, m[0].trim());
    }
  });
  if (file.endsWith('.css')) {
    const css = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@starting-style\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
    for (const [, selector, body] of css.matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
      for (const [name, where, what] of blocks) {
        const m = where.test(selector.trim().replace(/\s+/g, ' ')) && body.match(what);
        if (m) report(file, name, `${selector.trim().split('\n').pop()} ${m[0].trim()}`);
      }
    }
  }
  for (const [name, test] of perFile) if (test(file, text)) report(file, name);
}

if (allowed.length) console.log(`Allowed (${allowed.length} of ${LIMIT}):\n  ${allowed.join('\n  ')}`);
if (allowed.length > LIMIT) report('src/', 'too many tell-ok lines');
console.log(hits ? `${hits} to fix` : 'No tells found');
process.exit(hits ? 1 : 0);
