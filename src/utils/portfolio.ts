import { categories, type Category } from '../data/hobbies';
import { notes, topics, type Topic } from '../data/notes';
import { projects, velaFiles } from '../data/projects';

export type Route =
  | { page: 'home' | 'about' | 'unknown' }
  | { page: 'projects'; slug?: string }
  | { page: 'notes'; topic: Topic }
  | { page: 'note'; slug: string; heading?: string }
  | { page: 'hobbies'; cat: Category | 'all'; id?: string };

export function parseRoute(hash: string): Route {
  const missing = { page: 'unknown' } as const;
  if (!hash || hash === '#/') return { page: 'home' };
  if (!hash.startsWith('#/')) return missing;
  const [path, query, extra] = hash.slice(2).split('?');
  if (extra !== undefined) return missing;
  const parts = path.split('/');
  if (parts.some(part => !/^[a-z0-9_-]+$/i.test(part))) return missing;
  const [page, slug, heading] = parts;
  if (parts.length > 3 || (slug && query)) return missing;
  if (page === 'about' && !slug && !query) return { page };
  if (page === 'projects' && !heading && !query) {
    if (!slug) return { page };
    const match = projects.find(p => p.slug === slug.toLowerCase());
    return match ? { page, slug: match.slug } : missing;
  }
  const params = new URLSearchParams(query);
  if (page === 'notes') {
    if (slug) return { page: 'note', slug, ...(heading && { heading }) };
    const topic = params.get('topic') ?? 'all';
    if ((!params.size || (params.size === 1 && params.has('topic'))) && Object.hasOwn(topics, topic))
      return { page, topic: topic as Topic };
  }
  if (page === 'hobbies' && !heading) {
    if (slug) return { page, cat: 'all', id: slug };
    const cat = params.get('cat') ?? 'all';
    if ((!params.size || (params.size === 1 && params.has('cat'))) && (cat === 'all' || Object.hasOwn(categories, cat)))
      return { page, cat: cat as Category | 'all' };
  }
  return missing;
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export function hasRead(slug: string, store?: StorageLike) {
  try { return (store ?? localStorage).getItem('read:' + slug) === '1'; }
  catch { return false; }
}
export function markRead(slug: string, store?: StorageLike) {
  try { (store ?? localStorage).setItem('read:' + slug, '1'); }
  catch { /* Storage may be disabled. */ }
}

export const nav = ['Projects', 'About', 'Notes', 'Hobbies'];
export const pageLink = (title: string) => '#/' + (title === 'Home' ? '' : title.toLowerCase());
type Entry = { group: string; title: string; href: string; keywords: string };
const index: Entry[] = [
  ...['Home', ...nav].map((title, i) => ({
    group: 'Pages', title, href: pageLink(title),
    keywords: ['Mickel Angelo Castroverde Cebu', 'bench Epson L5290', 'resume education certificates RTech contact leadership',
      'systems GPU hardware RF 6G', 'photos repair builds setups photography'][i],
  })),
  ...projects.map(p => ({
    group: 'Projects', title: p.name, href: '#/projects/' + p.slug, keywords: [p.summary, p.stack, p.detail].join(' '),
  })),
  ...notes.map(n => ({
    group: 'Notes', title: n.title, href: '#/notes/' + n.slug, keywords: n.keywords + ' ' + n.topic,
  })),
  ...notes.map(n => ({
    group: 'Docs', title: n.section, href: '#/notes/' + n.slug + '/' + n.heading, keywords: n.keywords + ' ' + n.project,
  })),
  ...[
    ['velauma', 'Search evaluation and storage benchmarks', 'evalPhaseBV241.json evalGoldenV241.json phase1Storage.json gateG1Bus.json gateG5Scx.json ' + velaFiles.join(' ')],
    ['silia', 'Silia schematic and datasheet', 'KiCad LCD alarm Proteus'],
    ['malaware', 'MalAware CLI flags', 'PE readme options'],
    ['openvindex', 'OpenVindex inference log', 'POC_LOG.md Pascal CUDA'],
  ].map(([slug, title, keywords]) => ({ group: 'Docs', title, keywords, href: '#/projects/' + slug })),
];
export function search(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return index.filter(item => ['Pages', 'Projects'].includes(item.group));
  const titles = index.filter(item => item.title.toLowerCase().includes(q));
  return [...titles, ...index.filter(item => !titles.includes(item) && item.keywords.toLowerCase().includes(q))];
}
