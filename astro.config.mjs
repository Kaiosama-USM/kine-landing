// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Todo se genera estático. El servidor Node existe solo por /api/contacto.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  server: { host: true, port: 4323 },
  vite: { plugins: [tailwindcss()] },
});
