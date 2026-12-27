import { batch, bus, evaluation, format, goldenEval, pascal, sched, storage, thermal, transient, zero } from '../data/measurements';
import { Results, Source } from './Benchmarks';
import { Chevron } from './Chevron';
import { MerkleProofSvg } from './MerkleProofSvg';
import { Plot } from './Plot';
import { LatencyPlot, RerankPlot } from './Plots';

export function VelaResults() {
  return (
    <>
      <div>
        <p className="source small">Measured on an {zero}</p>
        <LatencyPlot />
      </div>
      <div className="sheet-pair">
        <Results title="Search quality and latency" data={evaluation} />
        <RerankPlot />
      </div>
      <MerkleProofSvg />
      <details id="more-tables">
        <summary><h3>4 more tables</h3><Chevron /></summary>
        <div className="sheet-pair">
          <Results title="Golden query set" data={goldenEval} />
          <Results title="Storage and verification" data={storage} />
          <Results title="Memory bus contention" data={bus} />
          <Results title="GPU bandwidth by scheduler" data={sched} />
        </div>
      </details>
    </>
  );
}

// separate scale per job since one run is ~40x longer than the other
function Race({ title, data, max, step }: { title: string; data: typeof batch; max: number; step: number }) {
  const [gpu, cpu, ratio] = data;
  return (
    <figure className="plot-figure">
      <h3>{title}</h3>
      <Plot rows={[gpu, cpu].map(m => ({ label: m.label, value: m.value, text: format(m), base: m === cpu }))} max={max} step={step} />
      <dl className="plot-facts"><div><dt>{ratio.label}</dt><dd className="num">{format(ratio)}</dd></div></dl>
      <figcaption><Source data={gpu} /></figcaption>
    </figure>
  );
}

export function PascalResults() {
  return (
    <>
      <div>
        <p className="source small">Measured on a {pascal}</p>
        <div className="sheet-pair">
          <Race title="Persistent batch, ms" data={batch} max={30} step={10} />
          <Race title="One-off command, ms" data={transient} max={200} step={50} />
        </div>
        <p className="small">The GPU lost on the smaller job. Initialization in cuInit and context setup took longer than processing the vectors.</p>
      </div>
      <Results title="Sustained thermal run" data={thermal} />
    </>
  );
}

const FLAGS = ['-q, --quiet', '-s, --summary', '-v, --verbose', '-A, --all', '--quick', '--security', '--malware', '--forensic', '--show-imports', '--show-exports', '--only-hashes'];

export function Flags({ url }: { url?: string }) {
  return (
    <figure className="plot-figure">
      <h3>Command line</h3>
      <ul className="flags">{FLAGS.map(flag => <li key={flag}><code>{flag}</code></li>)}</ul>
      <figcaption><a href={url + '#command-line-options'}>Documented CLI flags from readme</a></figcaption>
    </figure>
  );
}
