import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';

export default defineConfig({
  integrations: [tailwind(), mdx(), vue()],
});
