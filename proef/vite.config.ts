import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import '../src/content/lessonTextsNode';
export default defineConfig({ root: __dirname, base: './', publicDir: false, plugins: [react()],
  build: { outDir: '/tmp/proefdist', emptyOutDir: true, rollupOptions: { input: [resolve(__dirname, 'index.html'), resolve(__dirname, 'kaart.html')] } } });
