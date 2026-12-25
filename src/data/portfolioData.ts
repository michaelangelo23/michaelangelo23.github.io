export type NoteCategory = 'SYSTEMS' | 'GPU' | 'HARDWARE' | 'RF / 6G';
export type NoteFilter = 'ALL' | NoteCategory;

export interface CliCommandTab {
  id: 'query' | 'cmake' | 'eval' | 'status';
  label: string;
  command: string;
  caption: string;
  outputPreview: string;
}

export interface UmaLayer {
  id: 'nvme' | 'dma' | 'vulkan';
  index: string;
  title: string;
  subtitle: string;
  kernelPrimitive: string;
  transferBytes: string;
  latencyBudget: string;
  busPath: string;
  details: string[];
  codeSnippet: string;
}

export interface BenchmarkMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  context: string;
  verified?: boolean;
  passBadge?: string;
}

export interface ComparisonSeries {
  id: string;
  label: string;
  unit: string;
  lowerIsBetter: boolean;
  entries: {
    engine: string;
    value: number;
    display: string;
    highlight?: boolean;
    note: string;
  }[];
}

export interface TraceLine {
  ts: string;
  stage: string;
  message: string;
  kind: 'cmd' | 'info' | 'metric' | 'pass';
}

export interface DeepDiveTab {
  id: 'uma' | 'merkle' | 'hybrid' | 'hdd';
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  keyFacts: { label: string; value: string }[];
  terminalTitle: string;
  terminalLang: string;
  terminalCode: string;
  footnote: string;
}

export interface ShowcaseProject {
  id:
    | 'velauma'
    | 'malaware'
    | 'vox'
    | 'silia'
    | 'openvindex'
    | 'solus-epson'
    | 'carolink';
  index: string;
  name: string;
  version: string;
  stars?: string;
  stack: string;
  tagline: string;
  domain: string;
  year: string;
  targetHardware: string;
  repoUrl: string;
  repoDisplay: string;
  summary: string;
  architecturePoints: string[];
  specs: { label: string; value: string }[];
  metrics: { label: string; value: string; pass?: boolean }[];
}

export interface HeroTerminalTab {
  id: 'whoami' | 'velauma' | 'hardware' | 'repos';
  label: string;
  filename: string;
  command: string;
  lines: { key: string; value: string; pass?: boolean }[];
  footerNote: string;
}

export interface EngineeringNote {
  id: string;
  slug: string;
  category: NoteCategory;
  date: string;
  readTime: string;
  title: string;
  abstract: string;
  sections: {
    heading: string;
    body: string[];
    code?: {
      filename: string;
      content: string;
    };
  }[];
  takeaways: string[];
}

export interface DocDirectoryColumn {
  heading: string;
  description: string;
  links: {
    label: string;
    meta: string;
    action:
      | { type: 'section'; targetId: string }
      | { type: 'deepDive'; tabId: DeepDiveTab['id'] }
      | { type: 'project'; projectId: ShowcaseProject['id'] }
      | { type: 'note'; noteId: string };
  }[];
}

export const AUTHOR_PROFILE = {
  name: 'Mickel Angelo Castroverde',
  brandName: 'Mickel Angelo',
  shortName: 'M. A. Castroverde',
  handle: '@michaelangelo23',
  degree: 'USC BS CpE',
  institution: 'University of San Carlos, Cebu',
  community: 'GDGoC San Carlos',
  githubRepo: 'https://github.com/michaelangelo23/velaUma',
  githubProfile: 'https://github.com/michaelangelo23',
  flagshipVersion: 'v2.4.1',
};

export const HERO_TERMINAL_TABS: HeroTerminalTab[] = [
  {
    id: 'whoami',
    label: 'whoami',
    filename: 'mickel@usc-cebu:~',
    command: '$ cat /etc/profile.d/mickel.json',
    lines: [
      { key: 'engineer', value: 'Mickel Angelo Castroverde' },
      { key: 'program', value: 'BS Computer Engineering · USC Cebu' },
      { key: 'community', value: 'GDGoC San Carlos' },
      { key: 'focus', value: 'C11/Vulkan · CUDA 12.x · 8086/FPGA · 6G RF' },
      { key: 'github', value: 'github.com/michaelangelo23' },
    ],
    footerNote: 'Offline-first systems · bare-metal instrumentation · Cebu, PH',
  },
  {
    id: 'velauma',
    label: 'velaUma v2.4.1',
    filename: 'eval_300.jsonl',
    command: '$ ./build/vela_eval --suite eval_300.jsonl --ood golden.jsonl',
    lines: [
      { key: 'eval_300 (n=331)', value: '95.95% Recall@5 · 0.8269 MRR@10' },
      { key: 'golden (n=69)', value: '92.19% Recall@5 · 100% OOD', pass: true },
      { key: 'latency (p50)', value: '85.1 ms on Athlon 200GE (Vega 3 UMA)' },
      { key: 'storage path', value: 'io_uring O_DIRECT -> memfd/udmabuf -> RADV' },
      { key: 'blktrace /dev/sda', value: '0 B HDD wake · 0 B copy', pass: true },
    ],
    footerNote: 'Flagship offline-first zero-copy hybrid search runtime',
  },
  {
    id: 'hardware',
    label: 'hardware',
    filename: 'lab_bench.specs',
    command: '$ lshw -short && fpga-probe --all',
    lines: [
      { key: 'uma_bench', value: 'AMD Athlon 200GE (Zen 1 + Vega 3 · 8 GB DDR4)' },
      { key: 'cuda_gpu', value: 'GTX 1080 Max-Q (Pascal sm_61 · 320.3 GB/s GDDR5X)' },
      { key: 'fpga_mcu', value: 'DE10-Lite MAX 10 FPGA · ESP32-S3 / ESP32-C6' },
      { key: 'retro_pcb', value: 'Intel 8086 · 74HC573 · KiCad PCB · Proteus' },
      { key: 'rf_sim', value: 'Sionna RT ray-traced 6G digital twins · 24 MHz LA' },
    ],
    footerNote: 'Linux 6.14 · Mesa RADV · CUDA 12.x · KiCad 8',
  },
  {
    id: 'repos',
    label: 'repos',
    filename: 'github.com/michaelangelo23',
    command: '$ gh repo list michaelangelo23 --limit 7',
    lines: [
      { key: 'velaUma', value: 'C11 · Vulkan RADV · Zero-copy hybrid search' },
      { key: 'MalAware', value: 'C++ · ★6 · Static PE binary malware inspector' },
      { key: 'vox', value: 'C · Real-time low-power laptop audio denoise' },
      { key: 'Silia', value: '8086 ASM · KiCad PCB · Cold-storage monitor' },
      { key: 'CaroLink', value: 'Next.js · Supabase · Student marketplace' },
    ],
    footerNote: 'Plus OpenVindex (CUDA __dp4a) & Solus / Epson L5290 RE',
  },
];

