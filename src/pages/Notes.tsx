import { useEffect } from 'react';
import { filterNotes, notes, topics, type Note, type Topic } from '../data/notes';
import { format, gpuSaving, rerank, rerankRatio, speedup, vox, voxRatio } from '../data/measurements';
import { diagram, projects, schematic } from '../data/projects';
import { hasRead, markRead } from '../utils/portfolio';
import { Chevron } from '../components/Chevron';
import { PortMap } from '../components/Silia';
import { SiliaBus } from '../components/SiliaFigures';
import { Rerank, VoxChart } from '../components/Benchmarks';
import { useDrawer } from '../components/useDrawer';
import { navigate } from '../utils/navigation';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function formatDate(iso: string) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  const month = MONTHS[Number(m[2]) - 1];
  return month ? `${Number(m[3])} ${month} ${m[1]}` : iso;
}

function NoteLink({ note, className = '' }: { note: Note; className?: string }) {
  return (
    <a
      href={'#/notes/' + note.slug}
      className={[hasRead(note.slug) ? 'read' : '', className].filter(Boolean).join(' ')}
    >
      {note.title}
    </a>
  );
}

export function NoteRows({ items, asH2 = false }: { items: readonly Note[]; asH2?: boolean }) {
  return (
    <div className="editorial-list">
      {items.map(n => (
        <div key={n.slug} className="editorial-row row-link">
          <div className="row-link-body">
            <time className="small muted num" dateTime={n.date}>{n.date}</time>
            {asH2 ? <h2><NoteLink note={n} className="row-target" /></h2> : <h3><NoteLink note={n} className="row-target" /></h3>}
            <p className="small muted">{topics[n.topic]}</p>
          </div>
          <Chevron />
        </div>
      ))}
    </div>
  );
}

