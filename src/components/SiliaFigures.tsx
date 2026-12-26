export function SiliaBus() {
  return (
    <>
      <p className="small muted scroll-hint">Scroll sideways to view the full diagram.</p>
      <div className="wide-figure" tabIndex={0} role="region" aria-label="Silia bus and 74LS138 decoder diagram">
      <svg
        viewBox="0 0 904 373" fill="none" stroke="currentColor" strokeWidth="1.25" role="img"
        aria-label="Silia bus side: an 8086 feeds three 74LS373 address latches, and a 74LS138 decoder turns the address into eight chip-select lines, /Y0 to /Y7, for ports 80H to BFH."
      >
        <path d="M1.5 14.5h120v344h-120zM276.5 14.5h136v200h-136zM556.5 14.5h136v344h-136z" />
        <path d="M121.5 54.5h154M121.5 114.5h154M121.5 174.5h154M412.5 54.5h143M412.5 114.5h143M121.5 294.5h434" />
        <path d="M692.5 39.5h60M692.5 81.5h60M692.5 123.5h60M692.5 165.5h60M692.5 207.5h60M692.5 249.5h60M692.5 291.5h60M692.5 333.5h60" />
        <path
          fill="currentColor" stroke="none"
          d="M276 54.5l-9-4v8zM276 114.5l-9-4v8zM276 174.5l-9-4v8zM556 54.5l-9-4v8zM556 114.5l-9-4v8zM556 294.5l-9-4v8zM754 39.5l-9-4v8zM754 81.5l-9-4v8zM754 123.5l-9-4v8zM754 165.5l-9-4v8zM754 207.5l-9-4v8zM754 249.5l-9-4v8zM754 291.5l-9-4v8zM754 333.5l-9-4v8z"
        />
        <g fill="currentColor" stroke="none" fontSize="14" style={{ fontVariantNumeric: 'slashed-zero' }}>
          <g textAnchor="middle">
            <g fontWeight="600">
              <text x="61.5" y="180">8086</text>
              <text x="344.5" y="110">Three 74LS373</text>
              <text x="624.5" y="180">74LS138</text>
            </g>
            <text x="61.5" y="199">minimum mode</text>
            <text x="344.5" y="129">address latches</text>
            <text x="624.5" y="199">I/O decoder</text>
            <text x="624.5" y="218">80H to BFH</text>
          </g>
          <text x="131" y="46">AD0 to AD15</text>
          <text x="131" y="106">A16 to A19, /BHE</text>
          <text x="131" y="166">ALE</text>
          <text x="131" y="286">M/IO</text>
          <text x="422" y="46">A3, A4, A5</text>
          <text x="422" y="106">A6, A7</text>
          <text x="566" y="59">A, B, C</text>
          <text x="566" y="119">/E3, E1</text>
          <text x="566" y="299">/E2</text>
          <text x="702" y="32">/Y0</text>
          <text x="702" y="74">/Y1</text>
          <text x="702" y="116">/Y2</text>
          <text x="702" y="158">/Y3</text>
          <text x="702" y="200">/Y4</text>
          <text x="702" y="242">/Y5</text>
          <text x="702" y="284">/Y6</text>
          <text x="702" y="326">/Y7</text>
          <g fontWeight="600">
            <text x="764" y="37">80H to 86H</text>
            <text x="764" y="79">88H</text>
            <text x="764" y="121">90H to 96H</text>
            <text x="764" y="163">98H to 9AH</text>
            <text x="764" y="205">A0H to A2H</text>
            <text x="764" y="247">A8H to AEH</text>
            <text x="764" y="289">B0H</text>
            <text x="764" y="331">B8H</text>
          </g>
          <text x="764" y="53">8255A #1, panel</text>
          <text x="764" y="95">ADC0804, unit 1</text>
          <text x="764" y="137">8253A, timer</text>
          <text x="764" y="179">8259A, interrupts</text>
          <text x="764" y="221">DS12887, clock</text>
          <text x="764" y="263">8255A #2, doors</text>
          <text x="764" y="305">ADC0804, unit 2</text>
          <text x="764" y="347">ADC0804, unit 3</text>
        </g>
      </svg>
      </div>
    </>
  );
}

