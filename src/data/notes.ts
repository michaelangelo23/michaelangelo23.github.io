import { gpuSaving, rerankRatio, voxRatio } from './measurements';

export const topics = { all: 'All', systems: 'Systems', gpu: 'GPU', hardware: 'Hardware', rf: 'RF & 6G' };
export type Topic = keyof typeof topics;
export const notes = [
  { slug: 'velauma-int4', project: 'velauma', topic: 'systems', date: '2026-12-23',
    title: 'Verified INT4 reranking ran ' + rerankRatio.toFixed(2) + ' times faster than four CPU threads',
    heading: 'verified-reranking', section: 'Reranking with verification', keywords: 'velaUma phase2Rerank.json Vulkan udmabuf SHA-NI' },
  { slug: 'vox-vs-deepfilter', project: 'vox', topic: 'systems', date: '2026-12-12',
    title: 'vox is ' + voxRatio.toFixed(1) + ' times faster than deepFilter on a Core i3-10110U',
    heading: 'denoise-only', section: 'Comparing denoise time and energy', keywords: 'Rust voiceover joules energy' },
  { slug: 'vox-integrated-gpu', project: 'vox', topic: 'gpu', date: '2026-12-12',
    title: 'Adding the integrated GPU cut vox’s time by ' + Math.round(gpuSaving) + ' percent',
    heading: 'cpu-and-gpu', section: 'Holding the CPU path constant', keywords: 'AVX2 OpenCL iGPU Intel' },
  { slug: 'lm35', project: 'silia', topic: 'hardware', date: '2026-12-02',
    title: 'Reading minus 30 °C from an LM35 with two diodes and a divider',
    heading: 'voltage-offset', section: 'Moving the ADC reference', keywords: 'Silia ADC0804 VIN- 1N4148 sensor temperature' },
  { slug: '74ls138', project: 'silia', topic: 'hardware', date: '2026-12-02',
    title: 'One 74LS138 decodes all eight of Silia’s I/O devices',
    heading: 'port-map', section: 'I/O port map', keywords: '8086 ports 80H BFH address decoder' },
] as const;
export type Note = typeof notes[number];
export const filterNotes = (topic: Topic) => notes.filter(n => topic === 'all' || n.topic === topic);
