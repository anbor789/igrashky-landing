import { defineConfig } from 'astro/config';
import { cpSync } from 'node:fs';

const adminPhotos = {
  name: 'admin-photos',
  hooks: {
    'astro:build:done': ({ dir }) => cpSync('src/assets/toys', new URL('toys/', dir), { recursive: true }),
  },
};

export default defineConfig({ integrations: [adminPhotos] });
