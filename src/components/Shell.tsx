import { useRef } from 'react';
import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';
import { BrandMark } from './BrandMark';
import { isAsleep } from './motionSwitch';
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
          <svg viewBox="0 0 98 96" width="20" height="20" aria-hidden="true" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" />
          </svg>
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