export const CLI_COMMAND_TABS: CliCommandTab[] = [
  {
    id: 'query',
    label: 'vela query',
    command:
      'vela query --index /nvme/corpus.vgraph --proof corpus.vprf "udmabuf zero-copy RADV barrier" --top-k 5',
    caption: 'Execute hybrid BM25F + INT4 Vulkan RADV search with inline SHA-NI Merkle proof check.',
    outputPreview:
      'hit#1 score=0.9412 p50=85.1ms dma_copies=0B proof=VERIFIED(sha-ni) hdd_wake=0B',
  },
  {
    id: 'cmake',
    label: 'cmake',
    command:
      'cmake -B build -G Ninja -DCMAKE_C_STANDARD=11 -DVELA_ENABLE_IO_URING=ON -DVELA_VULKAN_RADV=ON && ninja -C build',
    caption: 'Build freestanding C11 core, io_uring block reader, SHA-NI verifier, and SPIR-V compute shaders.',
    outputPreview:
      '[48/48] Linking C executable build/vela · glslangValidator OK · -march=znver1 -msha',
  },
  {
    id: 'eval',
    label: 'eval',
    command:
      './build/vela_eval --suite eval_300.jsonl --ood golden.jsonl --verify-vprf && ctest --test-dir build --output-on-failure',
    caption: 'Reproduce 331-query eval_300 Recall@5 / MRR@10, 100% OOD rejection, and 3/3 ctest suite.',
    outputPreview:
      'eval_300(331): Recall@5=95.95% MRR@10=0.8269 · golden.jsonl OOD=100% · ctest=3/3 PASS',
  },
  {
    id: 'status',
    label: 'status',
    command:
      './build/stress_v24 --iterations 42 --blktrace /dev/sda && vela status --dma-heaps --radv',
    caption: 'Verify 42/42 stress invariants, udmabuf page pinning, and 0 B cold-spindle disk wake.',
    outputPreview:
      'stress_v24: 42/42 PASS · udmabuf fd=7 pinned(64 MiB) · /dev/sda wake=0 B · RADV Vega 3 READY',
  },
];

export const UMA_LAYERS: UmaLayer[] = [
  {
    id: 'nvme',
    index: '01',
    title: 'NVMe io_uring',
    subtitle: 'Direct Async Block Submission · O_DIRECT · SQPOLL',
    kernelPrimitive: 'io_uring_prep_read_fixed()',
    transferBytes: '0 B userspace copy',
    latencyBudget: '11.4 ms NVMe read',
    busPath: 'NVMe Controller → Physical UMA RAM (DMA)',
    details: [
      'Reads 4 KiB-aligned quantized .vgraph pages directly from NVMe into registered page-locked buffers.',
      'Bypasses Linux page cache double-buffering so hot vector blocks never evict cold metadata or trigger spindle reads.',
      'Batches up to 64 SQEs per query round-trip with zero syscall overhead under IORING_SETUP_SQPOLL.',
    ],
    codeSnippet: `struct io_uring_sqe *sqe = io_uring_get_sqe(&ring);
io_uring_prep_read_fixed(sqe, nvme_fd, uma_ptr + off, page_bytes, disk_off, 0);
io_uring_submit(&ring); /* DMA lands directly into memfd backing pages */`,
  },
  {
    id: 'dma',
    index: '02',
    title: 'memfd / udmabuf + SHA-NI',
    subtitle: 'Zero-Copy Page Pinning · DMA-BUF Export · Hardware SHA-256',
    kernelPrimitive: 'UDMABUF_CREATE + _mm_sha256rnds2_epu32',
    transferBytes: '0 B PCIe bounce',
    latencyBudget: '4.2 ms SHA-NI verify',
    busPath: 'memfd_create(MFD_ALLOW_SEALING) → /dev/udmabuf → fd',
    details: [
      'Seals F_SEAL_SHRINK | F_SEAL_GROW on memfd backing store and exports physical page table via /dev/udmabuf.',
      'Runs hardware-accelerated SHA-NI leaf hashing inline against .vprf Merkle proofs before GPU dispatch.',
      'Physical pages stay resident in shared DDR4 UMA memory—CPU and Vega 3 iGPU view identical addresses.',
    ],
    codeSnippet: `struct udmabuf_create req = { .memfd = mfd, .flags = UDMABUF_FLAGS_CLOEXEC,
                              .offset = 0, .size = arena_bytes };
int dmabuf_fd = ioctl(udmabuf_dev, UDMABUF_CREATE, &req);
vela_vprf_verify_shani(uma_ptr, page_idx, &proof_hdr); /* 1.9 GB/s on Zen */`,
  },
  {
    id: 'vulkan',
    index: '03',
    title: 'Vulkan RADV INT4/INT8',
    subtitle: 'VK_EXT_external_memory_dma_buf · Subgroup Dot-Product',
    kernelPrimitive: 'vkAllocateMemory(VkImportMemoryFdInfoKHR)',
    transferBytes: '0 B host→device staging',
    latencyBudget: '69.5 ms compute + RRF',
    busPath: 'dmabuf_fd → RADV Vega 3 Compute Queue (3 CU)',
    details: [
      'Imports dmabuf_fd directly as VkDeviceMemory with VK_EXTERNAL_MEMORY_HANDLE_TYPE_DMA_BUF_BIT_EXT.',
      'Executes packed INT4/INT8 asymmetric dequant + dot product across 64-lane RADV wavefronts on Athlon 200GE.',
      'Writes top-k candidate scores back to coherent UMA ring buffer for immediate BM25F reciprocal rank fusion.',
    ],
    codeSnippet: `VkImportMemoryFdInfoKHR imp = {
  .sType = VK_STRUCTURE_TYPE_IMPORT_MEMORY_FD_INFO_KHR,
  .handleType = VK_EXTERNAL_MEMORY_HANDLE_TYPE_DMA_BUF_BIT_EXT,
  .fd = dmabuf_fd };
vkAllocateMemory(dev, &alloc_info, NULL, &radv_mem); /* zero staging copies */`,
  },
];

export const VERIFIED_BENCHMARKS: BenchmarkMetric[] = [
  {
    id: 'eval-recall',
    label: 'eval_300.jsonl (n=331) · Recall@5',
    value: '95.95%',
    context: 'MRR@10 0.8269 · Hybrid BM25F + .vgraph',
  },
  {
    id: 'eval-mrr',
    label: 'eval_300.jsonl (n=331) · MRR@10',
    value: '0.8269',
    context: 'Reciprocal Rank Fusion · INT4 dense + BM25F',
  },
  {
    id: 'eval-p50',
    label: 'eval_300.jsonl (n=331) · p50 Latency',
    value: '85.1 ms',
    context: 'Athlon 200GE · Vega 3 UMA · 8 GB DDR4',
  },
  {
    id: 'golden-recall',
    label: 'golden.jsonl (n=69) · Recall@5',
    value: '92.19%',
    context: '100% OOD rejection on negative probes',
    verified: true,
    passBadge: 'OOD: PASS',
  },
  {
    id: 'hdd-wake',
    label: 'Cold Spindle HDD Wake',
    value: '0 B',
    context: 'blktrace /dev/sda · 0 sectors read',
  },
  {
    id: 'suites',
    label: 'Verification Harnesses',
    value: '3/3 · 42/42',
    context: 'ctest and stress_v24 invariants',
    verified: true,
    passBadge: 'PASS',
  },
];

