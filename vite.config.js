import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { VitePWA } from 'vite-plugin-pwa';

const page = (name) => resolve(import.meta.dirname, name);

// base './' lets the built game work from any folder or from GitHub Pages
export default defineConfig({
  base: './',
  server: { host: true, port: 5173 },
  build: {
    chunkSizeWarningLimit: 1500,
    // index.html is the games menu; each game is its own page (candy.html, princess.html, ...)
    rollupOptions: { input: { hub: page('index.html'), candy: page('candy.html'), princess: page('princess.html'), uni: page('uni.html'), mermaid: page('mermaid.html'), derby: page('derby.html'), claw: page('claw.html'), plinko: page('plinko.html'), match: page('match.html'), shelf: page('shelf.html'), progress: page('progress.html'), stickers: page('stickers.html'), about: page('about.html'), books: page('books.html') } },
  },
  plugins: [
    // Offline: a Workbox service worker installs the pages, the code and the fonts at once and keeps each game's files the first
    // time they are used (src/engine/offline.js keeps them ahead of time). It updates itself quietly when a new version is published.
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'script-defer',
      includeAssets: ['icon-ae-192.png', 'icon-ae-512.png', 'apple-touch-icon-ae.png'],
      manifest: {
        name: 'A&E Games', short_name: 'A&E Games', description: 'Little games made at home.',
        start_url: './', scope: './', display: 'fullscreen', orientation: 'any',   // Match and the Shelf work both ways up; the older games show their own "turn it" picture
        background_color: '#7fd8ff', theme_color: '#7fd8ff',
        icons: [
          { src: 'icon-ae-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-ae-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-ae-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Installed at once: the pages, the code, the fonts, the menu's pictures and the small vehicles game (about 4 MB).
        // Everything a game needs beyond that (voices, models, textures, sticker art) is kept the first time it is used, and
        // tools/offline-list.mjs writes the list a grown-up's "Keep every game for offline" switch downloads.
        globPatterns: ['*.{html,js,png}', 'assets/*.{js,css,woff2}', 'emoji/**/*.{png,webp,svg}', 'vehicles/**/*.{html,js,css,png,mp3}'],
        runtimeCaching: [
          { urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/(voice|assets|art|stickers)\//.test(url.pathname), handler: 'CacheFirst',
            options: { cacheName: 'game-files', matchOptions: { ignoreVary: true }, expiration: { maxEntries: 4000, purgeOnQuotaError: true }, cacheableResponse: { statuses: [200] }, rangeRequests: true } },
          // the list itself (written after the build, so it cannot be installed): the newest when online, the kept one offline
          { urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.endsWith('/offline.json'), handler: 'NetworkFirst',
            options: { cacheName: 'offline-list', networkTimeoutSeconds: 3, cacheableResponse: { statuses: [200] } } },
        ],
        globIgnores: ['**/*.bvh'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: 'index.html',
        ignoreURLParametersMatching: [/.*/],         // match.html?level=34 and shelf.html?book=… are the same cached page: the games read their own parameters
        navigateFallbackDenylist: [/\/vehicles\//],   // the vehicles game is its own page, not part of the games menu's app
        cleanupOutdatedCaches: true,
        skipWaiting: true, clientsClaim: true,     // a new version takes over on the next launch, not the one after (script-defer registration skips autoUpdate's wiring)
        importScripts: ['sw-cleanup.js'],          // removes the caches of the old hand-written service worker
      },
    }),
  ],
});
