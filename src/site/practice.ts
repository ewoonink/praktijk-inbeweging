/**
 * The practice: name, address, phone, e-mail, its environment in MijnDiad and the
 * registrations. The header, the footer, the contact page, the call to action
 * and the structured data all read it from here, so the name, address and
 * phone number (NAP) are written down once and are the same everywhere —
 * which local search depends on.
 *
 * Keep these exactly as they are in the Google Business Profile.
 *
 * `vite.config.ts` imports this file, so it stays plain TypeScript without
 * `#` imports.
 */

export const practice = {
	name: 'Praktijk in Beweging',
	tagline: 'Haptotherapie, fysiotherapie en manuele therapie',
	therapist: {
		name: 'Esther Woonink',
		jobTitle: 'Fysiotherapeut en manueel therapeut',
		/** Her other site, for haptotherapy. It tells search engines and AI
		 * search that both sites are about the same person. */
		website: 'https://www.estherwoonink.nl/'
	},
	address: {
		/** The building the practice is in, shown as the first line of the
		 * address so a client can find the door. It stays out of the structured
		 * data and the map query: `PostalAddress` has no field for it, and the
		 * street address alone is what Google matches against the Business
		 * Profile and the map. */
		building: 'Verzamelgebouw Y10',
		street: 'IJburglaan 634-R',
		postalCode: '1087 CE',
		city: 'Amsterdam',
		country: 'NL'
	},
	/** Where the door is, for the structured data. From the BAG, the official
	 * Dutch address register, for 634R; the Business Profile has the same
	 * point. Look it up again when the address changes. */
	geo: { latitude: 52.357264, longitude: 4.990794 },
	/** The practice's Google Business Profile, by its permanent number (`cid`)
	 * rather than by the short link that Google's share button makes. */
	googleProfile: 'https://www.google.com/maps?cid=2313370472843222222',
	/** As visitors read it. */
	phone: '06-26716944',
	email: 'info@estherwoonink.nl',
	/** The practice's environment in MijnDiad, for the appointment widget on
	 * the appointment page: the subdomain of its client portal,
	 * `estherwoonink.clientomgeving.nl`. */
	mijnDiadEnvironment: 'estherwoonink',
	registrations: {
		big: '29046216704',
		kngf: '31692'
	}
} as const;

/** The phone number in international form, for `tel:` links and structured data. */
export const phoneInternational = `+31${practice.phone.replace(/\D/g, '').slice(1)}`;

/** The address on one line, e.g. for a map. */
export const addressLine = `${practice.address.street}, ${practice.address.postalCode} ${practice.address.city}`;
