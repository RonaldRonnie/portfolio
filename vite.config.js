import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves from repository subpaths; relative base keeps asset URLs correct.
export default defineConfig({
  plugins: [react()],
  base: './',
});
