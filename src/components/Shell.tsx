import { useRef, type CSSProperties } from 'react';
import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';
import { BeanieMark } from './mascot/BeanieMark';
import { isAsleep } from './motionSwitch';
import { GitHubMark, LinkedInMark, MailMark } from './OrgMarks';
import { useSlider } from './useSlider';

const WORDMARK = 'michaelangelo23'.split('');

export function Header({ page, resume }: { page: string; resume: () => void }) {
  const navRef = useRef<HTMLElement>(null);
  useSlider(navRef);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="/">
          <BeanieMark />
          <span>{name}</span>
        </a>
        <nav ref={navRef} className="site-nav slider" data-empty="" aria-label="Main">
          {nav.map(label => (
            <a
              key={label}
              href={pageLink(label)}
              aria-current={page === label.toLowerCase() ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-github" href={github} aria-label="GitHub" title="GitHub">
          <GitHubMark size={20} />
        </a>
        <button type="button" className="header-resume press" aria-haspopup="dialog" onClick={resume}>
          Resume
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer small">
      <div className="wrap footer-inner">
        <div className="footer-meta">
          <strong>{name}</strong>
          <span>{city}</span>
        </div>
        <div className="footer-links">
          <a className="footer-icon" href={github} aria-label="GitHub" title="GitHub"><GitHubMark size={18} /></a>
          <a className="footer-icon" href={linkedin} aria-label="LinkedIn" title="LinkedIn"><LinkedInMark size={17} /></a>
          <a className="footer-icon" href={'mailto:' + email} aria-label="Email" title="Email"><MailMark size={19} /></a>
          <button
            type="button"
            className="btn press footer-top"
            onClick={() => {
              const calm = isAsleep();
              window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
              document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
            }}
          >
            Back to top
          </button>
        </div>
      </div>
      <div className="wrap wordmark" aria-hidden="true">
        {WORDMARK.map((ch, i) => <i key={i} style={{ '--i': i } as CSSProperties}>{ch}</i>)}
      </div>
    </footer>
  );
}