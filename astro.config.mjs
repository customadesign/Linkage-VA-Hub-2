// @ts-check
import { defineConfig } from 'astro/config';

// Static-first build, deployable on Vercel as pure static output.
export default defineConfig({
  output: 'static',
  site: 'https://linkage-va-hub.example.com',
  // Legacy single-profile URLs now resolve to the default VA (Maria Santos)
  // so existing links keep working after the move to /va-profile/[slug]/.
  redirects: {
    '/va-profile': '/va-profile/maria-santos/',
    '/va-profile/work-history': '/va-profile/maria-santos/work-history/',
    '/va-profile/reviews': '/va-profile/maria-santos/reviews/',
    '/va-profile/certificate': '/va-profile/maria-santos/certificate/',
  },
});
