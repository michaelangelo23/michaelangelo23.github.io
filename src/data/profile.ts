export const name = 'Mickel Angelo Castroverde';
export const email = 'angelo.mncastrov@gmail.com';
export const city = 'Cebu City, Philippines';
export const website = 'https://michaelangelo23.github.io/';
export const github = 'https://github.com/michaelangelo23';
export const linkedin = 'https://www.linkedin.com/in/mncastrov/';
export const credly = 'https://www.credly.com/users/mncastrov';
export const school = 'University of San Carlos';

export const experience = {
  role: 'Assistant Technician', place: 'RTech Electronics', location: 'Cebu City, Philippines',
  dates: 'Nov 2021 - Jun 2025',
  detail: 'With a schematic and bench instruments, I traced faults on laptop and desktop motherboards. Some led to a power rail, which is one of the board’s supply voltages. Others led to a small part such as a MOSFET, the transistor that switches that voltage. I replaced parts by micro-soldering, and I restored damaged BIOS firmware, the code that starts the computer.',
  resumeDetail: 'Traced laptop and desktop motherboard faults to power-rail and component level using schematics and bench instruments; replaced SMD components via micro-soldering and restored corrupted BIOS firmware.',
};

export const resumeSkills: readonly { group: string; items: string }[] = [
  { group: 'Languages', items: 'C11, C++17, Intel 8086 assembly, Java 21, TypeScript' },
  { group: 'GPU and SIMD', items: 'Vulkan compute (RADV), OpenCL 3.0, CUDA 11.8 (sm_61), x86 AVX2, SHA-NI' },
  { group: 'Systems and Linux', items: 'io_uring, memfd, udmabuf, sched_ext BPF, POSIX threads, Makefile' },
  { group: 'Hardware and bench', items: 'KiCad 10.0, Proteus 9.2 VSM, schematic fault-tracing, micro-soldering, BIOS firmware restoration' },
];
export const roles = [
  { role: 'Chief Operating Officer', place: 'Google Developer Groups on Campus (GDGoC) - San Carlos',
    detail: 'I run operations for the chapter. I plan workshops and talks, and I coordinate the teams that run them.' },
  { role: 'Executive Secretary', place: 'University of San Carlos Collegiate Engineering Council',
    detail: 'I keep the council’s records and resolutions across engineering departments.' },
].map(item => ({ ...item, dates: 'Jul 2026 - Present' }));
export const education = [
  { role: 'BS Computer Engineering', place: school, dates: 'Aug 2024 - May 2028',
    detail: 'Microprocessor systems (8086), digital logic design, systems programming and computer networks.' },
  { role: 'Senior High School, ICT - Programming 2', place: 'AMA University',
    dates: 'Aug 2022 - Jul 2024', detail: '98% General Average. Supreme Student Council President, S.Y. 2023-2024. JCI Youth Leadership Excellence Award.' },
];

