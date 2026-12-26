import { useRef, useState } from 'react';
import { evaluation, format, vox, voxRatio } from '../data/measurements';
import { certificates, experience, github, school } from '../data/profile';
import { projects } from '../data/projects';
import { TerminalCard } from './ColorPanel';
import { useSlider } from './useSlider';

type TabId = 'whoami' | 'velauma' | 'vox' | 'silia';

type TabDef = {
  id: TabId;
  label: string;
  filename: string;
  cmd: string;
  rows: readonly { k: string; v: string; pass?: boolean }[];
  note: string;
  href: string;
  cta: string;
};

const TABS: readonly TabDef[] = [
  {
    id: 'whoami',
    label: 'whoami',
    filename: 'profile.txt',
    cmd: '$ whoami --summary',
    rows: [
      { k: 'location', v: 'Cebu City, Philippines' },
      { k: 'degree', v: school + ', BS CpE (2024 - 2028)' },
      { k: 'repair', v: experience.place + ', ' + experience.dates },
      { k: 'roles', v: 'COO, GDGoC - San Carlos; Exec. Sec., USC CEC' },
    ],
    note: `${projects.length} projects · ${certificates.length} certificates`,
    href: '#/about',
    cta: 'Open About',
  },
  {
    id: 'velauma',
    label: 'velaUma',
    filename: 'results/evalPhaseBV241.json',
    cmd: '$ cat results/evalPhaseBV241.json',
    rows: [
      { k: 'Recall@5', v: format(evaluation[0]) + ' (296 positive queries)' },
      { k: 'MRR@10', v: format(evaluation[1]) },
      { k: 'Top-1 / OOD', v: format(evaluation[2]) + ' / ' + format(evaluation[3]) },
      { k: 'p50 / p95', v: format(evaluation[4]) + ' / ' + format(evaluation[5]) },
      { k: 'HDD read', v: format(evaluation[6]), pass: true },
    ],
    note: 'Athlon 200GE · Vega 3 · 331 queries',
    href: '#/projects/velauma',
    cta: 'velaUma details',
  },
  {
    id: 'vox',
    label: 'vox',
    filename: 'README.md@acac128',
    cmd: '$ grep -E "ms|J" README.md',
    rows: [
      { k: 'deepFilter', v: format(vox.rust.time) + ' · ' + format(vox.rust.energy) },
      { k: 'CPU 4T AVX2', v: format(vox.cpu.time) + ' · ' + format(vox.cpu.energy) },
      { k: 'CPU + iGPU', v: format(vox.gpu.time) + ' · ' + format(vox.gpu.energy) },
      { k: 'Speedup', v: voxRatio.toFixed(1) + 'x denoise-only' },
    ],
    note: 'Core i3-10110U · 47.36 s voiceover · runs unrecorded',
    href: '#/projects/vox',
    cta: 'vox details',
  },
  {
    id: 'silia',
    label: 'Silia',
    filename: 'kicad/erc.rpt',
    cmd: '$ cat kicad/erc.rpt | tail -n 1',
    rows: [
      { k: 'CPU', v: 'Intel 8086, minimum mode' },
      { k: 'I/O decode', v: '74LS138, 80H to BFH (even ports)' },
      { k: 'Unit 3', v: 'LM35 + 2 diodes, reads to -30 °C' },
      { k: 'KiCad ERC', v: '0 errors, 49 warnings', pass: true },
    ],
    note: 'Schematic & Proteus simulation · no PCB layout',
    href: '#/projects/silia',
    cta: 'Silia details',
  },
];

export function HeroTerminal() {
  const [active, setActive] = useState<TabId>('velauma');
  const tabsRef = useSlider<HTMLDivElement>(active);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = TABS.find(t => t.id === active) ?? TABS[0];

  const selectAt = (idx: number) => {
    const next = (idx + TABS.length) % TABS.length;
    setActive(TABS[next].id);
    btnRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((['Meta', 'Control', 'Shift', 'Alt'] as const).some(m => e.getModifierState(m))) return;
    const idx = TABS.findIndex(t => t.id === active);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectAt(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectAt(idx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectAt(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectAt(TABS.length - 1);
    }
  };

  return (
    <TerminalCard
      filename={current.filename}
      headerRight={
        <div
          ref={tabsRef}
          className="terminal-tabs slider"
          role="tablist"
          aria-label="Inspect profile and project readings"
          onKeyDown={onKeyDown}
        >
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              ref={el => { btnRefs.current[i] = el; }}
              id={`term-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={tab.id === active}
              aria-controls={`term-panel-${tab.id}`}
              tabIndex={tab.id === active ? 0 : -1}
              className="mono"
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="terminal-panes mono">
        {TABS.map(tab => (
          <div
            key={tab.id}
            id={`term-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`term-tab-${tab.id}`}
            className="pane"
            data-on={tab.id === active ? '' : undefined}
            aria-hidden={tab.id !== active}
          >
            <div className="terminal-cmd">
              <span>{tab.cmd}</span>
              {tab.id === active && <span className="caret" aria-hidden="true" />}
            </div>
            <dl className="terminal-dl">
              {tab.rows.map(row => (
                <div key={row.k}>
                  <dt>{row.k}</dt>
                  <dd>
                    {row.v}{' '}
                    {row.pass && <span className="pass-tag">PASS</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="terminal-foot mono">
        <span>{current.note}</span>
        <span>
          <a href={current.href}>{current.cta}</a>
          {active === 'whoami' && <> · <a href={github}>@michaelangelo23</a></>}
        </span>
      </div>
    </TerminalCard>
  );
}