export function SiliaIo() {
  return (
    <>
      <p className="small muted scroll-hint">Scroll sideways to view the full diagram.</p>
      <div className="wide-figure" tabIndex={0} role="region" aria-label="Silia peripherals and interrupt diagram">
        <svg
          viewBox="0 0 720 557" fill="none" stroke="currentColor" strokeWidth="1.25" role="img"
          aria-label="Silia I/O side: three ADC0804 converters with LM35 sensors, an 8253A timer, two 8255A port chips and a DS12887 clock share the 8086 bus. Four interrupt lines run into an 8259A."
        >
          <path d="M.5 8.5h76v540h-76zM631.5 8.5h88v540h-88zM132.5 48.5h168v108h-168zM132.5 84.5h168M132.5 120.5h168M132.5 196.5h168v52h-168zM132.5 268.5h168v76h-168zM132.5 364.5h168v100h-168zM132.5 484.5h168v32h-168zM76.5 28.5h555M76.5 66.5h56M76.5 102.5h56M76.5 138.5h56M76.5 222.5h56M76.5 306.5h56M76.5 414.5h56M76.5 500.5h56M300.5 66.5h104M300.5 102.5h104M300.5 138.5h104M300.5 282.5h104M300.5 378.5h104M300.5 234.5h104M300.5 306.5h104M300.5 330.5h104M300.5 402.5h104M300.5 426.5h104M300.5 450.5h104" />
          <path fill="currentColor" stroke="none" d="M631.5 28.5l-8-3.5v7zM132.5 66.5l-8-3.5v7zM132.5 102.5l-8-3.5v7zM132.5 138.5l-8-3.5v7zM132.5 222.5l-8-3.5v7zM132.5 306.5l-8-3.5v7zM132.5 414.5l-8-3.5v7zM132.5 500.5l-8-3.5v7zM301.0 66.5l8-3.5v7zM301.0 102.5l8-3.5v7zM301.0 138.5l8-3.5v7zM301.0 282.5l8-3.5v7zM301.0 378.5l8-3.5v7zM404.5 234.5l-8-3.5v7zM404.5 306.5l-8-3.5v7zM404.5 330.5l-8-3.5v7zM404.5 402.5l-8-3.5v7zM404.5 426.5l-8-3.5v7zM404.5 450.5l-8-3.5v7z" />
          <path stroke="var(--accent)" strokeWidth="1.5" d="M216.5 156.5v20h415M300.5 210.5h331M512.5 282.5h119M540.5 378.5h91M631.5 528.5h-555" />
          <path fill="var(--accent)" stroke="none" d="M631.5 176.5l-8-3.5v7zM631.5 210.5l-8-3.5v7zM631.5 282.5l-8-3.5v7zM631.5 378.5l-8-3.5v7zM77.0 528.5l8-3.5v7z" />
          <g fill="currentColor" stroke="none" fontSize="13" style={{ fontVariantNumeric: 'slashed-zero' }}>
            <g fontWeight="600">
            <text x="38.5" y="268" textAnchor="middle">8086 bus</text>
            <text x="675.5" y="268" textAnchor="middle">8259A</text>
            <text x="144" y="71.0">ADC0804</text>
            <text x="144" y="107.0">ADC0804</text>
            <text x="144" y="143.0">ADC0804</text>
            <text x="144" y="227.0">8253A</text>
            <text x="144" y="311.0">8255A #2</text>
            <text x="144" y="419.0">8255A #1</text>
            <text x="144" y="505.0">DS12887</text>
            </g>
            <g textAnchor="middle">
            <text x="38.5" y="287">D0 to D7</text>
            <text x="38.5" y="306">/RD, /WR</text>
            <text x="675.5" y="287">interrupts</text>
            <text x="675.5" y="306">98H to 9AH</text>
            </g>
            <g textAnchor="end">
            <text x="290" y="71.0">88H</text>
            <text x="290" y="107.0">B0H</text>
            <text x="290" y="143.0">B8H</text>
            <text x="290" y="227.0">90H to 96H</text>
            <text x="290" y="311.0">A8H to AEH</text>
            <text x="290" y="419.0">80H to 86H</text>
            <text x="290" y="505.0">A0H to A2H</text>
            </g>
            <g textAnchor="end" fill="var(--accent)">
            <text x="620" y="169.5">reading ready, IR0</text>
            <text x="620" y="203.5">25 Hz tick, IR1</text>
            <text x="620" y="275.5">door open, IR2</text>
            <text x="620" y="371.5">key press, IR3</text>
            <text x="620" y="521.5">INTR</text>
            </g>
            <text x="86" y="21.5">/Y3, /INTA</text>
            <text x="86" y="59.5">/Y1</text>
            <text x="86" y="95.5">/Y6</text>
            <text x="86" y="131.5">/Y7</text>
            <text x="86" y="215.5">/Y2</text>
            <text x="86" y="299.5">/Y5</text>
            <text x="86" y="407.5">/Y0</text>
            <text x="86" y="493.5">/Y4</text>
            <text x="312" y="60.5">VIN</text>
            <text x="312" y="96.5">VIN</text>
            <text x="312" y="132.5">VIN</text>
            <text x="312" y="204.5">OUT1</text>
            <text x="312" y="228.5">OUT2</text>
            <text x="312" y="276.5">PA0 to PA2</text>
            <text x="312" y="300.5">PB0 to PB2</text>
            <text x="312" y="324.5">PC0 to PC2</text>
            <text x="312" y="372.5">PA0 to PA5</text>
            <text x="312" y="396.5">PB, PC0, PC1</text>
            <text x="312" y="420.5">PC3</text>
            <text x="312" y="444.5">PC4 to PC6</text>
            <text x="414" y="71.0">LM35, unit 1, vaccine fridge</text>
            <text x="414" y="107.0">LM35, unit 2, fresh chiller</text>
            <text x="414" y="143.0">LM35, unit 3, deep freezer</text>
            <text x="414" y="239.0">Buzzer gate, held high</text>
            <text x="414" y="287.0">3 door sensors</text>
            <text x="414" y="311.0">3 cooling relays, 12 V</text>
            <text x="414" y="335.0">3 unit alert LEDs</text>
            <text x="414" y="383.0">Keypad, ACK button</text>
            <text x="414" y="407.0">20x4 LCD</text>
            <text x="414" y="431.0">Buzzer gate, on or off</text>
            <text x="414" y="455.0">3 status LEDs</text>
            <text x="312" y="505">Clock, and battery-backed memory for 12 alarms</text>
          </g>
        </svg>
      </div>
    </>
  );
}
