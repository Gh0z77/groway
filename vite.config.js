import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// three.js (~520 kB) is already split into its own lazy chunk, so the size warning is expected
export default defineConfig({ plugins: [react()], base: './', build: { chunkSizeWarningLimit: 600 } });
