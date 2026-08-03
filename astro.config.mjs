// @ts-check
import { defineConfig } from 'astro/config';

// Static-first build, deployable on Vercel as pure static output.
export default defineConfig({
  output: 'static',
  // The live production alias. Was a placeholder example.com domain, which
  // leaked into generated absolute URLs.
  site: 'https://linkage-va-hub.vercel.app',
  // Legacy single-profile URLs now resolve to the default anonymized VA profile
  // so existing links keep working after the move to /va-profile/[slug]/.
  redirects: {
    '/va-profile': '/va-profile/va-5179/',
    '/va-profile/work-history': '/va-profile/va-5179/work-history/',
    '/va-profile/reviews': '/va-profile/va-5179/reviews/',
    '/va-profile/certificate': '/va-profile/va-5179/certificate/',
  },
});