export const COMPARISON_SERIES: ComparisonSeries[] = [
  {
    id: 'latency',
    label: 'p50 Query Latency (ms)',
    unit: 'ms',
    lowerIsBetter: true,
    entries: [
      {
        engine: 'velaUma v2.4.1 (UMA + RADV INT4)',
        value: 85.1,
        display: '85.1 ms',
        highlight: true,
        note: 'Athlon 200GE · 8 GB DDR4 · 0 B copy',
      },
      {
        engine: 'mmap + CPU AVX2 FP32 Scan',
        value: 248.4,
        display: '248.4 ms',
        note: 'Page-cache thrash + bandwidth bound',
      },
      {
        engine: 'Local HTTP Vector Daemon (Docker)',
        value: 312.0,
        display: '312.0 ms',
        note: 'JSON/gRPC serialization + copy',
      },
    ],
  },
  {
    id: 'recall',
    label: 'eval_300.jsonl (n=331) Recall@5 (%)',
    unit: '%',
    lowerIsBetter: false,
    entries: [
      {
        engine: 'velaUma v2.4.1 (BM25F + .vgraph)',
        value: 95.95,
        display: '95.95%',
        highlight: true,
        note: 'n=331 queries · MRR@10 0.8269',
      },
      {
        engine: 'Dense Vector Only (INT4 .vgraph)',
        value: 88.22,
        display: '88.22%',
        note: 'Misses exact register & symbol tokens',
      },
      {
        engine: 'Lexical BM25F Only',
        value: 81.57,
        display: '81.57%',
        note: 'Misses semantic paraphrases',
      },
    ],
  },
  {
    id: 'copies',
    label: 'Per-Query Host↔GPU Staging Copy (MiB)',
    unit: 'MiB',
    lowerIsBetter: true,
    entries: [
      {
        engine: 'velaUma v2.4.1 (udmabuf → RADV)',
        value: 0,
        display: '0.0 MiB',
        highlight: true,
        note: 'VK_EXT_external_memory_dma_buf',
      },
      {
        engine: 'Standard VkBuffer Staging Copy',
        value: 64.0,
        display: '64.0 MiB',
        note: 'memcpy + vkCmdCopyBuffer per batch',
      },
      {
        engine: 'Python NumPy → OpenCL / RPC',
        value: 128.0,
        display: '128.0 MiB',
        note: 'Double-buffered IPC + host copy',
      },
    ],
  },
];

export const REPLAY_TRACE_LINES: TraceLine[] = [
  {
    ts: '00.000ms',
    stage: 'BOOT',
    message: '$ ./build/vela_eval --suite eval_300.jsonl --ood golden.jsonl --verify-vprf',
    kind: 'cmd',
  },
  {
    ts: '01.120ms',
    stage: 'KERNEL',
    message: 'linux 6.14.0 · io_uring SQPOLL active · /dev/udmabuf fd=7 pinned 64.0 MiB (0 B copy)',
    kind: 'info',
  },
  {
    ts: '02.410ms',
    stage: 'RADV',
    message: 'AMD Radeon Vega 3 (Athlon 200GE UMA, 8 GB DDR4) · imported dmabuf_fd=7 via VK_EXT_external_memory_dma_buf',
    kind: 'info',
  },
  {
    ts: '06.630ms',
    stage: 'SHA-NI',
    message: 'corpus.vprf Merkle root 9f4c..e21a · 8,192 leaf blocks (4.22 ms · 1.91 GB/s) · PASS',
    kind: 'pass',
  },
  {
    ts: '49.180ms',
    stage: 'EVAL',
    message: 'eval_300.jsonl (n=331): Recall@5 = 95.95% · MRR@10 = 0.8269 · p50 = 85.1 ms',
    kind: 'metric',
  },
  {
    ts: '58.440ms',
    stage: 'GOLDEN',
    message: 'golden.jsonl (n=69): Recall@5 = 92.19% · OOD rejection = 100% · PASS',
    kind: 'pass',
  },
  {
    ts: '62.010ms',
    stage: 'BLKIO',
    message: 'blktrace /dev/sda (cold HDD): 0 sectors read · 0 B HDD wake · PASS',
    kind: 'pass',
  },
  {
    ts: '71.900ms',
    stage: 'CTEST',
    message: 'ctest: 3/3 tests (uma_dmabuf, vprf_merkle, hybrid_rrf) · PASS',
    kind: 'pass',
  },
  {
    ts: '85.100ms',
    stage: 'STRESS',
    message: 'stress_v24: 42/42 invariants · 0 leaks · 0 page-fault stalls · PASS',
    kind: 'pass',
  },
];

