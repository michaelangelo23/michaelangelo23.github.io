import { type Certificate, certificates } from '../data/profile';
import { formatDate } from '../utils/portfolio';
import { Chevron } from './Chevron';
import { hasIssuerMark, IssuerMark } from './OrgMarks';
import { slideDetails } from './slide';

// Files that scripts/badges.mjs has saved. A missing one is not an error: the card shows its emblem.
const art = import.meta.glob<string>('../assets/badges/*.webp', { eager: true, import: 'default', query: '?url' });
const badgeOf = ({ badge }: Certificate) => badge && art[`../assets/badges/${badge.name}.webp`];

const HOSTS: Record<string, string> = {
  'www.credly.com': 'Credly', 'www.coursera.org': 'Coursera', 'learn.nvidia.com': 'NVIDIA',
  'learn.deeplearning.ai': 'DeepLearning.AI', 'www.deeplearning.ai': 'DeepLearning.AI',
};

function Card({ c }: { c: Certificate }) {
  const src = badgeOf(c);
  const host = c.url && HOSTS[new URL(c.url).hostname];
  const title = c.title.replace(c.issuer + ' ', '');
  return (
    <li className="cert">
      {src
        ? <img className="cert-art" src={src} width="96" height="96" loading="lazy" decoding="async" alt="" />
        : (
          <span className="cert-art cert-emblem" aria-hidden="true">
            <IssuerMark issuer={c.issuer} />
            <span className="mono">{c.short}</span>
          </span>
        )}
      <div>
        <h4>{c.url ? <a className="row-target" href={c.url}>{title}</a> : title}</h4>
        {host && <p className="small muted">{[host, c.issued && formatDate(c.issued)].filter(Boolean).join(', ')}</p>}
        {c.id && <p className="mono muted">{c.id}</p>}
      </div>
    </li>
  );
}

function CertGroups({ list }: { list: readonly Certificate[] }) {
  const groupIssuers = [...new Set(list.map(c => c.issuer))];
  return (
    <div className="certs">
      {groupIssuers.map(issuer => {
        const own = list.filter(c => c.issuer === issuer);
        return (
          <section key={issuer} className="cert-group" data-count={Math.min(own.length, 3)}>
            <h3>{hasIssuerMark(issuer) && <IssuerMark issuer={issuer} />}{issuer}</h3>
            <ul>{own.map(c => <Card key={c.title} c={c} />)}</ul>
          </section>
        );
      })}
    </div>
  );
}

export function Certificates() {
  const primary = certificates.filter(c => c.resume !== false);
  const more = certificates.filter(c => c.resume === false);
  return (
    <>
      <CertGroups list={primary} />
      {more.length > 0 && (
        <details id="more-certificates" className="certs-more">
          <summary onClick={slideDetails}><h3>{more.length} more certificates</h3><Chevron /></summary>
          <CertGroups list={more} />
        </details>
      )}
    </>
  );
}
