import { categories, photos, type Category } from '../data/hobbies';
import { topics, type Topic } from '../data/notes';
import { certificates, city, education, email, experience, github, linkedin, name, resumeSkills, roles, website } from '../data/profile';
import { projects } from '../data/projects';

export type Route =
  | { page: 'home' | 'about' | 'resume' | 'unknown' }
  | { page: 'projects'; slug?: string }
  | { page: 'notes'; topic: Topic }
  | { page: 'note'; slug: string; heading?: string }
  | { page: 'hobbies'; cat: Category | 'all'; id?: string };

export const BENCH_TAB_IDS = ['i3', 'athlon', 'gtx'] as const;
const OLD_BENCH_TABS = ['latency', 'reranking', 'storage', 'proof']; // links shared before the tabs changed

export function parseRoute(hash: string): Route {
  const missing = { page: 'unknown' } as const;
  if (!hash || hash === '/') return { page: 'home' };
  if (!hash.startsWith('/')) return missing;
  const [path, query, extra] = hash.slice(1).split('?');
  if (extra !== undefined) return missing;
  if (path === '') {
    const params = new URLSearchParams(query);
    if (!params.size) return { page: 'home' };
    const bench = params.get('bench');
    if (params.size === 1 && bench && [...BENCH_TAB_IDS, ...OLD_BENCH_TABS].includes(bench)) {
      return { page: 'home' };
    }
    return missing;
  }
  const parts = path.split('/');
  if (parts.some(part => !/^[a-z0-9_-]+$/i.test(part))) return missing;
  const [page, slug, heading] = parts;
  if (parts.length > 3 || (slug && query)) return missing;
  if ((page === 'about' || page === 'resume') && !slug && !query) return { page };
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

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// formats 2026-12-23 as 23 Dec 2026 to match work dates
export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

export const nav = ['Projects', 'About', 'Notes', ...(photos.length ? ['Hobbies'] : [])];
export const pageLink = (title: string) => '/' + (title === 'Home' ? '' : title.toLowerCase());

export const MERKLE_NODES = [
  { id: 'ROOT', label: 'root' },
  { id: 'H03', label: 'h(0..3)' },
  { id: 'H47', label: 'h(4..7)' },
  { id: 'H01', label: 'h(0..1)' },
  { id: 'H23', label: 'h(2..3)' },
  { id: 'H45', label: 'h(4..5)' },
  { id: 'H67', label: 'h(6..7)' },
  { id: 'L0', label: 'page 0' },
  { id: 'L1', label: 'page 1' },
  { id: 'L2', label: 'page 2' },
  { id: 'L3', label: 'page 3' },
  { id: 'L4', label: 'page 4' },
  { id: 'L5', label: 'page 5' },
  { id: 'L6', label: 'page 6' },
  { id: 'L7', label: 'page 7' },
] as const;

const MERKLE_PARENT: Record<string, string> = {
  H03: 'ROOT', H47: 'ROOT',
  H01: 'H03', H23: 'H03', H45: 'H47', H67: 'H47',
  L0: 'H01', L1: 'H01', L2: 'H23', L3: 'H23',
  L4: 'H45', L5: 'H45', L6: 'H67', L7: 'H67',
};
const MERKLE_SIBLING: Record<string, string> = {
  H03: 'H47', H47: 'H03',
  H01: 'H23', H23: 'H01', H45: 'H67', H67: 'H45',
  L0: 'L1', L1: 'L0', L2: 'L3', L3: 'L2',
  L4: 'L5', L5: 'L4', L6: 'L7', L7: 'L6',
};

export function computeMerkleProof(leafIndex: number) {
  const safe = Number.isInteger(leafIndex) && leafIndex >= 0 && leafIndex <= 7 ? leafIndex : 0;
  const leafId = 'L' + safe;
  const pathNodeIds: string[] = [leafId];
  const siblingNodeIds: string[] = [];
  let cur = leafId;
  while (MERKLE_PARENT[cur]) {
    siblingNodeIds.push(MERKLE_SIBLING[cur]);
    cur = MERKLE_PARENT[cur];
    pathNodeIds.push(cur);
  }
  return { leafId, pathNodeIds, siblingNodeIds };
}

export function projectFor(slug: string) {
  const match = projects.find(p => p.slug === slug);
  if (!match) throw new Error('Missing project: ' + slug);
  return match;
}

export function resolveSavedMotion(saved: string | null): 'off' | undefined {
  if (saved === 'asleep') return 'off';
  return undefined;
}

export function initialOpenProjects(slug?: string, savedOpen: string[] = []): string[] {
  const valid = new Set(projects.map(p => p.slug));
  const list: string[] = [];
  for (const s of savedOpen) {
    if (s !== slug && valid.has(s) && !list.includes(s)) list.push(s);
  }
  if (slug && valid.has(slug)) list.push(slug);
  return list;
}

export function toggleOpenProject(openSlugs: string[], slug: string): { openSlugs: string[]; hash: string } {
  const next = openSlugs.includes(slug)
    ? openSlugs.filter(s => s !== slug)
    : [...openSlugs, slug];
  const active = next[next.length - 1];
  return { openSlugs: next, hash: active ? '/projects/' + active : '/projects' };
}

export function resumeFingerprintSource() {
  return {
    name,
    email,
    city,
    website,
    github,
    linkedin,
    resumeSkills,
    education,
    experience: {
      role: experience.role,
      place: experience.place,
      location: experience.location,
      dates: experience.dates,
      detail: experience.resumeDetail,
    },
    projects: projects.slice(0, 4).map(p => ({
      slug: p.slug,
      name: p.name,
      stack: p.stack,
      url: p.url,
      summary: p.resumeSummary ?? p.summary,
    })),
    roles,
    certificates: certificates.filter(c => c.resume !== false).map(c => ({
      issuer: c.issuer,
      title: c.title,
      id: c.id,
    })),
  };
}