const onCredly = 'https://www.credly.com/badges/';
export type Certificate = {
  issuer: string; title: string; id?: string; url?: string; issued?: string; resume?: boolean;
  /** The image's path on Credly. scripts/badges.mjs saves it as src/assets/badges/<name>.webp, and the page loads that. */
  badge?: { name: string; image: string };
  /** The one or two words on its emblem. The page shows the emblem when there is no badge file. */
  short: string;
};
export const certificates: Certificate[] = [
  { issuer: 'AMD', title: 'AMD ROCm Certified Associate', url: onCredly + '6eaee740-5a12-4350-8780-9969a08b7afd', issued: '2026-12-13', badge: { name: 'amd-rocm', image: 'cc8d77e0-0fb9-4c29-b326-2cb9776bfd4c/blob' }, short: 'ROCm' },
  { issuer: 'NVIDIA', title: 'The Fundamentals of RDMA Programming', id: 'TY7QO02CGL4D', url: 'https://www.coursera.org/account/accomplishments/records/TY7QO02CGL4D', short: 'RDMA' },
  { issuer: 'NVIDIA', title: 'Exploring Adversarial Machine Learning', url: 'https://learn.nvidia.com/certificates?id=78tsx7ZhQ_2dj-Isxq5XVA', short: 'Adv. ML' },
  { issuer: 'DeepLearning.AI', title: 'PyTorch for Deep Learning Professional Certificate', url: 'https://learn.deeplearning.ai/certificates/d2fabec3-c3c3-40b7-8289-9812a8acff4d', short: 'PyTorch' },
  { issuer: 'DeepLearning.AI', title: 'Deep Learning Specialization', url: 'https://learn.deeplearning.ai/certificates/a6300d75-23cd-49f6-ae75-47a4eeda9374', resume: false, short: 'DL' },
  { issuer: 'DeepLearning.AI', title: 'Machine Learning Specialization', url: 'https://www.deeplearning.ai/certificates/217322b3-1e05-41f0-a15e-ba8e9337f0e4', resume: false, short: 'ML' },
  { issuer: 'Google', title: 'Google AI Professional Certificate', url: onCredly + 'ff20186a-be5a-429b-a7db-eda94072a422', issued: '2026-12-08', resume: false, badge: { name: 'google-ai', image: '782f33e7-c4b5-4d1d-a7ce-02f25b7b9a1e/blob' }, short: 'AI' },
  { issuer: 'Google', title: 'Google IT Automation with Python', url: onCredly + '9f8b494d-a754-46f1-8b10-2b5774faf870', issued: '2026-12-04', resume: false, badge: { name: 'google-it-automation', image: 'a0d0b1f3-8d86-4341-a49d-201a322d633e/blob' }, short: 'Python' },
  { issuer: 'Google', title: 'Google Cybersecurity', id: 'CN4RJ9PYPW3D', url: onCredly + 'eb7aa3db-b80e-4088-b96e-6af862aa56e1', issued: '2026-01-30', resume: false, badge: { name: 'google-cybersecurity', image: 'ddcc63a4-8ee9-42ef-8a68-cb7e39cfbfef/blob' }, short: 'Cyber' },
  { issuer: 'Google', title: 'Google Network Security', id: '6DEPQCOOXS78', url: onCredly + '46f88db5-0f78-4565-a9fa-110a8b1c48f5', issued: '2026-11-04', resume: false, badge: { name: 'google-network-security', image: '9d06e635-f89c-4c75-9e1a-bbbf9f7cf61d/blob' }, short: 'Network' },
  { issuer: 'Cisco', title: 'Ethical Hacker', url: onCredly + '42713784-fab5-43ea-ba24-7b5a61c24d93', issued: '2025-02-01', resume: false, badge: { name: 'cisco-ethical-hacker', image: '242902b5-f527-42ad-865e-977c9e1b5b58/image.png' }, short: 'Hacker' },
  { issuer: 'Google', title: 'Google Project Management', url: onCredly + '25ea30b9-af63-40bf-97fb-a617b4eb6916', issued: '2026-12-17', resume: false, badge: { name: 'google-project-management', image: '111b3ac7-c140-46e4-9c56-49689a7c71e6/blob' }, short: 'Project' },
  { issuer: 'Google', title: 'Google Agile Essentials', url: onCredly + 'e65b1ae0-0501-418a-9525-8c13e6f2acd4', issued: '2026-11-24', resume: false, badge: { name: 'google-agile', image: 'ef2b9d15-4f6e-4d83-b020-b877e10bec60/blob' }, short: 'Agile' },
  { issuer: 'I Choose Excellence Next Gen', title: 'Laptop Board/Chip Level Repair & Advance Microelectronic Diagnostic Method', id: '20MALT-005', short: '20MALT' },
];

/** used: project slugs. mark: the key in toolMarks.ts, only where the maker publishes a mark for exactly this tool. */
export type Tool = { name: string; used: readonly string[]; mark?: string };
export const tools: readonly { group: string; items: readonly Tool[] }[] = [
  { group: 'Systems and GPU', items: [
    { name: 'C11', used: ['velauma', 'vox'] },
    { name: 'C++17', used: ['malaware'], mark: 'cplusplus' },
    { name: 'Vulkan (RADV)', used: ['velauma'], mark: 'vulkan' },
    { name: 'OpenCL 3.0', used: ['vox'] },
    { name: 'CUDA 11.8', used: ['openvindex'], mark: 'nvidia' },
    { name: 'Makefile', used: ['malaware'] },
    { name: 'libfuzzy', used: ['malaware'] },
  ] },
  { group: 'Circuits and assembly', items: [
    { name: 'Intel 8086 assembly', used: ['silia'] },
    { name: 'MASM 6.14', used: ['silia'] },
    { name: 'KiCad 10.0', used: ['silia'], mark: 'kicad' },
    { name: 'Proteus 9.2 VSM', used: ['silia'], mark: 'proteus' },
  ] },
  { group: 'Java desktop', items: [
    { name: 'Java 21', used: ['javallama'] },
    { name: 'JavaFX', used: ['javallama'] },
    { name: 'Gradle', used: ['javallama'], mark: 'gradle' },
    { name: 'Ollama4j', used: ['javallama'] },
    { name: 'Apache PDFBox', used: ['javallama'], mark: 'apachepdfbox' },
  ] },
  { group: 'Web', items: [
    { name: 'Next.js', used: ['grrrs', 'carolink'], mark: 'nextdotjs' },
    { name: 'React', used: ['grrrs', 'carolink'], mark: 'react' },
    { name: 'Tailwind CSS', used: ['grrrs', 'carolink'], mark: 'tailwindcss' },
    { name: 'Supabase', used: ['grrrs', 'carolink'], mark: 'supabase' },
    { name: 'Playwright', used: ['grrrs'] },
  ] },
];
