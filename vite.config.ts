import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works on GitHub Pages under /atlas-web/
// and on any other static host. Routing uses the URL hash.
export default defineConfig({
  base: './',
  plugins: [react()],
});
