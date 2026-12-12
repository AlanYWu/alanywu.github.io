// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://alanywu.github.io',
  // Each project used to have its own page. They now live on one page per group, so the old
  // addresses (already on resumes) forward to the matching section.
  redirects: {
    '/projects/cuxr-eeg': '/projects/brainwaves/#cuxr-eeg',
    '/projects/cognify-bci': '/projects/brainwaves/#cognify-bci',
    '/projects/smart-wheelchair': '/projects/brainwaves/#smart-wheelchair',
    '/projects/epilepsy-prediction': '/projects/brainwaves/#epilepsy-prediction',
    '/projects/vision-braille': '/projects/language-ai/#vision-braille',
    '/projects/plant-volatiles': '/projects/plant-signals/#plant-volatiles',
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [mdx()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
