import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/kit/vite';

/**
 * URL path the site is served from. GitHub Pages serves a project repository from
 * /<repository name> (a <user>.github.io repository from the root), so inside GitHub Actions the
 * path is derived from GITHUB_REPOSITORY. Set BASE_PATH to override, e.g. for a custom domain.
 */
const basePath = () => {
	if (process.env.BASE_PATH !== undefined) return process.env.BASE_PATH;
	const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
	if (!repository || repository.endsWith('.github.io')) return '';
	return `/${repository}`;
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Fully static site: every page is prerendered into build/.
		adapter: adapter({ pages: 'build', assets: 'build', fallback: null }),
		paths: { base: basePath() }
	}
};

export default config;
