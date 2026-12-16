import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Site URL: https://mh-nguyen.cv/

export default defineConfig({
  output: 'static',
  integrations: [
    tailwind(),
    sitemap({
      // Hand-built pages under public/ are invisible to the sitemap integration.
      customPages: [
        'https://mh-nguyen.cv/hairloss/',
        'https://mh-nguyen.cv/hairloss/vi/',
        'https://mh-nguyen.cv/medication-origin/',
        'https://mh-nguyen.cv/radiation/',
      ],
      // /about/ is a noindex redirect to the homepage.
      filter: (page) => page !== 'https://mh-nguyen.cv/about/',
    })
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark'
    }
  },
  site: 'https://mh-nguyen.cv',
  // The old blog and portfolio were retired in Nov 2026. The posts returned in Dec 2026 as the
  // articles under /writing/; each old address forwards to the article that replaced it.
  redirects: {
    '/portfolio': '/',
    // The Research page was retired on 2026-12-06; its address forwards to the homepage.
    '/research': '/',
    '/portfolio/liteodyssey': '/writing/ai-agent-rare-disease-diagnosis-liteodyssey/',
    '/portfolio/pihf-mcp': '/',
    '/posts/5-aris-depression-explained': '/writing/does-finasteride-cause-depression/',
    '/posts/finasteride-depression-warning': '/writing/finasteride-warnings-explained/',
    '/posts/hira-diabetes-study-explained': '/writing/does-finasteride-cause-diabetes/',
    '/posts/nz-glycemic-control-explained': '/writing/does-finasteride-affect-blood-sugar/',
  },
});
