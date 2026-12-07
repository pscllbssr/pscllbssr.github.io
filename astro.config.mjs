import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import rehypeFigureCaption from './src/plugins/rehype-figure-caption.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://pscl.lbssr.ch',
  integrations: [icon()],
  markdown: {
    rehypePlugins: [rehypeFigureCaption],
  },
  // Uncomment and set if deploying to a repository other than username.github.io:
  // base: '/2026-portfolio',
});
