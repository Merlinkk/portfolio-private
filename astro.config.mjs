import { defineConfig } from 'astro/config';
import remarkWikilinks from './src/lib/remark-wikilinks.mjs';

export default defineConfig({
  site: 'https://anshuklk.tech',
  // The resume page was removed: old links go straight to the PDF.
  redirects: { '/resume': '/resume.pdf' },
  // Prefetch pages on hover so client-side navigation feels instant.
  prefetch: { prefetchAll: true },
  markdown: {
    remarkPlugins: [remarkWikilinks],
    shikiConfig: {
      theme: 'vesper',
    },
  },
});
