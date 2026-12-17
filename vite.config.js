import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        prezentovat: resolve(__dirname, 'prezentovat.html'),
        ukol: resolve(__dirname, 'ukol.html'),
        vanoce: resolve(__dirname, 'vanoce.html'),
      },
    },
  },
});