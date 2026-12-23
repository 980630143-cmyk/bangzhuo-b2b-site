import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base './' so the static build runs cleanly on both
// GitHub Pages subpaths (/bangzhuo-b2b-site/) and future custom root domains.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },
});
