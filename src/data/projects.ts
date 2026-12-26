import { github } from './profile';

export const siliaRoot = github + '/Silia/blob/main/';
export const schematic = siliaRoot + 'kicad/Silia_8086_ColdStorage.pdf';
export const diagram = siliaRoot + 'assets/system_block_diagram.png';
export const velaFiles = ['arena/dmaArena.c', 'arena/velaRing.c', 'bpf/velaScx.c', 'crypto/velaShaNi.c',
  'index/velaGraph.c', 'index/velaLex.c', 'vk/velaVk.c'].map(file => 'src/' + file);

export type Project = {
  slug: string; name: string; summary: string; resumeSummary?: string; stack: string; status: 'Active' | 'Completed' | 'Discontinued' | 'Local only';
  date?: string; url?: string; detail: string; limits: string;
};
export const projects: Project[] = [
  {
    slug: 'velauma', name: 'velaUma', status: 'Active', date: '2026-12-23', url: github + '/velaUma',
    summary: 'Searches my local archive offline while the spinning hard drives stay asleep.',
    resumeSummary: 'Offline local archive search (BM25F + text/vision RRF) using io_uring, udmabuf zero-copy Vulkan compute (RADV), and SHA-NI Merkle verification. 85.14 ms p50 over 331 queries, 0.9595 Recall@5, 39.94 ms verified INT4 GPU reranking (2.82x vs 4T CPU), 0 B HDD read.',
    stack: 'C11, Vulkan (RADV), Linux 6.14',
    detail: 'Four-field BM25F keyword matching, text embeddings and vision embeddings each produce a ranked list. Three-way Reciprocal Rank Fusion combines them. The index lives on NVMe. Linux io_uring handles reads, and memfd and udmabuf share pages so vectors stay in RAM without copying between host and GPU memory. Vulkan compute shaders run through RADV, the open-source AMD Vulkan driver on Linux. It checks index integrity with x86 SHA-NI Merkle hashes and can pair with a sched_ext BPF scheduler.',
    limits: 'I tuned it for Linux 6.14+ on an AMD Athlon 200GE with 8 GB of DDR4-2400 and NVMe. There is no package for Windows or discrete NVIDIA GPUs. Recall@5 fell to 0.75 on figure references (4 queries) and 0.875 on hex codes (16 queries). The license bars Anthropic/Claude crawlers and agents from checking out the repository.',
  },
  {
    slug: 'vox', name: 'vox', status: 'Active', date: '2026-12-12', url: github + '/vox',
    summary: 'Cleans up voice recordings on my old laptop. It splits the work between the CPU and the graphics built into it.',
    resumeSummary: 'Voice denoiser across 4 AVX2 CPU threads and OpenCL 3.0 on Intel UHD integrated graphics. 1,093 ms and 14.10 J on a 47.36 s 48 kHz clip (6.4x vs deepFilter Rust CLI; 13.8% less time than CPU-only).',
    stack: 'C11, OpenCL 3.0, AVX2, DeepFilterNet3',
    detail: 'The noise removal uses DeepFilterNet3, an open-source neural network made by others. My part is the C11 engine that runs it across CPU vector instructions (AVX2) and OpenCL 3.0 on integrated graphics. I also keep unpushed local experiments for a Windows OBS Studio audio filter and a quiet-voice model on disk.',
    limits: 'The graphics half is tuned for one chip, the Intel UHD graphics in my Core i3-10110U. I didn’t record how many times I ran the benchmark or how much the times varied. The Windows OBS filter work isn’t pushed to the public repository yet.',
  },
  {
    slug: 'silia', name: 'Silia', status: 'Completed', date: '2026-12-02', url: github + '/Silia',
    summary: 'A simulated Intel 8086 circuit that watches three cold-storage units, switches their cooling, and sounds an alarm when a temperature goes out of range or a door stays open.',
    resumeSummary: 'Minimum-mode Intel 8086 cold-storage monitor (3 units). Decodes 74LS138 I/O windows (80H-BFH), reads three ADC0804 sensors (including sub-zero LM35 offset), drives 12 V relays, and logs 12 alarms in DS12887 NVRAM.',
    stack: '8086 assembly, MASM 6.14, KiCad 10.0, Proteus 9.2 VSM',
    detail: 'The 8086 runs in minimum mode, so it drives the bus itself with no separate controller chip. Each unit has a 12 V cooling relay. The clock chip, a DS12887, keeps the last 12 alarms in battery-backed memory. Aaron James Monte Siat, Heaven Harley Silay and I built it for Microprocessors (CpE 3104) at the University of San Carlos, taught by Engr. Marlowe Edgar Burce. I did the hardware, and all three of us worked on the software.',
    limits: 'It is a KiCad schematic and a Proteus simulation. There is no circuit board or layout file. KiCad ERC reports 0 errors and 49 warnings, mostly about bus members.',
  },
  {
    slug: 'malaware', name: 'MalAware', status: 'Completed', date: '2025-08-17', url: github + '/MalAware',
    summary: 'Reads a Windows program without running it, lists what looks suspicious, and scores it out of 100.',
    resumeSummary: 'Static Windows PE (.exe/.dll/.sys) triage engine across 23 modules checking ASLR/DEP/CFG/SEH mitigations, PKCS#7 signatures, TLS callbacks, section entropy, and 8 hash formats including SSDeep; cross-compiles with MinGW.',
    stack: 'C++17, Makefile, libfuzzy',
    detail: 'Across 23 modules, MalAware checks headers, ASLR, DEP, CFG and SEH exploit mitigations, PKCS#7 signatures, TLS callbacks and section entropy. It computes eight hash formats from MD5 to TLSH and VHash, including SSDeep through libfuzzy. It builds on Linux and cross-compiles for Windows with MinGW under the Apache license.',
    limits: 'It never runs the file, so it can’t see what the program does once it starts. It can flag a packed file, one compressed or encrypted to hide its code, but it doesn’t unpack it. It reads .exe, .dll and .sys files only.',
  },
  {
    slug: 'grrrs', name: 'GRRRS', status: 'Discontinued', date: '2026-08-12',
    url: 'https://github.com/Qdreon/Gordon-Ramsay-Restaurant-Reservation-System',
    summary: 'Moves a restaurant’s reservations and waitlist out of a paper logbook and into a web app.',
    stack: 'Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Supabase, Playwright',
    detail: 'Our Qdreon team (Group 1, Software Design and Development, CpE 2201) built a customer booking portal, live floor-plan state machine, virtual waitlist, guest CRM, menu, calendar and system health view. Supabase handles PostgreSQL, Auth, row-level security, role-based access, Realtime updates and RPC row locking, with Playwright tests.',
    limits: 'A prototype for one restaurant. Work stopped after the CpE 2201 presentation defense.',
  },
  {
    slug: 'carolink', name: 'CaroLink', status: 'Discontinued', date: '2026-01-01', url: github + '/CaroLink',
    summary: 'Lets University of San Carlos students sell each other textbooks, uniforms, supplies and electronics.',
    stack: 'Next.js 14, React 18, JavaScript, Ant Design 5, Tailwind CSS 4, Supabase',
    detail: 'Only @usc.edu.ph addresses can sign up. The app uses the Next.js Pages Router, Supabase, JWT and bcryptjs, and an admin page holds Approve and Reject controls so listings stay hidden until approved.',
    limits: 'Work stopped after the presentation. The payment step is simulated, so no money moves, and nobody is approving new listings now.',
  },
  {
    slug: 'openvindex', name: 'OpenVindex', status: 'Local only',
    summary: 'CUDA experiments on a GTX 1080 Max-Q laptop GPU for vector search and running a language model.',
    stack: 'C, CUDA 11.8, JVectorCUDA, llama.cpp',
    detail: 'I consolidated JVectorCUDA, Qdreon’s C/CUDA BMF-QVS, QVMC and PagedAttention experiments into one workspace. Vector search finds the stored items closest to a query. Everything compiles for sm_61, the CUDA architecture target for the GTX 1080 Max-Q (8,192 MiB GDDR5X), using nvcc V11.8.89.',
    limits: 'The code is only on my machine, with no public repository. I have no working profiler data yet. Nsight Compute 2022.3.0 doesn’t support a GPU this old, and Nsight Systems crashed on CUDA runs with a memory access error (0xC0000005). I haven’t tried nvprof, NVIDIA’s older profiler.',
  },
  {
    slug: 'javallama', name: 'JavaLlama', status: 'Local only',
    summary: 'My semester project in Java: a desktop app for asking a language model about a PDF.',
    stack: 'Java 21, JavaFX, Gradle, Ollama4j, Apache PDFBox',
    detail: 'The model runs on your own computer through a free program called Ollama, called via Ollama4j. Apache PDFBox extracts the text from the PDF, and tests use JUnit 5 and Mockito.',
    limits: 'The code is only on my machine, with no public repository. Ollama has to be running first. The app reads text only, so a scanned PDF, which is a picture of a page, gives it nothing to read.',
  },
];
export const ports = [
  ['80H-87H', '80H-86H', '8255A PPI 1', 'Keypad, LCD, buzzer and status LEDs'],
  ['88H-8FH', '88H', 'ADC0804', 'Unit 1 temperature'],
  ['90H-97H', '90H-96H', '8253A PIT', 'System timer'],
  ['98H-9FH', '98H-9AH', '8259A PIC', 'Interrupt controller'],
  ['A0H-A7H', 'A0H-A2H', 'DS12887', 'Clock and alarm memory'],
  ['A8H-AFH', 'A8H-AEH', '8255A PPI 2', 'Door sensors, cooling relays and unit LEDs'],
  ['B0H-B7H', 'B0H', 'ADC0804', 'Unit 2 temperature'],
  ['B8H-BFH', 'B8H', 'ADC0804', 'Unit 3 temperature'],
];
