import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'framer-motion': path.resolve(__dirname, 'node_modules/framer-motion/dist/es/index.mjs'),
    },
  },
  optimizeDeps: {
    include: ['framer-motion', 'gsap', 'lucide-react'],
  },
});
