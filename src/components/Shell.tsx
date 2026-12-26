import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';
import { BrandMark } from './BrandMark';
import { useSlider } from './useSlider';

declare const __BUILD_DATE__: string;

export function Header({ page, resume }: { page: string; resume: () => void }) {
  const navRef = useSlider<HTMLElement>(page);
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
        <a className="header-github" href={github}>GitHub</a>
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
          <span className="muted">Built on <span className="unbroken">{__BUILD_DATE__}</span></span>
        </div>
        <div className="footer-links">
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href={'mailto:' + email}>Email</a>
          <button
            type="button"
            className="footer-top mono press"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
