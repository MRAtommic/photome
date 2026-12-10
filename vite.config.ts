import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { localStudioPlugin } from './scripts/local-studio-plugin';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localStudioPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
