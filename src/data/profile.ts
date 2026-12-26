export const name = 'Mickel Angelo Castroverde';
export const email = 'angelo.mncastrov@gmail.com';
export const city = 'Cebu City, Philippines';
export const github = 'https://github.com/michaelangelo23';
export const linkedin = 'https://www.linkedin.com/in/mncastrov/';
export const credly = 'https://www.credly.com/users/mickel-angelo-castroverde';
export const school = 'University of San Carlos';

export const experience = {
  role: 'Assistant Technician', place: 'RTech Electronics', location: 'Cebu City, Philippines',
  dates: 'Nov 2021 - Jun 2025',
  detail: 'With a schematic and bench instruments, I traced faults on laptop and desktop motherboards. Some led to a power rail, which is one of the board’s supply voltages. Others led to a small part such as a MOSFET, the transistor that switches that voltage. I replaced parts by micro-soldering, and I restored damaged BIOS firmware, the code that starts the computer.',
};
export const roles = [
  { role: 'Chief Operating Officer', place: 'Google Developer Groups on Campus (GDGoC) - San Carlos',
    detail: 'I run operations for the San Carlos chapter of Google Developer Groups on Campus (GDGoC). I plan workshops and talks, and I coordinate the teams that run them.' },
  { role: 'Executive Secretary', place: 'University of San Carlos Collegiate Engineering Council',
    detail: 'I keep the records and resolutions of the University of San Carlos Collegiate Engineering Council across engineering departments.' },
].map(item => ({ ...item, dates: 'Jul 2026 - Present', location: school }));
export const education = [
  { role: 'BS Computer Engineering', place: school, location: 'Cebu City', dates: 'Aug 2024 - May 2028',
    detail: 'Microprocessor systems (8086), digital logic design, systems programming and computer networks.' },
  { role: 'Senior High School, ICT - Programming 2', place: 'AMA University', location: 'Cebu City, Philippines',
    dates: 'Aug 2022 - Jul 2024', detail: '98% General Average. Supreme Student Council President, S.Y. 2023-2024. JCI Youth Leadership Excellence Award.' },
];

const badge = 'https://www.credly.com/badges/';
export const certificates: { issuer: string; title: string; id?: string; url?: string }[] = [
  { issuer: 'Google', title: 'Google IT Automation with Python', url: badge + '9f8b494d-a754-46f1-8b10-2b5774faf870' },
  { issuer: 'Google', title: 'Google Project Management', url: 'https://www.coursera.org/account/accomplishments/specialization/2YQ95326OZI8' },
  { issuer: 'Google', title: 'Google Agile Essentials', url: badge + 'e65b1ae0-0501-418a-9525-8c13e6f2acd4' },
  { issuer: 'Google', title: 'Google Network Security', id: '6DEPQCOOXS78', url: badge + '46f88db5-0f78-4565-a9fa-110a8b1c48f5' },
  { issuer: 'Google', title: 'Google Cybersecurity', id: 'CN4RJ9PYPW3D', url: badge + 'eb7aa3db-b80e-4088-b96e-6af862aa56e1' },
  { issuer: 'Cisco', title: 'Ethical Hacker', url: badge + '42713784-fab5-43ea-ba24-7b5a61c24d93' },
  { issuer: 'NVIDIA', title: 'The Fundamentals of RDMA Programming', id: 'TY7QO02CGL4D', url: 'https://www.coursera.org/account/accomplishments/records/TY7QO02CGL4D' },
  { issuer: 'I Choose Excellence Next Gen', title: 'Laptop Board/Chip Level Repair & Advance Microelectronic Diagnostic Method', id: '20MALT-005' },
];
export const tools = [
  ['C11', 'velaUma, vox'], ['Vulkan (RADV)', 'velaUma'], ['OpenCL 3.0', 'vox'],
  ['CUDA 11.8', 'OpenVindex'], ['C++17, Makefile, libfuzzy', 'MalAware'],
  ['Intel 8086 assembly, MASM 6.14, KiCad 10.0, Proteus 9.2 VSM', 'Silia'],
  ['Java 21, JavaFX, Gradle, Ollama4j, Apache PDFBox', 'JavaLlama'],
  ['Next.js, React, Tailwind CSS, Supabase', 'GRRRS, CaroLink'], ['Playwright', 'GRRRS'],
];
