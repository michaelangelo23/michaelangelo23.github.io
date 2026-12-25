import { useEffect, useState } from 'react';
import { type Project, projects, velaFiles } from '../data/projects';
import { notes } from '../data/notes';
import { hasRead } from '../utils/portfolio';
import { VelaResults, VoxChart, PascalResults } from '../components/Benchmarks';
import { Silia } from '../components/Silia';
import emblem from '../assets/emblems/openVindexEmblemDark.webp';
import grrrs from '../assets/plates/grrrsStudioPlate.webp';
import carolink from '../assets/plates/carolinkStudioPlate.webp';
import javallama from '../assets/plates/javallamaStudioPlate.webp';

function Emblem() {
  const root = document.documentElement;
  const [theme, setTheme] = useState(root.dataset.theme);
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(root.dataset.theme));
    observer.observe(root, { attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, [root]);
  return theme === 'dark' && <img className="emblem" src={emblem} width="512" height="512" alt="" loading="lazy" decoding="async" />;
}
const plates: Record<string, [string, number, number]> = {
  grrrs: [grrrs, 760, 666], carolink: [carolink, 847, 770], javallama: [javallama, 917, 724],
};
function Documentation({ project }: { project: Project }) {
  switch (project.slug) {
    case 'velauma': return <>
      <VelaResults />
      <h3>Source files</h3>
      <ul>{velaFiles.map(file => <li key={file}><a href={project.url + '/blob/main/' + file}><code>{file}</code></a></li>)}</ul>
    </>;
    case 'vox': return <VoxChart />;
    case 'silia': return <Silia />;
    case 'openvindex': return <><Emblem /><PascalResults /></>;
    case 'malaware': return <figure>
      <figcaption><a href={project.url + '#command-line-options'}>Documented CLI flags from readme</a></figcaption>
      <pre><code>{'-q, --quiet\n-s, --summary\n-v, --verbose\n-A, --all\n--quick\n--security\n--malware\n--forensic\n--show-imports\n--show-exports\n--only-hashes'}</code></pre>
    </figure>;
    default: {
      const [src, width, height] = plates[project.slug];
      return <figure className="figure plate">
        <img src={src} width={width} height={height} loading="lazy" decoding="async" alt={project.name + ' concept render'} />
        <figcaption>Concept render, not an application screenshot.</figcaption>
      </figure>;
    }
  }
}

function ProjectRow({ p, target }: { p: Project; target: boolean }) {
  const related = notes.filter(n => n.project === p.slug);
  const [initial] = useState(() => target || (
    matchMedia('(min-width: 768px)').matches && ['vox', 'silia'].includes(p.slug)
  ));
  return <details id={p.slug} className="project-drawer" open={initial} data-target={target || undefined}>
    <summary className="row">
      <h2>{p.name}</h2>
      <div><p>{p.summary}</p><p className="stack small">{p.stack}</p></div>
      <div className="status small">{p.status}{p.date && <time dateTime={p.date}>Last commit {p.date}</time>}</div>
    </summary>
    <div className="in">
      <div className="drawer">
        <p className="prose">{p.detail}</p>
        <div className="actions small"><a href={'#/projects/' + p.slug}>Direct link</a>
          {p.url ? <a href={p.url}>GitHub repository</a> : <span>No public repository</span>}
        </div>
        <Documentation project={p} />
        <h3>What it does not do</h3>
        <p className="prose">{p.limits}</p>
        {related.length > 0 && <>
          <h3>Related notes</h3>
          <ul>{related.map(n => <li key={n.slug}><a className={hasRead(n.slug) ? 'read' : ''} href={'#/notes/' + n.slug}>{n.title}</a></li>)}</ul>
        </>}
      </div>
    </div>
  </details>;
}

export function Projects({ slug }: { slug?: string }) {
  return <>
    <h1 tabIndex={-1}>Projects</h1>
    <div className="project-list">{projects.map(p => <ProjectRow key={p.slug} p={p} target={p.slug === slug} />)}</div>
    <section className="section">
      <h2>On the Bench</h2>
      <div className="row">
        <h3>Epson L5290 reverse engineering</h3>
        <div className="prose">
          <p>I salvaged five modules intact from an Epson EcoTank L5290.</p>
          <ul className="parts">
            <li>CG85 PNL panel with TC74VHC165FT, 595FT and 164FT shift registers</li>
            <li>GPM1149A3 1.44-inch color TFT</li>
            <li>J26H006 B05 Realtek RTL8723DU 3.3 V Wi-Fi and Bluetooth card</li>
            <li>2208570-02 power supply, approximately 42 V</li>
            <li>2208548 01 mainboard with W25Q128 and W25Q64 SPI flash</li>
          </ul>
          <p>I also kept an EU-236W fax donor. My next step is to map continuity on <code>CN1</code> with a multimeter while the panel is unpowered, before driving it with an ESP32.</p>
        </div>
        <p className="small muted">Paused since 2026-12-18<br />No public repository</p>
      </div>
    </section>
  </>;
}