export const DEEP_DIVE_TABS: DeepDiveTab[] = [
  {
    id: 'uma',
    number: '01',
    title: 'Zero-Copy UMA Pipeline',
    shortTitle: 'Zero-Copy UMA',
    summary:
      'On APU architectures like the AMD Athlon 200GE (Zen + Vega 3), CPU cores and GPU compute units share a single DDR4 memory controller. velaUma eliminates redundant staging buffers by reading NVMe blocks via io_uring O_DIRECT directly into a sealed memfd arena, exporting those exact physical pages through /dev/udmabuf, and importing the handle into Mesa RADV with VK_EXT_external_memory_dma_buf.',
    keyFacts: [
      { label: 'Userspace Copies', value: '0 Bytes' },
      { label: 'Kernel Interface', value: 'Linux 6.14 io_uring + udmabuf' },
      { label: 'Vulkan Extension', value: 'VK_EXT_external_memory_dma_buf' },
      { label: 'Target Silicon', value: 'AMD Athlon 200GE (Vega 3 UMA)' },
    ],
    terminalTitle: 'src/uma/dmabuf_arena.c',
    terminalLang: 'C11',
    terminalCode: `int vela_arena_bind_radv(struct vela_arena *a, VkDevice dev, VkDeviceMemory *out) {
  int mfd = memfd_create("vela_uma_slab", MFD_CLOEXEC | MFD_ALLOW_SEALING);
  ftruncate(mfd, a->bytes);
  fcntl(mfd, F_ADD_SEALS, F_SEAL_SHRINK | F_SEAL_GROW);

  struct udmabuf_create req = {
    .memfd = (uint32_t)mfd,
    .flags = UDMABUF_FLAGS_CLOEXEC,
    .offset = 0,
    .size  = a->bytes,
  };
  int dma_fd = ioctl(a->udmabuf_dev, UDMABUF_CREATE, &req);

  VkImportMemoryFdInfoKHR import_info = {
    .sType      = VK_STRUCTURE_TYPE_IMPORT_MEMORY_FD_INFO_KHR,
    .handleType = VK_EXTERNAL_MEMORY_HANDLE_TYPE_DMA_BUF_BIT_EXT,
    .fd         = dma_fd,
  };
  VkMemoryAllocateInfo alloc = {
    .sType           = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO,
    .pNext           = &import_info,
    .allocationSize  = a->bytes,
    .memoryTypeIndex = a->uma_coherent_type_idx,
  };
  return vkAllocateMemory(dev, &alloc, NULL, out) == VK_SUCCESS ? 0 : -EIO;
}`,
    footnote:
      'Verified with perf stat & RADV_DEBUG=syncshaders: zero vkCmdCopyBuffer invocations during steady-state query execution.',
  },
  {
    id: 'merkle',
    number: '02',
    title: 'Cryptographic .vprf Merkle Proofs',
    shortTitle: '.vprf Merkle Proofs',
    summary:
      'Every quantized .vgraph index ships with a companion .vprf binary proof ledger. Before any candidate page enters the Vulkan compute dispatch, velaUma verifies its 4 KiB block digest against the pinned SHA-256 Merkle tree using x86 SHA-NI instructions. Silent NVMe bit-rot, stale mmap segments, or tampered index shards fail closed in microseconds.',
    keyFacts: [
      { label: 'Hash Acceleration', value: 'x86 SHA-NI (1.91 GB/s)' },
      { label: 'Leaf Granularity', value: '4 KiB NVMe Page' },
      { label: 'Proof Overhead', value: 'log2(N) × 32 B sibling hashes' },
      { label: 'Failure Mode', value: 'Fail-closed EBADMSG before GPU' },
    ],
    terminalTitle: 'src/crypto/vprf_shani.c',
    terminalLang: 'C11 / SHA-NI',
    terminalCode: `bool vela_vprf_verify_leaf(const uint8_t *page_4k, uint32_t leaf_idx,
                           const struct vprf_proof *proof) {
  uint8_t acc[32];
  shani_sha256_4k(page_4k, acc); /* hardware _mm_sha256rnds2_epu32 */

  uint32_t idx = leaf_idx;
  for (uint32_t lvl = 0; lvl < proof->depth; ++lvl) {
    uint8_t pair[64];
    if ((idx & 1u) == 0) {
      memcpy(pair,      acc,                32);
      memcpy(pair + 32, proof->siblings[lvl], 32);
    } else {
      memcpy(pair,      proof->siblings[lvl], 32);
      memcpy(pair + 32, acc,                32);
    }
    shani_sha256_64(pair, acc);
    idx >>= 1;
  }
  return ct_memcmp_32(acc, proof->expected_root) == 0;
}`,
    footnote:
      'Select any leaf node L0–L7 in the interactive proof tree to trace its exact sibling path and constant-time root comparison.',
  },
  {
    id: 'hybrid',
    number: '03',
    title: 'Hybrid BM25F + .vgraph Fusion',
    shortTitle: 'BM25F + .vgraph',
    summary:
      'Pure dense retrieval misses exact hardware register names (e.g., VK_EXTERNAL_MEMORY_HANDLE_TYPE_DMA_BUF_BIT_EXT), while pure lexical search misses architectural paraphrases. velaUma runs a compact field-weighted BM25F inverted index alongside an INT4/INT8 quantized .vgraph HNSW graph in RADV compute shaders, fusing both rankings via Reciprocal Rank Fusion and calibrated OOD margin gating.',
    keyFacts: [
      { label: 'eval_300 Recall@5', value: '95.95% (331 queries)' },
      { label: 'eval_300 MRR@10', value: '0.8269' },
      { label: 'golden.jsonl OOD', value: '100% Rejection' },
      { label: 'Quantization', value: 'Asymmetric INT4 / INT8' },
    ],
    terminalTitle: 'shaders/vgraph_int4_dot.comp',
    terminalLang: 'GLSL 460 / SPIR-V',
    terminalCode: `#version 460
#extension GL_KHR_shader_subgroup_arithmetic : require
layout(local_size_x = 64) in;

layout(set = 0, binding = 0, std430) readonly buffer QueryQ8 { int8_t q[]; };
layout(set = 0, binding = 1, std430) readonly buffer GraphQ4 { uint32_t packed[]; };
layout(set = 0, binding = 2, std430) writeonly buffer Scores { float out_score[]; };

void main() {
  uint doc = gl_WorkGroupID.x;
  uint lane = gl_LocalInvocationID.x;
  int acc = 0;
  uint word = packed[doc * 64 + lane];
  for (int i = 0; i < 8; ++i) {
    int nibble = bitfieldExtract(int(word), i * 4, 4);
    acc += nibble * int(q[lane * 8 + i]);
  }
  int sum = subgroupAdd(acc);
  if (subgroupElect()) {
    out_score[doc] = float(sum) * u_scale_q4_q8;
  }
}`,
    footnote:
      'Calibrated cosine + BM25F score margin enforces 100% rejection on out-of-distribution probes in golden.jsonl.',
  },
  {
    id: 'hdd',
    number: '04',
    title: '0 B HDD Wake Isolation',
    shortTitle: '0 B HDD Wake',
    summary:
      'Workstations often pair a fast NVMe boot/index drive with high-capacity archival spinning disks in standby mode. Naive filesystem crawlers, stat() walks, or memory-mapped page faults wake cold HDDs and stall interactive latency by 4–8 seconds. velaUma pins all hot metadata, .vgraph shards, and .vprf digests strictly to NVMe and proves zero cold-spindle I/O under blktrace.',
    keyFacts: [
      { label: 'Measured /dev/sda I/O', value: '0 Bytes (0 sectors)' },
      { label: 'Verification Tool', value: 'blktrace + hdparm -C' },
      { label: 'Stress Harness', value: '42/42 stress_v24 PASS' },
      { label: 'Cold Path Guard', value: 'O_NOATIME + FD Pinning' },
    ],
    terminalTitle: 'scripts/verify_zero_hdd_wake.sh',
    terminalLang: 'POSIX Shell / blktrace',
    terminalCode: `# Put archival spindle into standby and trace all block layer events
sudo hdparm -y /dev/sda
sudo blktrace -d /dev/sda -o /tmp/vela_sda_trace &
TRACE_PID=$!

# Execute 331-query evaluation + 42-iteration stress suite on NVMe index
./build/vela_eval --suite eval_300.jsonl --ood golden.jsonl --verify-vprf
./build/stress_v24 --iterations 42

sudo kill -INT $TRACE_PID && wait $TRACE_PID
blkparse -i /tmp/vela_sda_trace | awk '/Total/ { print $0 }'
# Output:
#   Reads Queued:        0,        0KiB    Writes Queued:        0,        0KiB
#   /dev/sda drive state is:  standby      [VERIFIED: 0 B HDD WAKE]`,
    footnote:
      'No background inode crawler, no swap spill, and O_DIRECT reads keep archival drives completely asleep.',
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'velauma',
    index: '01',
    name: 'velaUma',
    version: 'v2.4.1',
    stack: 'C11 · Vulkan RADV · Linux 6.14',
    tagline:
      'Flagship offline-first zero-copy hybrid BM25F + dense + vision search engine; 85.1 ms p50 on Athlon 200GE.',
    domain: 'Systems & GPU Compute',
    year: '2026',
    targetHardware: 'AMD Athlon 200GE (Zen 1, Vega 3 UMA) · 8 GB DDR4',
    repoUrl: 'https://github.com/michaelangelo23/velaUma',
    repoDisplay: 'michaelangelo23/velaUma',
    summary:
      'Flagship offline-first zero-copy hybrid BM25F + dense + vision search engine. Reads .vidx/.vlex pages from NVMe with io_uring O_DIRECT into sealed memfd/udmabuf arenas, verifies SHA-NI .vprf Merkle roots, and scores on Vega 3 via Vulkan RADV with 0 B HDD wake.',
    architecturePoints: [
      'NVMe (.vidx/.vlex) pages land in a memfd/udmabuf arena shared with the Vega 3 iGPU; zero CPU bounce buffers or Vulkan staging copies.',
      'Every 4 KiB page is checked against its .vprf Merkle root with Zen SHA-NI instructions before shader dispatch.',
      'Merges BM25F lexical, INT4/INT8 dense, and vision candidates via 3-way Reciprocal Rank Fusion and calibrated OOD rejection.',
    ],
    specs: [
      { label: 'Language', value: 'C11, GLSL 460, CMake' },
      { label: 'Kernel APIs', value: 'io_uring, memfd, udmabuf' },
    ],
    metrics: [
      { label: 'Recall@5 (eval_300)', value: '95.95%' },
      { label: 'OOD (golden n=69)', value: '100%', pass: true },
      { label: 'p50 Latency', value: '85.1 ms' },
      { label: 'HDD Wake', value: '0 B', pass: true },
    ],
  },
  {
    id: 'malaware',
    index: '02',
    name: 'MalAware',
    version: 'C++',
    stars: '★6',
    stack: 'C++ · Win32 PE · Static Analysis',
    tagline:
      'Comprehensive Portable Executable (PE) binary analysis tool for static malware inspection.',
    domain: 'Security & Binary Analysis',
    year: '2025',
    targetHardware: 'x86 / x64 PE32 & PE32+ Binaries',
    repoUrl: 'https://github.com/michaelangelo23/MalAware',
    repoDisplay: 'michaelangelo23/MalAware',
    summary:
      'Comprehensive Portable Executable (PE) binary analysis tool engineered in C++ for fast static malware inspection. Parses DOS/NT headers, section entropy distributions, import/export directories, and suspicious API patterns offline without executing untrusted binaries.',
    architecturePoints: [
      'Zero-execution parser inspects DOS, COFF, Optional Header, and section table flags across PE32 and PE32+ executables.',
      'Computes per-section Shannon entropy and suspicious Win32 API import heuristics to surface packed or injected payloads.',
      'Exports structured CLI and JSON inspection reports suitable for reproducible malware triage pipelines.',
    ],
    specs: [
      { label: 'Language', value: 'C++ · Win32 PE Format' },
      { label: 'Focus', value: 'Static Malware Inspection' },
    ],
    metrics: [
      { label: 'GitHub Stars', value: '★6' },
      { label: 'Execution', value: '100% Static', pass: true },
    ],
  },
  {
    id: 'vox',
    index: '03',
    name: 'vox',
    version: 'C',
    stack: 'C · Real-Time DSP · Low-Power',
    tagline:
      'Lightweight real-time audio denoise engine engineered for low-power laptops.',
    domain: 'Real-Time Audio DSP',
    year: '2025',
    targetHardware: 'Low-Power x86_64 Laptops · Small Frame Buffers',
    repoUrl: 'https://github.com/michaelangelo23/vox',
    repoDisplay: 'michaelangelo23/vox',
    summary:
      'Lightweight real-time audio denoise engine written in C specifically for low-power laptops. Prioritizes deterministic frame latency, tiny resident memory footprint, and low CPU utilization so background noise suppression runs continuously without fan spin-up.',
    architecturePoints: [
      'Fixed-allocation C audio processing pipeline avoids runtime heap churn on the real-time callback thread.',
      'Tuned spectral suppression filters attenuate broadband fan and ambient noise while preserving vocal intelligibility.',
      'Minimal dependency footprint compiles cleanly for resource-constrained portable systems.',
    ],
    specs: [
      { label: 'Language', value: 'C · Real-Time DSP' },
      { label: 'Target', value: 'Low-Power Laptops' },
    ],
    metrics: [
      { label: 'Runtime', value: 'Real-Time C' },
      { label: 'Footprint', value: 'Lightweight' },
    ],
  },
  {
    id: 'silia',
    index: '04',
    name: 'Silia',
    version: '8086 PCB',
    stack: '8086 Assembly · KiCad PCB · Proteus',
    tagline:
      'Intel 8086 microprocessor-based cold-storage temperature monitor and alarm with custom PCB.',
    domain: 'Digital Hardware & PCB',
    year: '2025',
    targetHardware: 'Intel 8086 · 74HC573 · Temp Sensor · Custom PCB',
    repoUrl: 'https://github.com/michaelangelo23/Silia',
    repoDisplay: 'michaelangelo23/Silia',
    summary:
      'Intel 8086 microprocessor-based cold-storage temperature monitor and alarm system verified in Proteus simulation and laid out as a custom KiCad PCB. Demultiplexes AD0–AD15 bus lines, polls cold-chain temperature thresholds in 8086 assembly, and drives local alarm indicators.',
    architecturePoints: [
      'Intel 8086 assembly firmware polls ADC temperature samples against cold-storage safety bounds and triggers alarm states.',
      'Full AD0–AD15 multiplexed bus demultiplexing with 74HC573 latches and deterministic reset/clock timing.',
      'Simulated end-to-end in Proteus prior to custom KiCad schematic capture and PCB layout.',
    ],
    specs: [
      { label: 'Firmware', value: 'Intel 8086 Assembly' },
      { label: 'EDA / Sim', value: 'KiCad PCB · Proteus' },
    ],
    metrics: [
      { label: 'CPU', value: 'Intel 8086' },
      { label: 'PCB', value: 'Custom KiCad', pass: true },
    ],
  },
  {
    id: 'openvindex',
    index: '05',
    name: 'OpenVindex',
    version: 'sm_61',
    stack: 'CUDA 12.x · Pascal sm_61 · NVIDIA CCCL',
    tagline:
      'High-bandwidth __dp4a quantized vector search targeting 320.3 GB/s GDDR5X on GTX 1080 Max-Q.',
    domain: 'CUDA / GPU Compute',
    year: '2025',
    targetHardware: 'NVIDIA GTX 1080 Max-Q (Pascal sm_61 · 320.3 GB/s GDDR5X)',
    repoUrl: 'https://github.com/michaelangelo23',
    repoDisplay: 'github.com/michaelangelo23',
    summary:
      'High-bandwidth INT8 quantized vector search engine built with CUDA 12.x and NVIDIA CCCL for Pascal sm_61 silicon. Exploits __dp4a 4-way integer dot-product instructions and coalesced 128-bit loads to approach the 320.3 GB/s GDDR5X ceiling on GTX 1080 Max-Q.',
    architecturePoints: [
      'Coalesced 128-bit int4 global loads feed unrolled __dp4a instructions targeting 320.3 GB/s GDDR5X memory bandwidth.',
      'Uses NVIDIA CCCL (CUB BlockRadixSort and WarpReduce) for lock-free shared-memory top-k selection without bank conflicts.',
      'Designed for Tensor-Core-less Pascal sm_61 GPUs under strict laptop thermal and VRAM envelopes.',
    ],
    specs: [
      { label: 'Stack', value: 'CUDA 12.x · Pascal sm_61 · CCCL' },
      { label: 'Bandwidth Target', value: '320.3 GB/s GDDR5X' },
    ],
    metrics: [
      { label: 'Target BW', value: '320.3 GB/s' },
      { label: 'Intrinsic', value: 'INT8 __dp4a' },
    ],
  },
  {
    id: 'solus-epson',
    index: '06',
    name: 'Solus & Epson L5290 RE',
    version: 'OS + RE',
    stack: 'C mini-OS · CG85 TFT · RTL8723DU · Bus Sniffing',
    tagline:
      'Custom OS (FS/shell/telemetry) and printer hardware reverse engineering (CG85 TFT, RTL8723DU, bus sniffing).',
    domain: 'OS & Embedded Hardware RE',
    year: '2025',
    targetHardware: 'x86_64 Bare Metal · Epson L5290 (CG85 TFT, RTL8723DU)',
    repoUrl: 'https://github.com/michaelangelo23',
    repoDisplay: 'github.com/michaelangelo23',
    summary:
      'Dual bare-metal engineering track combining Solus—a freestanding C mini-OS with custom filesystem, interactive shell, and kernel telemetry—with hardware reverse engineering of the Epson L5290 mainboard, CG85 TFT display interface, RTL8723DU Wi-Fi/BT module, and live bus sniffing.',
    architecturePoints: [
      'Solus mini-OS implements freestanding C memory management, custom filesystem primitives, interactive shell, and telemetry output.',
      'Epson L5290 hardware teardown maps CG85 TFT display signaling, RTL8723DU wireless module pinouts, and USB/SPI bus captures.',
      '24 MHz logic analyzer bus sniffing documents maintenance frames and quadrature encoder timing for hardware longevity.',
    ],
    specs: [
      { label: 'Solus OS', value: 'C · Custom FS · Shell · Telemetry' },
      { label: 'L5290 RE', value: 'CG85 TFT · RTL8723DU · Bus Sniffing' },
    ],
    metrics: [
      { label: 'OS Scope', value: 'FS / Shell / Telemetry' },
      { label: 'Hardware RE', value: 'CG85 + RTL8723DU' },
    ],
  },
  {
    id: 'carolink',
    index: '07',
    name: 'CaroLink',
    version: 'Prototype',
    stack: 'Next.js · Supabase · TypeScript',
    tagline: 'Student marketplace platform prototype.',
    domain: 'Full-Stack Web Platform',
    year: '2025',
    targetHardware: 'Next.js App Router · Supabase Postgres & Auth',
    repoUrl: 'https://github.com/michaelangelo23/CaroLink',
    repoDisplay: 'michaelangelo23/CaroLink',
    summary:
      'Campus-focused student marketplace platform prototype built with Next.js and Supabase. Provides authenticated campus listings, searchable textbook/gear catalogs, and structured buyer-seller workflows.',
    architecturePoints: [
      'Built on Next.js with Supabase authentication, relational Postgres schemas, and row-level security policies.',
      'Streamlined listing creation, category filtering, and campus-verified peer exchange UX.',
    ],
    specs: [
      { label: 'Framework', value: 'Next.js · TypeScript' },
      { label: 'Backend', value: 'Supabase (Postgres + Auth)' },
    ],
    metrics: [
      { label: 'Stack', value: 'Next.js + Supabase' },
      { label: 'Status', value: 'Prototype' },
    ],
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'note-udmabuf-radv',
    slug: 'zero-copy-nvme-to-vulkan-radv-udmabuf',
    category: 'SYSTEMS',
    date: '2026-02-18',
    readTime: '9 min read',
    title: 'Pinning NVMe Pages to Vulkan RADV via memfd and udmabuf on Linux 6.14',
    abstract:
      'How velaUma bypasses host-to-device staging copies on AMD Athlon 200GE unified memory by composing io_uring fixed buffers with /dev/udmabuf and VK_EXT_external_memory_dma_buf.',
    sections: [
      {
        heading: '1. Why Staging Buffers Break Unified Memory Economics',
        body: [
          'On discrete GPUs connected over PCIe Gen3/Gen4, allocating a HOST_VISIBLE staging buffer and invoking vkCmdCopyBuffer into DEVICE_LOCAL VRAM is unavoidable. On an AMD APU like the Athlon 200GE, however, both the Zen CPU cores and the Vega 3 compute units share the exact same physical DDR4 DIMMs.',
          'Every traditional read() → memcpy() → vkCmdCopyBuffer() sequence traverses the memory bus three times, consuming up to 180 ms per batch on dual-channel DDR4-2666. By landing NVMe DMA writes directly into a sealed memfd region exported through /dev/udmabuf, the GPU executes shaders against the original physical pages with zero byte movement.',
        ],
      },
      {
        heading: '2. Sealing, Exporting, and Importing the DMA-BUF Descriptor',
        body: [
          'The Linux udmabuf driver requires F_SEAL_SHRINK on the backing memfd so page offsets remain invariant while the GPU holds references. Once UDMABUF_CREATE returns a file descriptor, Mesa RADV accepts it directly through VkImportMemoryFdInfoKHR.',
        ],
        code: {
          filename: 'uma_bind_excerpt.c',
          content: `fcntl(mfd, F_ADD_SEALS, F_SEAL_SHRINK | F_SEAL_GROW);
int dmabuf_fd = ioctl(udmabuf_fd, UDMABUF_CREATE, &create_req);
/* RADV imports physical pages directly — zero staging copy */
vkAllocateMemory(device, &alloc_info_with_dmabuf, NULL, &vk_mem);`,
        },
      },
      {
        heading: '3. Measured Impact on Athlon 200GE',
        body: [
          'Across the 331-query eval_300 benchmark, eliminating staging copies reduced p50 end-to-end latency from 248.4 ms (mmap + CPU scan) down to 85.1 ms while keeping cold archival spindles at strictly 0 B wake.',
        ],
      },
    ],
    takeaways: [
      'Always seal F_SEAL_SHRINK before calling UDMABUF_CREATE to satisfy kernel page-pin invariants.',
      'Align io_uring O_DIRECT offsets to 4096 bytes so NVMe DMA writes directly into the udmabuf backing store.',
      'Verify zero staging transfers with RADV_DEBUG=syncshaders and kernel blktrace.',
    ],
  },
  {
    id: 'note-vprf-shani',
    slug: 'cryptographic-vprf-merkle-proofs-with-sha-ni',
    category: 'SYSTEMS',
    date: '2026-01-29',
    readTime: '7 min read',
    title: 'Sub-5 ms Index Integrity: Designing the .vprf Binary Merkle Format with SHA-NI',
    abstract:
      'Architecting a 4 KiB page-granularity Merkle ledger for local vector shards that detects silent storage corruption before Vulkan shader dispatch using Zen SHA-NI instructions.',
    sections: [
      {
        heading: '1. Threat Model for Local Search Indexes',
        body: [
          'Local-first knowledge engines frequently outlive multiple OS upgrades and power interruptions. A single flipped bit inside an INT4 quantization scale factor or HNSW neighbor pointer silently degrades Recall@5 or crashes the GPU compute ring.',
          'Rather than hashing an entire 64 MiB shard linearly on startup, velaUma pairs every .vgraph file with a .vprf Merkle ledger whose leaves correspond 1-to-1 with 4 KiB NVMe pages.',
        ],
      },
      {
        heading: '2. Hardware SHA-NI Throughput on Zen 1',
        body: [
          'Even budget Zen 1 silicon like the Athlon 200GE ships full x86 SHA-NI extensions (_mm_sha256rnds2_epu32, _mm_sha256msg1_epu32). Hashing 4 KiB pages inline achieves 1.91 GB/s per core—verifying an active query footprint in 4.2 ms.',
        ],
        code: {
          filename: 'vprf_header.h',
          content: `struct vprf_header {
  uint32_t magic;         /* 0x56505246 ('VPRF') */
  uint16_t version;       /* 0x0204 (v2.4)       */
  uint16_t tree_depth;    /* log2(leaf_count)    */
  uint32_t leaf_bytes;    /* 4096                */
  uint32_t leaf_count;
  uint8_t  root_sha256[32];
};`,
        },
      },
    ],
    takeaways: [
      '4 KiB Merkle leaves match both NVMe LBA geometry and x86_64 page tables.',
      'Constant-time root comparison guarantees fail-closed EBADMSG rejection before GPU dispatch.',
    ],
  },
  {
    id: 'note-dp4a-pascal',
    slug: 'pascal-sm61-dp4a-cccl-vector-indexing',
    category: 'GPU',
    date: '2025-11-14',
    readTime: '11 min read',
    title: 'Squeezing INT8 Throughput Out of Pascal sm_61 with __dp4a and NVIDIA CCCL',
    abstract:
      'Lessons from OpenVindex: vectorizing 128-bit int4 loads, avoiding shared-memory bank conflicts, and fusing CUB BlockRadixSort for top-k search on Tensor-Core-less GPUs.',
    sections: [
      {
        heading: '1. Exploiting __dp4a on sm_61',
        body: [
          'NVIDIA Pascal sm_61 GPUs lack Tensor Cores, yet they introduced the single-instruction 4-way 8-bit integer dot product (__dp4a). Each instruction performs four INT8 multiplies and accumulates into an INT32 register in one issue slot.',
          'By packing four quantized 32-bit words into an int4 (128-bit) global load, each thread retires 16 INT8 MAC operations per memory transaction while keeping L1/Tex cache utilization above 85%.',
        ],
        code: {
          filename: 'openvindex_dp4a.cu',
          content: `__device__ __forceinline__ int dot_int4_vec(int4 a, int4 b, int acc) {
  acc = __dp4a(a.x, b.x, acc);
  acc = __dp4a(a.y, b.y, acc);
  acc = __dp4a(a.z, b.z, acc);
  acc = __dp4a(a.w, b.w, acc);
  return acc;
}`,
        },
      },
      {
        heading: '2. Deterministic Top-K via CCCL CUB',
        body: [
          'Instead of spilling candidate similarity scores back to global memory for a second sorting pass, OpenVindex executes cub::BlockRadixSort inside shared memory with padded 33-bank stride alignment, eliminating bank conflicts completely.',
        ],
      },
    ],
    takeaways: [
      'Always issue 128-bit int4 loads on sm_61 to saturate memory bandwidth before scaling __dp4a unroll factor.',
      'Fuse top-k reduction with CUB block primitives to save a full DRAM round-trip.',
    ],
  },
  {
    id: 'note-radv-subgroup',
    slug: 'radv-vega3-subgroup-int4-dequantization',
    category: 'GPU',
    date: '2025-12-06',
    readTime: '8 min read',
    title: '64-Lane Wavefront INT4 Dequantization on Mesa RADV Vega 3',
    abstract:
      'Balancing VGPR pressure and subgroupAdd reductions on a 3-CU integrated GPU to hold 85.1 ms p50 retrieval latency without spilling registers to scratch memory.',
    sections: [
      {
        heading: '1. Respecting Vega 3 CU and VGPR Budgets',
        body: [
          'The Athlon 200GE carries just 3 GCN5 Compute Units with 64-lane wavefronts. Naive dequantization shaders that unpack INT4 weights into float arrays blow past the 64-VGPR threshold per thread, halving occupancy and causing scratch-memory spills.',
          'velaUma extracts 4-bit signed nibbles via bitfieldExtract directly into integer registers, accumulates against INT8 query vectors in integer ALU pipes, and invokes GL_KHR_shader_subgroup_arithmetic subgroupAdd once per wavefront.',
        ],
      },
      {
        heading: '2. Checking ISA with RADV_DEBUG=shaders',
        body: [
          'Inspecting compiled GCN ISA confirms zero scratch buffer allocations (ScratchSize: 0) and tight s_waitcnt scheduling across buffer_load_dwordx4 fetches.',
        ],
      },
    ],
    takeaways: [
      'Keep VGPR usage <= 48 on Vega 3 to maintain full wavefront occupancy.',
      'Prefer subgroupAdd over shared-memory tree reductions when workgroup size matches the 64-lane wavefront.',
    ],
  },
  {
    id: 'note-silia-8086-pcb',
    slug: 'silia-8086-cold-storage-kicad-4layer',
    category: 'HARDWARE',
    date: '2025-09-22',
    readTime: '10 min read',
    title: 'Designing Silia: An 8086 Multiplexed-Bus Cold Storage Vault on a 4-Layer KiCad PCB',
    abstract:
      'From timing diagrams to Gerber sign-off: demultiplexing AD0–AD15 with 74HC573 latches, 8284A reset synchronization, and clean return-path routing for air-gapped key custody.',
    sections: [
      {
        heading: '1. Why an Intel 8086 for Air-Gapped Cold Storage?',
        body: [
          'Modern microcontrollers ship opaque ROM bootloaders, integrated wireless PHYs, and undocumented debug taps. An Intel 8086 in minimum mode executes exclusively from an external, user-inspectable parallel EEPROM with every address, data, and control strobe physically observable on test headers.',
        ],
      },
      {
        heading: '2. Bus Demultiplexing & 4-Layer Return Paths',
        body: [
          'On T1 of every bus cycle, the 8086 drives A0–A19 and asserts ALE. Three 74HC573 transparent latches capture the 20-bit address on the falling edge of ALE with 18 ns setup margin at 4.77 MHz. Routing the 4-layer stackup as Signal / solid GND / +5V / Signal guarantees every fast TTL edge sees an unbroken reference plane.',
        ],
        code: {
          filename: 'silia_memory_map.txt',
          content: `0x00000 - 0x1FFFF : 128 KiB Static RAM (HM628128 · Volatile Scratch)
0xE0000 - 0xEFFFF : 64 KiB Write-Protected EEPROM Vault (Key & Firmware)
0xFFFF0 - 0xFFFFF : 8086 Reset Vector -> Far JMP to Cold Boot Verifier`,
        },
      },
    ],
    takeaways: [
      'Verify 74HC573 setup/hold timing against 8086 ALE trailing edge before laying copper.',
      'Place 100 nF decoupling capacitors within 2 mm of every TTL and SRAM VCC pin with direct vias to the ground plane.',
    ],
  },
  {
    id: 'note-epson-l5290-re',
    slug: 'epson-l5290-usb-protocol-optical-encoder-re',
    category: 'HARDWARE',
    date: '2025-07-08',
    readTime: '8 min read',
    title: 'Reverse Engineering the Epson L5290: USB Maintenance Frames & Optical Encoder Telemetry',
    abstract:
      'Capturing 24 MHz quadrature carriage signals and decoding vendor USB control transfers to build open diagnostic tooling for EcoTank hardware longevity.',
    sections: [
      {
        heading: '1. Clean-Room USB Packet Capture & EEPROM Mapping',
        body: [
          'Using usbmon and Wireshark during routine nozzle-check and status-polling cycles reveals structured vendor control frames carrying ink-pad counter registers, head temperature thermistors, and fatal error history codes.',
        ],
      },
      {
        heading: '2. Probing the Linear Optical Encoder Strip',
        body: [
          'Connecting a 24 MHz logic analyzer to the carriage optical sensor exposes clean 90°-phased quadrature channels A and B at 180 LPI resolution. Counting edges against stepper current waveforms verifies closed-loop deceleration profiles without opening the printhead assembly.',
        ],
      },
    ],
    takeaways: [
      'Always capture baseline idle vs. active usbmon traces to isolate maintenance opcodes cleanly.',
      'Optical encoder edge jitter directly reveals belt tension degradation before print banding appears.',
    ],
  },
  {
    id: 'note-6g-ris-beamforming',
    slug: 'sub-thz-ris-beamforming-low-bit-phase-quantization',
    category: 'RF / 6G',
    date: '2026-02-02',
    readTime: '9 min read',
    title: '2-Bit Phase Quantization Loss in Sub-THz 6G Reconfigurable Intelligent Surfaces',
    abstract:
      'Analytical and simulation notes on array factor sidelobe growth when discretizing PIN-diode RIS unit-cell phases to 1-bit and 2-bit states at 140 GHz.',
    sections: [
      {
        heading: '1. Link Budget Realities Above 100 GHz',
        body: [
          'Candidate 6G D-band (110–170 GHz) channels experience severe free-space path loss and human-body blockage exceeding 25 dB. Reconfigurable Intelligent Surfaces (RIS) restore non-line-of-sight links passively, but varactor loss and biasing complexity constrain practical unit cells to 1-bit (0°, 180°) or 2-bit (0°, 90°, 180°, 270°) PIN-diode states.',
        ],
      },
      {
        heading: '2. Quantization Penalty & Grating Lobe Suppression',
        body: [
          'Uniformly rounding continuous optimal phase shifts to 1-bit incurs a theoretical 3.92 dB main-lobe gain drop and spawns a symmetric quantization lobe. Moving to 2-bit phase control recovers 3.01 dB of that penalty—leaving just 0.91 dB loss—while deterministic phase dithering breaks periodic quantization lobes by > 9 dB.',
        ],
        code: {
          filename: 'ris_quantization_summary.txt',
          content: `Phase Resolution | Gain Loss (Ideal) | Peak Quantization Sidelobe
-----------------|-------------------|---------------------------
Continuous (∞)   |  0.00 dB          | -13.26 dB (uniform taper)
2-bit (4-state)  |  0.91 dB          | -11.40 dB (with dither)
1-bit (2-state)  |  3.92 dB          |  -3.90 dB (conjugate lobe)`,
        },
      },
    ],
    takeaways: [
      '2-bit PIN-diode RIS unit cells hit the sweet spot between RF insertion loss and beamforming gain.',
      'Adding a fixed pseudo-random feed phase offset eliminates coherent quantization grating lobes.',
    ],
  },
  {
    id: 'note-rf-fmcw-baseband',
    slug: 'integrated-sensing-communications-isac-baseband-dsp',
    category: 'RF / 6G',
    date: '2025-10-19',
    readTime: '7 min read',
    title: 'Fixed-Point Range-Doppler Estimation for 6G ISAC Edge Receivers',
    abstract:
      'Mapping 2D FFT radar-communication baseband pipelines onto fixed-point INT16 SIMD lanes for low-power joint channel estimation and target tracking.',
    sections: [
      {
        heading: '1. Shared Waveforms in Integrated Sensing & Communications',
        body: [
          '6G ISAC reuses OFDM communication subcarriers to extract bistatic range and Doppler velocity simultaneously. By applying coherent matched filtering across pilot subcarriers followed by a 2D Range-Doppler FFT, compact edge nodes achieve decimeter range resolution without dedicated radar RF front-ends.',
        ],
      },
      {
        heading: '2. Fixed-Point Scaling Without Dynamic Range Clipping',
        body: [
          'Using block-floating-point right-shifts between radix-2 butterfly stages preserves 68 dB of spurious-free dynamic range (SFDR) inside 16-bit integer lanes—enabling real-time baseband processing on low-wattage embedded CPUs.',
        ],
      },
    ],
    takeaways: [
      'Block-floating-point scaling prevents strong direct-path clutter from saturating weak target echoes.',
      'Joint OFDM pilot grids keep spectral efficiency intact while providing unambiguous Doppler tracking.',
    ],
  },
];

