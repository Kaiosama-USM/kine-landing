// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// Deja las dependencias dentro de dist/server: la imagen de producción no lleva node_modules.
// Solo en el build, porque `noExternal` rompe `astro dev`.
/** @type {import('vite').Plugin} */
const empaquetarServidor = {
  name: 'empaquetar-servidor',
  apply: 'build',
  config: () => ({ ssr: { noExternal: true } }),
};

export default defineConfig({
  // Todo se genera estático. El servidor Node existe solo por /api/contacto.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  server: { host: true, port: 4323 },
  vite: {
    plugins: [tailwindcss(), empaquetarServidor],
  },
});
