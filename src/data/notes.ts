import { gpuSaving, rerank, speedup, voxRatio } from './measurements';

export const topics = { all: 'All', systems: 'Systems', gpu: 'GPU', hardware: 'Hardware' };
export type Topic = keyof typeof topics;
export const notes = [
  { slug: 'velauma-int4', project: 'velauma', topic: 'systems', date: '2026-12-23',
    title: 'Verified INT4 reranking ran ' + speedup(rerank[1].value, rerank[3].value).toFixed(2) + ' times faster than my best CPU run',
    heading: 'verified-reranking', section: 'Reranking with verification' },
  { slug: 'vox-vs-deepfilter', project: 'vox', topic: 'systems', date: '2026-12-12',
    title: 'vox is ' + voxRatio.toFixed(1) + ' times faster than deepFilter on a Core i3-10110U',
    heading: 'denoise-only', section: 'Comparing denoise time and energy' },
  { slug: 'vox-integrated-gpu', project: 'vox', topic: 'gpu', date: '2026-12-12',
    title: 'Adding the integrated GPU cut vox’s time by ' + Math.round(gpuSaving) + ' percent',
    heading: 'cpu-and-gpu', section: 'Holding the CPU path constant' },
  { slug: 'lm35', project: 'silia', topic: 'hardware', date: '2026-12-02',
    title: 'Reading minus 30 °C from an LM35 with two diodes and a divider',
    heading: 'voltage-offset', section: 'Moving the ADC reference' },
  { slug: '74ls138', project: 'silia', topic: 'hardware', date: '2026-12-02',
    title: 'One 74LS138 decodes all eight of Silia’s I/O devices',
    heading: 'port-map', section: 'I/O port map' },
] as const;
export type Note = typeof notes[number];
export const filterNotes = (topic: Topic) => notes.filter(n => topic === 'all' || n.topic === topic);
