import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const demoRoot = path.dirname(fileURLToPath(import.meta.url))
const commsRoot = path.resolve(demoRoot, '..')

export default defineConfig({
  root: demoRoot,
  plugins: [tailwindcss()],
  define: {
    global: 'globalThis',
  },
  optimizeDeps: {
    include: ['buffer'],
  },
  resolve: {
    alias: {
      '@local-hosting/composer': path.resolve(commsRoot, '../composer/dist/index.js'),
      '@local-hosting/airframe': path.resolve(commsRoot, '../airframe/dist/core.js'),
    },
  },
  server: {
    fs: {
      allow: [commsRoot, path.resolve(commsRoot, '..')],
    },
  },
})