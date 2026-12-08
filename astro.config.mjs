// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Una landing no necesita servidor propio: se genera estática y la sirve nginx.
  output: 'static',
  server: { host: true, port: 4323 },
  vite: { plugins: [tailwindcss()] },
});
