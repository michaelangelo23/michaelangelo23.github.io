import { useRef } from 'react';
import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';
import { BrandMark } from './BrandMark';
import { isAsleep } from './motionSwitch';
import { GitHubMark } from './OrgMarks';
import { useSlider } from './useSlider';

export function Header({ page, resume }: { page: string; resume: () => void }) {
  const navRef = useRef<HTMLElement>(null);
  useSlider(navRef);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#/">
          <BrandMark />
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
          <BrandMark className="brand-mark" />
          <strong>{name}</strong>
          <span>{city}</span>
        </div>
        <div className="footer-links">
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href={'mailto:' + email}>Email</a>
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
    </footer>
  );
}