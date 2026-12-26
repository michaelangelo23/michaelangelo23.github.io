import { city, experience, school } from '../data/profile';

const ROWS = [
  ['location', city],
  ['degree', school + ', BS CpE (2024 to 2028)'],
  ['repair', experience.place + ', ' + experience.dates.replace(' - ', ' to ')],
  ['roles', 'COO, GDGoC - San Carlos; Exec. Sec., USC CEC'],
] as const;

export function HeroTerminal() {
  return (
    <div className="terminal">
      <div className="terminal-body mono">
        <p className="terminal-cmd"><span>mncastrov@cebu:~$ whoami</span><i className="caret" aria-hidden="true" /></p>
        <dl className="terminal-dl">
          {ROWS.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="terminal-foot"><a data-focus-id="hero-about" href="#/about">About</a></p>
    </div>
  );
}
