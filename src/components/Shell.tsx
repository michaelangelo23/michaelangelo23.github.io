import { useSyncExternalStore } from 'react';
import { city, email, github, linkedin, name } from '../data/profile';
import { nav, pageLink } from '../utils/portfolio';
import { Mascot } from './Mascot';
import { useSlider } from './useSlider';

declare const __BUILD_DATE__: string;
const CHOICES = ['system', 'light', 'dark'] as const;
type Choice = (typeof CHOICES)[number];
const readTheme = (): Choice => {
  try { return CHOICES.find((c) => c === localStorage.getItem('theme')) ?? 'system'; } catch { return 'system'; }
};
let themeChoice: Choice = readTheme();
const onTheme = (changed: () => void) => {
  addEventListener('themechange', changed);
  return () => removeEventListener('themechange', changed);
};

export function Header({ page, open }: { page: string; open: () => void }) {
  const navRef = useSlider<HTMLElement>(page);
  return <header className="site-header">
    <div className="wrap header-row">
      <a className="brand" href="#/">{name}</a>
      <nav ref={navRef} className="slider" data-empty="" aria-label="Main">{nav.map(label =>
        <a key={label} data-label={label} href={pageLink(label)}
          aria-current={page === label.toLowerCase() ? 'page' : undefined}>{label}</a>)}</nav>
      <button className="search-button press" onClick={open} aria-haspopup="dialog">
        Search <span>{/Mac|iPad|iPhone/.test(navigator.platform) ? 'Cmd' : 'Ctrl'} K</span>
      </button>
    </div>
  </header>;
}

export function Footer({ showMascot = false }: { showMascot?: boolean }) {
  const choice = useSyncExternalStore(onTheme, () => themeChoice);
  const sliderRef = useSlider<HTMLDivElement>(choice);
  function choose(value: Choice) {
    themeChoice = value;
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
      <div ref={sliderRef} role="group" aria-label="Theme" className="themes slider" data-empty="">
        {CHOICES.map(value => <button key={value} type="button" className="press" aria-pressed={value === choice}
          onClick={() => choose(value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}
      </div>
      {showMascot && <span className="footer-mascot"><Mascot scale={2} /></span>}
    </div>
    <p>Built on {__BUILD_DATE__}. Repository dates checked on 2026-12-25.</p>
  </div></footer>;
}
