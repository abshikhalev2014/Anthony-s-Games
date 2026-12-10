import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'vite-source-entry-html',
        transformIndexHtml: {
          order: 'pre',
          handler(html: string): string {
            return html.replace(
              /<!--\s*APP_ENTRY_START\s*-->[\s\S]*?<!--\s*APP_ENTRY_END\s*-->/,
              '<script type="module" src="./src/main.tsx"></script>'
            );
          },
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and syncs gh-pages/ static bundle so both
      // Vite builds and raw GitHub Pages root hosting work without a build step.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distAssetsDir = path.resolve(distDir, 'assets');
          const ghPagesDir = path.resolve(__dirname, 'gh-pages');
          if (fs.existsSync(distAssetsDir)) {
            const builtFiles = fs.readdirSync(distAssetsDir);
            const jsFile = builtFiles.find((f) => f.endsWith('.js'));
            const cssFile = builtFiles.find((f) => f.endsWith('.css'));
            if (jsFile || cssFile) {
              fs.mkdirSync(ghPagesDir, {recursive: true});
              if (jsFile) {
                fs.copyFileSync(path.join(distAssetsDir, jsFile), path.join(ghPagesDir, 'app.js'));
              }
              if (cssFile) {
                fs.copyFileSync(path.join(distAssetsDir, cssFile), path.join(ghPagesDir, 'app.css'));
              }
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
