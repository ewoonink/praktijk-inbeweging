// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
	/** Short hash of the commit the build was made from; injected by `vite.config.ts`. */
	const __COMMIT_ID__: string;
	/** Where Netlify deploys this build, or `null`; injected by `vite.config.ts`. */
	const __DEPLOY__: import('#lib/deploy.ts').Deploy;
}

export {};
