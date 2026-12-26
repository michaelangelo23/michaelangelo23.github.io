import { SiliaIo } from './SiliaFigures';
import { diagram, ports, schematic } from '../data/projects';

/** wide puts a device and its function side by side where there is room, so every port is one line. Notes keep the narrow form. */
export function PortMap({ wide = false }: { wide?: boolean }) {
  return <>
    <div className="table-scroll">
      <table className="port-map" aria-label="74LS138 I/O port map">
        <thead><tr><th>Select</th><th>Window</th><th>Even ports</th><th>Device and function</th></tr></thead>
        <tbody>{ports.map(([window, even, device, role], i) => <tr key={window}>
          <th scope="row"><code>/Y{i}</code></th>
          <td><code className="hex">{window}</code></td><td><code className="hex">{even}</code></td>
          <td>{wide ? <span className="port-pair"><span>{device}</span><span>{role}</span></span> : <>{device}<br />{role}</>}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="source small">Silia, Rev v4.2. <a href={diagram}>System block diagram</a>, <a href={schematic}>KiCad schematic (PDF)</a></p>
  </>;
}
export function Silia() {
  return <>
    <figure className="plot-figure">
      <h3>Devices, ports and interrupts</h3>
      <SiliaIo />
      <figcaption><p>Orange lines are interrupts. <a href={diagram}>Original block diagram</a></p></figcaption>
    </figure>
    <div className="sheet-pair sheet-thirds">
      <div>
        <h3>Example LCD screen</h3>
        <pre><code>{'U1:+05C OK  R:OFF\nU2:+02C OK  R:OFF\nU3:-03C OK  R:OFF\n14:05:16  *PIN #STAT'}</code></pre>
      </div>
      <div>
        <h3>Datasheet</h3>
        <table className="specs" aria-label="Silia parameters"><tbody>
          <tr><th>Units watched</th><td>3 cold-storage units</td></tr>
          <tr><th>System tick</th><td>25 Hz</td></tr>
          <tr><th>Open-door alarm</th><td>After 10 s</td></tr>
          <tr><th>Alarm log</th><td>12 records in DS12887 memory</td></tr>
          <tr><th>Built as</th><td>KiCad 10.0 schematic (Rev v4.2) and Proteus 9.2 VSM simulation. KiCad ERC found 0 errors and 49 warnings.</td></tr>
          <tr><th>Unit 3 range</th><td>-20 °C to 0 °C. Reads down to -30 °C using two 1N4148 diodes and a 10 kΩ / 2.46 kΩ divider at 0.987 V.</td></tr>
        </tbody></table>
        <p className="source small">Design values from the <a href={schematic}>Rev v4.2 schematic</a> and simulation.</p>
      </div>
    </div>
    <div>
      <h3>I/O port map</h3>
      <PortMap wide />
    </div>
  </>;
}
