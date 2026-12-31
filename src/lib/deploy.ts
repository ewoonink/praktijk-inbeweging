/**
 * Whether a build may be indexed by search engines, decided by where it is
 * going to be served. Only the build for the site's own domain may be; every
 * other copy of the site — a test address, a deploy preview, a branch
 * deploy — has to stay out of search results, or it competes
 * with the real site for the same content.
 *
 * Netlify tells a build where it goes through two environment variables:
 * `CONTEXT` (`production`, `deploy-preview`, `branch-deploy`) and `URL`, the
 * site's primary address — its own `*.netlify.app` name until a custom
 * domain is made primary. `vite.config.ts` passes both in as `__DEPLOY__`.
 */

/** Where Netlify deploys this build; `null` for a build outside Netlify. */
export type Deploy = { context: string; url: string | null } | null;

/**
 * `true` for a local build, which no search engine ever sees, and for a
 * production build on the site's own domain. `false` for everything else.
 *
 * A production build on some other custom domain throws instead: that is a
 * mismatch between `siteUrl` and the primary domain in Netlify (with and
 * without `www.`, say). Silently answering `false` there would take the live
 * site out of Google; answering `true` would leave every canonical URL
 * pointing at the wrong host. Failing the build keeps the live site on its
 * previous version until the two agree.
 */
export function isIndexable(siteUrl: string, deploy: Deploy): boolean {
	if (!deploy) return true;
	if (deploy.context !== 'production') return false;

	const host = deploy.url ? new URL(deploy.url).hostname : null;

	if (host === new URL(siteUrl).hostname) return true;
	if (host?.endsWith('.netlify.app')) return false;

	throw new Error(
		`Netlify deploys to ${deploy.url}, but the site's URL is ${siteUrl}. ` +
			'Make that domain primary in Netlify, or correct the url in the site config.'
	);
}
