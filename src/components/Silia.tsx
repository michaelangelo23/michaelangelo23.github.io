import siliaU1 from '../assets/silia/u1.webp';
import siliaZone1 from '../assets/silia/zone1.webp';
import blockDiagram from '../assets/silia/system_block_diagram.webp';
import { diagram, ports, schematic } from '../data/projects';

export function PortMap() {
  return <>
    <div className="table-scroll">
      <table className="port-map" aria-label="74LS138 I/O port map">
        <thead><tr><th>Select</th><th>Window</th><th>Even ports</th><th>Device and function</th></tr></thead>
        <tbody>{ports.map(([window, even, device, role], i) => <tr key={window}>
          <th scope="row"><code>/Y{i}</code></th>
          <td><code className="hex">{window}</code></td><td><code className="hex">{even}</code></td>
          <td>{device}<br />{role}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="source small">Silia, Rev v4.2 · <a href={diagram}>System block diagram</a> · <a href={schematic}>KiCad schematic (PDF)</a></p>
  </>;
}
export function Silia() {
  return <>
    <figure className="figure sheet">
      <picture>
        <source media="(max-width: 767px)" srcSet={siliaU1} width="1060" height="1000" />
        <img src={siliaZone1} width="1680" height="668" loading="lazy" decoding="async" alt="Intel 8086 processor and bus connections in the Silia schematic" />
      </picture>
      <figcaption>Intel 8086 and 74LS373 address latches · <a href={schematic}>Full KiCad schematic (PDF)</a></figcaption>
    </figure>
    <figure className="figure line-art">
      <img src={blockDiagram} width="3006" height="1325" loading="lazy" decoding="async" alt="8086 bus linking memory, timer, interrupts, temperature inputs, relay controls and display" />
      <figcaption>Silia system bus and peripherals · <a href={diagram}>Full-size diagram</a></figcaption>
    </figure>
    <h3>Example screen layout (20 × 4 LCD)</h3>
    <pre><code>{'U1:+05C OK  R:OFF\nU2:+02C OK  R:OFF\nU3:-03C OK  R:OFF\n14:05:16  *PIN #STAT'}</code></pre>
    <h3>Datasheet</h3>
    <div className="table-scroll">
      <table aria-label="Silia parameters"><tbody>
        <tr><th>Units watched</th><td>3 cold-storage units</td></tr>
        <tr><th>System tick</th><td>25 Hz</td></tr>
        <tr><th>Open-door alarm</th><td>After 10 s</td></tr>
        <tr><th>Alarm log</th><td>12 records in DS12887 memory</td></tr>
        <tr><th>Built as</th><td>KiCad 10.0 schematic (Rev v4.2) and Proteus 9.2 VSM simulation. KiCad ERC found 0 errors and 49 warnings.</td></tr>
        <tr><th>Unit 3 range</th><td>-20 C to 0 C. Reads down to -30 C using two 1N4148 diodes and a 10 kΩ / 2.46 kΩ divider at 0.987 V.</td></tr>
      </tbody></table>
    </div>
    <p className="source small">Design values from the <a href={schematic}>Rev v4.2 schematic</a> and simulation.</p>
    <h3>I/O port map</h3>
    <PortMap />
  </>;
}
