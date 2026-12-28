import { defineConfig } from 'vite';
import { copyFileSync } from 'node:fs';
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    }
  },
  plugins: [{
    name: 'copy-opencascade-assets',
    configureServer(server) {
      const source = resolve('node_modules/occt-import-js/dist');
      server.middlewares.use((request, response, next) => {
        const asset = request.url?.split('?')[0]?.slice(1);
        if (asset !== 'occt-import-js.js' && asset !== 'occt-import-js.wasm') return next();
        response.setHeader('Content-Type', asset.endsWith('.wasm') ? 'application/wasm' : 'text/javascript');
        createReadStream(resolve(source, asset)).pipe(response);
      });
    },
    closeBundle() {
      const source = resolve('node_modules/occt-import-js/dist');
      const output = resolve('dist');
      copyFileSync(resolve(source, 'occt-import-js.js'), resolve(output, 'occt-import-js.js'));
      copyFileSync(resolve(source, 'occt-import-js.wasm'), resolve(output, 'occt-import-js.wasm'));
    }
  }],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true
  }
});
