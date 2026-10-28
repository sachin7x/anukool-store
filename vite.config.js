import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: '127.0.0.1',
    strictPort: true,
    // Proxy /api requests to the Express backend so session cookies work
    // (sameSite: strict cookies require same-origin requests)
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true
      }
    }
  },
  preview: {
    port: 5173,
    host: '127.0.0.1',
    strictPort: true,
    allowedHosts: true
  }
});
