import { defineConfig } from 'vite';
import shopify from 'vite-plugin-shopify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    shopify({
      entrypointsDir: 'frontend/entrypoints',
    }),
  ],
});