export function Notes({ topic }: { topic: Topic }) {
  const railItems = (Object.keys(topics) as Topic[])
    .map(key => ({ key, text: topics[key], count: filterNotes(key).length }))
    .filter(item => item.count > 0 || item.key === topic);

  return (
    <div className="wrap page-wrap">
      <div className="section-head">
        <div className="section-head-copy">
          <h1 tabIndex={-1}>Notes</h1>
          <p>Short write-ups checking specific numbers and design choices against source files.</p>
        </div>
      </div>

      <div className="notes-layout">
        <aside className="notes-rail" aria-label="Filter notes by topic">
          {railItems.map(item => (
            <button
              key={item.key}
              type="button"
              aria-pressed={topic === item.key}
              onClick={() => { if (item.key !== topic) navigate('#/notes?topic=' + item.key); }}
            >
              <span>{item.text}</span>
              <span className="num muted">{item.count}</span>
            </button>
          ))}
        </aside>

        <div>
          <NoteRows asH2 items={filterNotes(topic)} />
          {topic === 'rf' && (
            <p className="prose section-spacer">
              No radio (RF) or 6G notes yet. I have no measurements of my own in this area, so there is nothing to write up.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Body({ slug }: { slug: Note['slug'] }) {
  switch (slug) {
    case 'vox-vs-deepfilter':
      return (
        <>
          <p>
            On the same recording, the official Rust tool took {format(vox.rust.time)}. The native vox engine took {format(vox.gpu.time)} with the CPU and integrated GPU working together. Energy fell from {format(vox.rust.energy)} to {format(vox.gpu.energy)}.
          </p>
          <p>
            The important distinction is what each command did to the audio. The studioBroadcast preset masters the output too, so I left it out of the speedup calculation.
          </p>
          <VoxChart />
        </>
      );
    case 'vox-integrated-gpu':
      return (
        <>
          <p>
            How much of the difference comes from the GPU? Comparing against deepFilter changes both the implementation and the hardware path. I compared two runs of the same native engine instead.
          </p>
          <p>
            With four AVX2 threads, denoising took {format(vox.cpu.time)}. Adding the Intel GPU through OpenCL 3.0 brought that down to {format(vox.gpu.time)}. That saves {vox.cpu.time.value - vox.gpu.time.value} ms, or {gpuSaving.toFixed(1)}% of CPU-only time.
          </p>
          <VoxChart />
        </>
      );
    case 'velauma-int4':
      return (
        <>
          <p>
            The CPU and integrated GPU share physical RAM. Passing the same pages through udmabuf lets the shader read the vectors without a host-to-GPU copy. SHA-NI handles the integrity checks.
          </p>
          <p>
            On the million-vector workload, four CPU threads took {format(rerank[0])} at 4-bit and {format(rerank[1])} at 8-bit. The 4-bit GPU reranking path took {format(rerank[3])} ({rerankRatio.toFixed(2)}x vs 4-bit CPU, {speedup(rerank[1].value, rerank[3].value).toFixed(2)}x vs 8-bit CPU) with {format(rerank[5])} reranking verification overhead vs unverified GPU reranking. It caught {format(rerank[6])} tamper cases.
          </p>
          <Rerank />
        </>
      );
    case 'lm35':
      return (
        <>
          <p>
            Unit 3 needs a range of -20 °C to 0 °C. The ADC0804 needs a nonnegative difference between its inputs, even when the LM35 is below freezing.
          </p>
          <p>
            Two 1N4148 diodes lift the sensor’s ground. A 10 kΩ / 2.46 kΩ divider shifts <code>VIN-</code> to 0.987 V. The +12 V supply leaves the LM35 enough headroom.
          </p>
          <p>
            At one degree per count, the design maps -30 °C to a count of zero. The display conversion is simple.
          </p>
          <pre><code>T = ADC - 30</code></pre>
        </>
      );
    case '74ls138':
      return (
        <>
          <p>
            The decoder selects eight-address windows from <code className="hex">80H</code> through <code className="hex">BFH</code> (<code>A6 = 0</code>, <code>A7 = 1</code>, <code>M/IO = 0</code>). Because <code>A0</code> is not decoded here and the devices sit on the low byte of the data bus, the circuit uses only the even ports inside each window. The figure and table show both.
          </p>
          <SiliaBus />
          <PortMap />
          <p>
            The three temperature converters share a part number but have separate selects. Reading <code className="hex">B8H</code> selects Unit 3 through <code>/Y7</code>.
          </p>
        </>
      );
  }
}

function Check({ slug }: { slug: Note['slug'] }) {
  switch (slug) {
    case 'vox-vs-deepfilter':
      return (
        <p>
          I divided the denoise-only times in the <a href={vox.gpu.time.source.url}>vox README</a>. The quotient is {voxRatio.toFixed(4)}, which rounds to {voxRatio.toFixed(1)}. The run count and variance were not recorded.
        </p>
      );
    case 'vox-integrated-gpu':
      return (
        <p>
          I subtracted the GPU-assisted time from the CPU-only time in the <a href={vox.gpu.time.source.url}>vox README</a>, then divided by the CPU-only time. The result rounds to {Math.round(gpuSaving)}%. The missing trial count limits this comparison to the recorded clip.
        </p>
      );
    case 'velauma-int4':
      return (
        <p>
          I compared the INT4 entries in <a href={rerank[0].source.url}><code>phase2Rerank.json</code></a> across 10 rotated trials after one warmup. Both paths ranked the same 8 queries with topK=10. This measures the entire path and cannot isolate the savings from udmabuf alone.
        </p>
      );
    case 'lm35':
      return (
        <p>
          I followed the Unit 3 inputs on the <a href={schematic}>Rev v4.2 schematic</a> and checked the offset against the <a href={diagram}>ADC scale</a>. These are design and simulation values. I have no physical board measurements.
        </p>
      );
    case '74ls138':
      return (
        <p>
          I traced the chip-select lines from the 74LS138 to each device in the <a href={diagram}>system block diagram</a> and compared the even addresses with the <a href={schematic}>KiCad schematic</a>.
        </p>
      );
  }
}

export function Article({ note, heading, inDrawer = false, returnFocusId }: { note: Note; heading?: string; inDrawer?: boolean; returnFocusId?: string }) {
  useEffect(() => { markRead(note.slug); }, [note]);
  const i = notes.indexOf(note);
  const project = projects.find(p => p.slug === note.project)!;

  return (
    <div className={inDrawer ? '' : 'wrap page-wrap'}>
      <article className="article">
        {inDrawer ? <h2 id="drawer-title">{note.title}</h2> : <h1 tabIndex={-1}>{note.title}</h1>}
        <div className="byline small">
          <span>{topics[note.topic]}, <time dateTime={note.date}>{formatDate(note.date)}</time></span>
          <a data-return-focus-id={returnFocusId} href={'#/projects/' + project.slug}>About {project.name}</a>
        </div>
        <h2 id={note.heading} data-target={heading === note.heading || undefined}>{note.section}</h2>
        <Body slug={note.slug} />
        <h2 id="how-i-checked-this" data-target={heading === 'how-i-checked-this' || undefined}>How I checked this</h2>
        <Check slug={note.slug} />
        <p>Found a mistake? <a href={project.url + '/issues/new'}>Open an issue on GitHub.</a></p>
        {!inDrawer && (
          <nav className="siblings" aria-label="Adjacent notes">
            {i > 0 && <div>Newer<br /><NoteLink note={notes[i - 1]} /></div>}
            {i < notes.length - 1 && <div>Older<br /><NoteLink note={notes[i + 1]} /></div>}
          </nav>
        )}
      </article>
    </div>
  );
}

export function NoteDrawer({ note, onClose, returnFocusId }: { note: Note | null; onClose: () => void; returnFocusId?: string }) {
  const { kept, dialog } = useDrawer(note, onClose);
  return (
    <dialog className="drawer" aria-labelledby="drawer-title" {...dialog}>
      {kept && (
        <div>
          <div className="dialog-bar">
            <a data-return-focus-id={returnFocusId} href={'#/notes/' + kept.slug} onClick={onClose}>Open the full page</a>
            <button type="button" className="bar-close" onClick={() => dialog.ref.current?.close()}>Close</button>
          </div>
          <div key={kept.slug} className="drawer-scroll">
            <Article note={kept} inDrawer returnFocusId={returnFocusId} />
          </div>
        </div>
      )}
    </dialog>
  );
}