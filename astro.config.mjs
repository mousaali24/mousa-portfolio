import { defineConfig } from 'astro/config';

// Change `site` to your real address once you have it (for example https://mousaalhazmi.com).
export default defineConfig({
  site: 'https://mousa-portfolio-one.vercel.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