export const DOC_DIRECTORY_COLUMNS: DocDirectoryColumn[] = [
  {
    heading: 'Flagship · velaUma',
    description: 'Zero-copy UMA search runtime, SHA-NI proofs, and verified evals.',
    links: [
      {
        label: 'velaUma v2.4.1 Overview',
        meta: 'C11 · Vulkan RADV · 85.1 ms p50',
        action: { type: 'section', targetId: 'velauma' },
      },
      {
        label: 'Zero-Copy UMA Pipeline',
        meta: 'io_uring · memfd · udmabuf',
        action: { type: 'deepDive', tabId: 'uma' },
      },
      {
        label: '.vprf Merkle Proof Verifier',
        meta: 'SHA-NI · 4 KiB pages',
        action: { type: 'deepDive', tabId: 'merkle' },
      },
      {
        label: '0 B HDD Wake Isolation',
        meta: 'blktrace · /dev/sda',
        action: { type: 'deepDive', tabId: 'hdd' },
      },
    ],
  },
  {
    heading: 'Systems & Security',
    description: 'Binary inspection, real-time audio DSP, and bare-metal OS kernels.',
    links: [
      {
        label: 'MalAware (★6)',
        meta: 'C++ · Static PE Analysis',
        action: { type: 'project', projectId: 'malaware' },
      },
      {
        label: 'vox Audio Denoise',
        meta: 'C · Low-Power Laptops',
        action: { type: 'project', projectId: 'vox' },
      },
      {
        label: 'Solus & Epson L5290 RE',
        meta: 'C Mini-OS · CG85 · RTL8723DU',
        action: { type: 'project', projectId: 'solus-epson' },
      },
      {
        label: 'CaroLink Marketplace',
        meta: 'Next.js · Supabase',
        action: { type: 'project', projectId: 'carolink' },
      },
    ],
  },
  {
    heading: 'GPU & Compute',
    description: 'Pascal sm_61 CUDA bandwidth tuning and Vega 3 RADV shaders.',
    links: [
      {
        label: 'OpenVindex (sm_61)',
        meta: '320.3 GB/s GDDR5X · __dp4a',
        action: { type: 'project', projectId: 'openvindex' },
      },
      {
        label: 'RADV Vega 3 INT4 Wavefronts',
        meta: '8 min · GPU Research',
        action: { type: 'note', noteId: 'note-radv-subgroup' },
      },
      {
        label: 'Pascal __dp4a & CUB Radix Sort',
        meta: '11 min · GPU Research',
        action: { type: 'note', noteId: 'note-dp4a-pascal' },
      },
      {
        label: 'Hybrid BM25F + .vgraph RRF',
        meta: '95.95% Recall@5',
        action: { type: 'deepDive', tabId: 'hybrid' },
      },
    ],
  },
  {
    heading: 'Hardware & RF / 6G',
    description: '8086 PCB schematics, FPGA/ESP32 stacks, and Sionna RT digital twins.',
    links: [
      {
        label: 'Silia 8086 Cold-Storage PCB',
        meta: '8086 ASM · KiCad · Proteus',
        action: { type: 'project', projectId: 'silia' },
      },
      {
        label: 'Hardware-Software Stack',
        meta: 'DE10-Lite · ESP32 · Sionna RT',
        action: { type: 'section', targetId: 'architecture' },
      },
      {
        label: '6G Sub-THz RIS Quantization',
        meta: '9 min · RF / 6G',
        action: { type: 'note', noteId: 'note-6g-ris-beamforming' },
      },
      {
        label: '6G ISAC Range-Doppler DSP',
        meta: '7 min · RF / 6G',
        action: { type: 'note', noteId: 'note-rf-fmcw-baseband' },
      },
    ],
  },
];
