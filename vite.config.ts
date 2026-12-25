import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Manila',
    }).format(new Date())),
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: { '@': import.meta.dirname },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
