import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use the repo subpath when building for GitHub Pages; otherwise serve from root.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? '/jesus-glory-centre-ministries/' : '/',
  server: {
    host: true,
  },
});
