import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://voidwalker.dj',
  base: '/',
  output: 'static',
  build: {
    format: 'file'
  }
});