
import { defineConfig } from 'vite';

export default defineConfig({
    base: '/ITF-TAEKWONDO-MANAGEMENT/',

    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true
    },

    build: {
        outDir: 'dist',
        sourcemap: false,
        minify: 'esbuild'
    },

    publicDir: 'public'
});
