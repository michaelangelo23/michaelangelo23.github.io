import { useRef } from 'react';
import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';
import { BrandMark } from './BrandMark';
import { isAsleep } from './motionSwitch';
import { useSlider } from './useSlider';

declare const __BUILD_DATE__: string;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function formatBuildDate(iso: string) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  const month = MONTHS[Number(m[2]) - 1];
  return month ? `${Number(m[3])} ${month} ${m[1]}` : iso;
}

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
          <span className="muted">Built <span className="unbroken">{formatBuildDate(__BUILD_DATE__)}</span></span>
        </div>
        <div className="footer-links">
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href={'mailto:' + email}>Email</a>
          <button
            type="button"
            className="btn press footer-top"
            onClick={() => {
              const calm = isAsleep() || matchMedia('(prefers-reduced-motion: reduce)').matches;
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