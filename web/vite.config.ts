import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Build output is uploaded to S3 and served via CloudFront (Phase 0).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
});
