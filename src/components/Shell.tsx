import { useState } from 'react';
import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';

declare const __BUILD_DATE__: string;
export function Header({ page, open }: { page: string; open: () => void }) {
  return <header className="site-header">
    <div className="wrap header-row">
      <a className="brand" href="#/">{name}</a>
      <nav aria-label="Main">{nav.map(label =>
        <a key={label} data-label={label} href={pageLink(label)}
          aria-current={page === label.toLowerCase() ? 'page' : undefined}>{label}</a>)}</nav>
      <button className="search-button" onClick={open} aria-haspopup="dialog">
        Search <span>{/Mac|iPad|iPhone/.test(navigator.platform) ? 'Cmd' : 'Ctrl'} K</span>
      </button>
    </div>
  </header>;
}

export function Footer() {
  const [choice, setChoice] = useState(() => {
    try { return localStorage.getItem('theme') || 'system'; } catch { return 'system'; }
  });
  function choose(value: string) {
    setChoice(value);
    try {
      localStorage.setItem('theme', value);
      dispatchEvent(new Event('themechange'));
    } catch {
      document.documentElement.dataset.theme = value === 'system'
        ? matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' : value;
    }
  }
  return <footer className="small"><div className="wrap">
    <div className="footer-line">
      <span>{name}, {city}</span> · <a href={github}>GitHub</a> · <a href={linkedin}>LinkedIn</a> · <a href={'mailto:' + email}>Email</a> ·
      <div role="group" aria-label="Theme" className="themes">
        {['System', 'Light', 'Dark'].map(label => <button key={label} aria-pressed={label.toLowerCase() === choice}
          onClick={() => choose(label.toLowerCase())}>{label}</button>)}
      </div>
    </div>
    <p>Built on {__BUILD_DATE__}. Repository dates checked on 2026-12-25.</p>
  </div></footer>;
}
