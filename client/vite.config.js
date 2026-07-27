import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the visualizer client.
// The dev server runs on port 5173 and talks to the Express API on :5000.
// Because the API enables CORS we can call it directly by absolute URL,
// but we also proxy /api here so relative requests work in dev too.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
