import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const base = process.env.ASTRO_BASE || '/';
const site = process.env.ASTRO_SITE || 'https://resagames.com';

export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
