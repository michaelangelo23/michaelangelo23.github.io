import { github } from './profile';

export const siliaRoot = github + '/Silia/blob/main/';
export const schematic = siliaRoot + 'kicad/Silia_8086_ColdStorage.pdf';
export const diagram = siliaRoot + 'assets/system_block_diagram.png';
export const velaFiles = ['arena/dmaArena.c', 'arena/velaRing.c', 'bpf/velaScx.c', 'crypto/velaShaNi.c',
  'index/velaGraph.c', 'index/velaLex.c', 'vk/velaVk.c'].map(file => 'src/' + file);

export type Project = {
  slug: string; name: string; summary: string; stack: string; status: 'Active' | 'Completed' | 'Discontinued' | 'Local mirror';
  date?: string; url?: string; detail: string; limits: string;
};
export const projects: Project[] = [
  {
    slug: 'velauma', name: 'velaUma', status: 'Active', date: '2026-12-23', url: github + '/velaUma',
    summary: 'An offline search engine that finds text and images while the archive drives sleep.',
    stack: 'C11, Vulkan (RADV), Linux 6.14',
    detail: 'Four-field BM25F keyword matching, text embeddings and vision embeddings each produce a ranked list. Three-way Reciprocal Rank Fusion combines them. The index lives on NVMe. Linux io_uring handles reads, and memfd and udmabuf share pages so vectors stay in RAM without host-to-GPU copies. Vulkan compute shaders run through RADV, the open-source AMD Vulkan driver on Linux. The engine uses x86 SHA-NI for Merkle checks and can run a sched_ext BPF scheduler.',
    limits: 'I tuned it for Linux 6.14+ on an AMD Athlon 200GE with 8 GB of DDR4-2400 and NVMe. There is no package for Windows or discrete NVIDIA GPUs. Recall@5 fell to 0.75 on FIG (4 queries) and 0.875 on HEX (16 queries). The license bars Anthropic/Claude crawlers and agents from checking out the repository.',
  },
  {
    slug: 'vox', name: 'vox', status: 'Active', date: '2026-12-12', url: github + '/vox',
    summary: 'A voice denoiser that splits work between an older laptop’s CPU and integrated GPU.',
    stack: 'C11, OpenCL 3.0, AVX2, DeepFilterNet3',
    detail: 'The native DeepFilterNet3 engine pairs CPU vector instructions with Intel integrated graphics. I also packaged a fine-tuned model (voxObsQuiet.dfw) and a Windows OBS Studio filter (voxObsFilter.dll).',
    limits: 'I tuned the GPU path for Intel Comet Lake integrated graphics (UHD CML GT2). The README records neither trial count nor variance. The OBS plugin targets Windows only.',
  },
  {
    slug: 'silia', name: 'Silia', status: 'Completed', date: '2026-12-02', url: github + '/Silia',
    summary: 'An Intel 8086 circuit that monitors three cold-storage units and controls a cooling relay for each.',
    stack: '8086 assembly, MASM 6.14, KiCad 10.0, Proteus 9.2 VSM',
    detail: 'The processor runs in minimum mode. Each unit has a 12 V relay. The DS12887 battery-backed clock stores up to 12 alarm records. Aaron James Monte Siat, Heaven Harley Silay and I built the schematic and simulation for CpE 3104 at the University of San Carlos with Engr. Marlowe Edgar Burce.',
    limits: 'The project stops at the schematic and simulation. There is no PCB layout file or fabricated board. KiCad ERC reports 0 errors and 49 warnings, mostly about bus members.',
  },
  {
    slug: 'malaware', name: 'MalAware', status: 'Completed', date: '2025-08-17', url: github + '/MalAware',
    summary: 'A static inspector that reads Windows Portable Executable files without running them.',
    stack: 'C++17, Makefile, libfuzzy',
    detail: 'Across 23 modules, MalAware reports suspicious headers, ASLR, DEP, CFG and SEH mitigations, PKCS#7 signatures, TLS callbacks and section entropy. It supports eight hash formats from MD5 to TLSH and VHash, including SSDeep via libfuzzy. The Apache-licensed project builds on Linux and cross-compiles for Windows with MinGW. GitHub showed 6 stars on 2026-12-25.',
    limits: 'Static inspection cannot observe runtime behavior and can miss heavily concealed behavior. Input is limited to PE files (exe, dll, sys).',
  },
  {
    slug: 'grrrs', name: 'GRRRS', status: 'Discontinued', date: '2026-08-12',
    url: 'https://github.com/Qdreon/Gordon-Ramsay-Restaurant-Reservation-System',
    summary: 'A restaurant reservation system that replaces a paper logbook with bookings and a virtual waitlist.',
    stack: 'Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Supabase, Playwright',
    detail: 'Our Qdreon team (Group 1, CpE 2201 Software Design and Development) built a floor-plan state machine, guest CRM, menu, calendar and system health view. Supabase provides PostgreSQL, Auth, row-level security, role-based access, Realtime updates and RPC row locking.',
    limits: 'A single-tenant prototype. Development stopped after the CpE 2201 presentation defense.',
  },
  {
    slug: 'carolink', name: 'CaroLink', status: 'Discontinued', date: '2026-01-01', url: github + '/CaroLink',
    summary: 'A campus marketplace for students.',
    stack: 'Next.js 14, React 18, JavaScript, Ant Design 5, Tailwind CSS 4, Supabase',
    detail: 'The marketplace uses the Next.js Pages Router and Supabase with JWT and bcryptjs.',
    limits: 'Development stopped after presentation. There is no active moderation or payment pipeline.',
  },
  {
    slug: 'openvindex', name: 'OpenVindex', status: 'Local mirror',
    summary: 'A workspace for comparing vector search and language model inference on a Pascal GPU.',
    stack: 'C, CUDA 11.8, JVectorCUDA, llama.cpp',
    detail: 'I brought JVectorCUDA, Qdreon’s C/CUDA BMF-QVS, QVMC and PagedAttention into one workspace. I compiled for sm_61, the architecture target for the GTX 1080 Max-Q with 8,192 MiB of GDDR5X, using nvcc V11.8.89.',
    limits: 'Local git mirror only, with no public repository. ncu 2022.3.0 rejects sm_61. On CUDA runs nsys crashed with 0xC0000005. I have not tested nvprof.',
  },
  {
    slug: 'javallama', name: 'JavaLlama', status: 'Local mirror',
    summary: 'A desktop client that brings PDF text into prompts for local Ollama models.',
    stack: 'Java 21, JavaFX, Gradle, Ollama4j, Apache PDFBox',
    detail: 'For this semester project I used Ollama4j to talk to the local server and Apache PDFBox to extract prompt context. Tests use JUnit 5 and Mockito.',
    limits: 'Local git mirror only, with no public repository. It needs a running Ollama server and extracts text only. There is no OCR for scanned PDFs.',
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
