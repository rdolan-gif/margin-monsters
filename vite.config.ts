import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { VitePWA } from 'vite-plugin-pwa';

// `SINGLE=1 vite build` emits one self-contained HTML file (the Artifact preview).
const single = process.env.SINGLE === '1';
const base = single ? './' : process.env.BASE_PATH || '/margin-monsters/';

export default defineConfig({
  base,
  define: { __BUILD__: JSON.stringify(new Date().toISOString().slice(0, 16).replace('T', ' ')) },
  plugins: single
    ? [react(), viteSingleFile()]
    : [
        react(),
        VitePWA({
          registerType: 'autoUpdate',
          // registered by hand in src/main.tsx so phones check for updates whenever the app comes back
          injectRegister: false,
          includeAssets: ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'],
          manifest: {
            name: 'Margin Monsters',
            short_name: 'Margin Monsters',
            description: 'Rip packs, catch doodles, fill your binder.',
            theme_color: '#fdf8e8',
            background_color: '#fdf8e8',
            display: 'standalone',
            orientation: 'portrait',
            start_url: base,
            scope: base,
            icons: [
              { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
              { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
            ],
          },
          workbox: {
            globPatterns: ['**/*.{js,css,html,svg,png,woff,woff2}'],
            navigateFallback: 'index.html',
          },
        }),
      ],
  build: { outDir: single ? 'dist-single' : 'dist' },
});
