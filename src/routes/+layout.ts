// Every page is shipped as static HTML: fast and fully visible to search engines.
// Turn `prerender` off on an individual route once it needs to become dynamic.
export const prerender = true;

// Every page is written as `<path>/index.html`, which any static host serves at
// `<path>/` without extra configuration. Flat `<path>.html` files are only served
// at `<path>` by hosts that are configured for it.
export const trailingSlash = 'always';
