import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production Vite configuration for deployed domains
// Use this when deploying to production with custom domains
export default defineConfig({
  plugins: [react()],
  server: {
    // In production, you might still use this for local testing
    // but typically you'd use a proper web server (nginx, apache, etc.)
    port: 5173,
    host: '127.0.0.1',  // or 0.0.0.0 for Docker/cloud deployment
    strictPort: true
  },
  preview: {
    port: 5173,
    host: '127.0.0.1',
    strictPort: true,
    allowedHosts: true
  },
  // Base URL for deployment (if not serving from root)
  // base: '/',  // default is root

  // For production builds, you might want to configure:
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Rollup options for optimization
    rollupOptions: {
      // Externalize dependencies that shouldn't be bundled
      // external: ['react', 'react-dom'],
      output: {
        // Asset file names
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
});