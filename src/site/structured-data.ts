/**
 * The site-wide structured data: the website, and the practice as a local
 * business. Search engines and AI search read the name, address and phone
 * number from here, so it is built from the same `practice.ts` as the visible
 * footer and welcome page — the two can never disagree.
 *
 * `Physiotherapy` is schema.org's own type for a physiotherapy practice, a
 * kind of `LocalBusiness`. Fields the practice has not given (opening hours)
 * are left out rather than guessed.
 *
 * The logo is the mark on its own, the same file as the favicon: it has to be
 * an image at a fixed URL, and the lettering in `logo-esther.svg` depends on
 * the fonts of whatever device draws it.
 */

import { phoneInternational, practice } from '#site/practice.ts';
import { site } from '#site/site.ts';

const practiceId = `${site.url}/#praktijk`;

export const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': `${site.url}/#website`,
			name: site.name,
			url: `${site.url}/`,
			inLanguage: site.lang,
			publisher: { '@id': practiceId }
		},
		{
			'@type': 'Physiotherapy',
			'@id': practiceId,
			name: practice.name,
			alternateName: practice.googleName,
			description: site.description,
			url: `${site.url}/`,
			logo: `${site.url}/favicon.png`,
			telephone: phoneInternational,
			email: practice.email,
			address: {
				'@type': 'PostalAddress',
				streetAddress: practice.address.street,
				postalCode: practice.address.postalCode,
				addressLocality: practice.address.city,
				addressCountry: practice.address.country
			},
			geo: { '@type': 'GeoCoordinates', ...practice.geo },
			sameAs: [practice.googleProfile],
			employee: {
				'@type': 'Person',
				name: practice.therapist.name,
				jobTitle: practice.therapist.jobTitle,
				sameAs: [practice.therapist.website]
			}
		}
	]
};
