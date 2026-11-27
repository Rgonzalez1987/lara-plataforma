import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'path';

function keepRootPwaLinks(): Plugin {
  return {
    name: 'keep-root-pwa-links',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html
          .replace(/href="\.?\/assets\/manifest[^"]*\.json"/g, 'href="./manifest.json"')
          .replace(/href="\.?\/assets\/bg[^"]*\.png"/g, 'href="./bg.png"');
      },
    },
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName === 'index.html' && chunk.type === 'asset' && typeof chunk.source === 'string') {
          chunk.source = chunk.source
            .replace(/href="\.?\/assets\/manifest[^"]*\.json"/g, 'href="./manifest.json"')
            .replace(/href="\.?\/assets\/bg[^"]*\.png"/g, 'href="./bg.png"');
        }
        if (/^assets\/(manifest|bg)-[^/]+\.(json|png)$/.test(fileName)) {
          delete bundle[fileName];
        }
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [keepRootPwaLinks()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
    },
  },
});
