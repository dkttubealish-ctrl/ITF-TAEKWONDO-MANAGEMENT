
import { defineConfig } from 'vite';

// Vite configuration
export default defineConfig({

    // Development server settings
    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true
    },

    // Production build settings
    build: {
        outDir: 'dist',
        sourcemap: false,
        minify: 'esbuild'
    },

    // Public assets directory
    publicDir: 'public'

});
