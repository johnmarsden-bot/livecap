// The livecap documentation site (Starlight). Pages are Markdown files in
// src/content/docs; the sidebar below sets their order.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  // The GitHub Pages address for johnmarsden-dev/livecap. Change both if the
  // site moves to its own domain (base then becomes '/').
  site: 'https://johnmarsden-dev.github.io',
  base: '/livecap',
  integrations: [
    starlight({
      title: 'livecap',
      favicon: '/favicon.png',
      description: 'Live captions and translation, on your own computer.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/johnmarsden-dev/livecap' }],
      sidebar: [
        { label: 'livecap', slug: 'index' },
        {
          label: 'User guide',
          items: [
            'user/install-windows',
            'user/install-macos',
            'user/first-run',
            'user/captions',
            'user/languages-and-models',
            'user/speak-for-me',
            'user/virtual-microphones',
            'user/command-line',
            'user/troubleshooting',
          ],
        },
        {
          label: 'Developer guide',
          items: [
            { label: 'Overview', slug: 'developer' },
            'developer/building',
            'developer/contributing',
            'developer/models-and-voices',
            'developer/releasing',
          ],
        },
      ],
    }),
  ],
});
