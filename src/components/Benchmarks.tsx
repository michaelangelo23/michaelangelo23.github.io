import {
  type Measurement, batch, bus, evaluation, format, goldenEval, latency, rerank, rerankRatio,
  sched, storage, thermal, transient, voice, vox, voxRatio,
} from '../data/measurements';

export function Source({ data, conditions = data.conditions }: { data: Measurement; conditions?: string }) {
  const { source, runs } = data;
  const path = <code>{source.file}</code>;
  return <p className="source small">{conditions} {runs === null
    ? 'Run count not recorded' + (source.commit ? ' in readme' : '')
    : runs === 1 ? '1 run' : runs + ' trials'}. {source.url ? <a href={source.url}>{path}</a> : path}
    {source.commit && <> at <code>{source.commit}</code></>}</p>;
}

export function Results({ title, data }: { title: string; data: typeof evaluation }) {
  return <div className="result">
    <h3>{title}</h3>
    <table aria-label={title}><tbody>{data.map(m => <tr key={m.label}>
      <th scope="row">{m.label}</th><td>{format(m)}</td>
    </tr>)}</tbody></table>
    <Source data={data[0]} />
  </div>;
}

type Bar = { time: typeof evaluation[number]; detail: string };
function Bars({ rows, highlight }: { rows: Bar[]; highlight: Measurement }) {
  const sorted = [...rows].sort((a, b) => a.time.value - b.time.value);
  const max = sorted[sorted.length - 1].time.value;
  return <ol className="bars small">
    {sorted.map(({ time, detail }) => <li key={time.label}>
      <div className="bar-heading"><strong>{time.label}</strong><span>{format(time)}</span></div>
      <div aria-hidden="true" className={time === highlight ? 'bar highlight' : 'bar'}
        style={{ width: time.value / max * 100 + '%' }} />
      <span className="muted">{detail}</span>
    </li>)}
  </ol>;
}

export function VoxChart() {
  return <figure>
    <h3>Time to process one voiceover</h3>
    <Bars rows={Object.values(vox).map(({ time, energy, detail }) =>
      ({ time, detail: [format(energy), detail].filter(Boolean).join(' · ') }))} highlight={vox.gpu.time} />
    <figcaption>
      <p>For denoising alone, {format(vox.rust.time)} divided by {format(vox.gpu.time)} gives {voxRatio.toFixed(1)}x to one decimal place. The README rounds this to 6.5x. The studioBroadcast run also includes mastering.</p>
      <Source data={vox.gpu.time} conditions={voice} />
    </figcaption>
  </figure>;
}

export function Rerank() {
  return <>
    <Results title="Reranking" data={rerank} />
    <p>Verified INT4 was {rerankRatio.toFixed(2)}x faster than four CPU threads on the same workload.</p>
  </>;
}
export function VelaResults() {
  return <>
    <Results title="Search quality and latency" data={evaluation} />
    <figure>
      <h3>Median total time by query class</h3>
      <Bars rows={latency.map(({ time, n, recall }) => ({
        time, detail: 'n=' + n + (recall ? ' · Recall@5 ' + format(recall) : ' · Out of distribution'),
      }))} highlight={latency[latency.length - 1].time} />
      <figcaption><Source data={evaluation[0]} /></figcaption>
    </figure>
    <Results title="Golden query set" data={goldenEval} />
    <Rerank />
    <Results title="Storage and verification" data={storage} />
    <Results title="Memory bus contention" data={bus} />
    <Results title="GPU bandwidth by scheduler" data={sched} />
  </>;
}

export function PascalResults() {
  return <>
    <Results title="Persistent batch" data={batch} />
    <Results title="One-off command" data={transient} />
    <p>The GPU lost on the smaller job. Initialization in cuInit and context setup dominated the time spent processing the vectors.</p>
    <Results title="Sustained thermal run" data={thermal} />
  </>;
}
