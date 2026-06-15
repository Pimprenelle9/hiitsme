import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// TODO: Replace USERNAME and REPO_NAME before deploying.
// If you use a custom domain (e.g. prenom.fr), remove the `base` line entirely.
export default defineConfig({
  site: 'https://pimprenelle9.github.io',
  base: '/hiitsme',
  integrations: [tailwind()],
  output: 'static',
});
