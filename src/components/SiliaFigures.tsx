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
        viewBox="0 0 904 659" fill="none" stroke="currentColor" strokeWidth="1.25" role="img"
        aria-label="Silia I/O side: three ADC0804 converters with LM35 sensors, an 8253A timer, two 8255A port chips and a DS12887 clock share the 8086 bus. Four interrupt lines run into an 8259A."
      >
        <path d="M1.5 14.5h96v630h-96zM790.5 14.5h112v630h-112z" />
        <path d="M177.5 64.5h198v120h-198zM177.5 104.5h198M177.5 144.5h198M177.5 232.5h198v60h-198zM177.5 316.5h198v88h-198zM177.5 428.5h198v116h-198zM177.5 568.5h198v36h-198z" />
        <path d="M97.5 36.5h692M97.5 84.5h79M97.5 124.5h79M97.5 164.5h79M97.5 262.5h79M97.5 360.5h79M97.5 486.5h79M97.5 586.5h79M790.5 628.5h-692" />
        <path d="M505.5 84.5h-129M505.5 124.5h-129M505.5 164.5h-129M276.5 184.5v24h513M375.5 248.5h414M375.5 276.5h129" />
        <path d="M505.5 332.5h-129M624.5 332.5h165M375.5 360.5h129M375.5 388.5h129M505.5 444.5h-129M650.5 444.5h139M375.5 472.5h129M375.5 500.5h129M375.5 528.5h129" />
        <path
          fill="currentColor" stroke="none"
          d="M790 36.5l-9-4v8zM177 84.5l-9-4v8zM177 124.5l-9-4v8zM177 164.5l-9-4v8zM177 262.5l-9-4v8zM177 360.5l-9-4v8zM177 486.5l-9-4v8zM177 586.5l-9-4v8zM98 628.5l9-4v8zM376 84.5l9-4v8zM376 124.5l9-4v8zM376 164.5l9-4v8zM790 208.5l-9-4v8zM790 248.5l-9-4v8zM506 276.5l-9-4v8zM376 332.5l9-4v8zM790 332.5l-9-4v8zM506 360.5l-9-4v8zM506 388.5l-9-4v8zM376 444.5l9-4v8zM790 444.5l-9-4v8zM506 472.5l-9-4v8zM506 500.5l-9-4v8zM506 528.5l-9-4v8z"
        />
        <g fill="currentColor" stroke="none" fontSize="14" style={{ fontVariantNumeric: 'slashed-zero' }}>
          <g fontWeight="600">
            <text x="49.5" y="312" textAnchor="middle">8086 bus</text>
            <text x="846.5" y="312" textAnchor="middle">8259A</text>
            <text x="189" y="89">ADC0804</text>
            <text x="189" y="129">ADC0804</text>
            <text x="189" y="169">ADC0804</text>
            <text x="189" y="267">8253A</text>
            <text x="189" y="365">8255A #2</text>
            <text x="189" y="491">8255A #1</text>
            <text x="189" y="591">DS12887</text>
          </g>
          <g textAnchor="middle">
            <text x="49.5" y="331">D0 to D7</text>
            <text x="49.5" y="350">/RD, /WR</text>
            <text x="846.5" y="331">interrupts</text>
            <text x="846.5" y="350">98H to 9AH</text>
          </g>
          <g textAnchor="end">
            <text x="364" y="89">88H</text>
            <text x="364" y="129">B0H</text>
            <text x="364" y="169">B8H</text>
            <text x="364" y="267">90H to 96H</text>
            <text x="364" y="365">A8H to AEH</text>
            <text x="364" y="491">80H to 86H</text>
            <text x="364" y="591">A0H to A2H</text>
            <text x="776" y="201">reading ready, IR0</text>
            <text x="776" y="241">25 Hz tick, IR1</text>
            <text x="776" y="325">door open, IR2</text>
            <text x="776" y="437">key press, IR3</text>
            <text x="776" y="621">INTR</text>
          </g>
          <text x="107" y="29">/Y3, /INTA</text>
          <text x="107" y="77">/Y1</text>
          <text x="107" y="117">/Y6</text>
          <text x="107" y="157">/Y7</text>
          <text x="107" y="255">/Y2</text>
          <text x="107" y="353">/Y5</text>
          <text x="107" y="479">/Y0</text>
          <text x="107" y="579">/Y4</text>
          <text x="394" y="77">VIN</text>
          <text x="394" y="117">VIN</text>
          <text x="394" y="157">VIN</text>
          <text x="394" y="241">OUT1</text>
          <text x="394" y="269">OUT2</text>
          <text x="394" y="325">PA0 to PA2</text>
          <text x="394" y="353">PB0 to PB2</text>
          <text x="394" y="381">PC0 to PC2</text>
          <text x="394" y="437">PA0 to PA5</text>
          <text x="394" y="465">PB, PC0, PC1</text>
          <text x="394" y="493">PC3</text>
          <text x="394" y="521">PC4 to PC6</text>
          <text x="516" y="89">LM35, unit 1, vaccine fridge</text>
          <text x="516" y="129">LM35, unit 2, fresh chiller</text>
          <text x="516" y="169">LM35, unit 3, deep freezer</text>
          <text x="516" y="281">Buzzer gate, held high</text>
          <text x="516" y="337">3 door sensors</text>
          <text x="516" y="365">3 cooling relays, 12 V</text>
          <text x="516" y="393">3 unit alert LEDs</text>
          <text x="516" y="449">Keypad, ACK button</text>
          <text x="516" y="477">20x4 LCD</text>
          <text x="516" y="505">Buzzer gate, on or off</text>
          <text x="516" y="533">3 status LEDs</text>
          <text x="394" y="591">Clock and battery-backed memory for 12 alarm records</text>
        </g>
      </svg>
      </div>
    </>
  );
}
