/**
 * The rates of the practice, in euros, written down once. A page names a rate
 * as `[[tarief-<name>]]`, for example `[[tarief-behandeling]]`, and the build
 * fills in the amount (`€ 60`) wherever it appears: the table on the rates
 * page, the contact page, a meta description. Changing a rate here changes it
 * on every page, so no page can keep an old price.
 *
 * The names are what a page writes, so they are Dutch, like the content. A
 * placeholder with a name that is not here fails the build.
 *
 * `vite.config.ts` imports this file, so it stays plain TypeScript without
 * `#` imports.
 */

/** Intake en screening, 30 minuten. */
const intake = 54;
/** Behandeling fysiotherapie en manuele therapie, 30 minuten. */
const behandeling = 54;

export const rates = {
	intake,
	behandeling,
	/**
	 * Eerste afspraak, 60 minuten: een intake en een behandeling, geboekt als
	 * twee afspraken zodat je ze ook zo kan declareren. Computed rather than
	 * written down, so it can never disagree with the two rates it is made of.
	 */
	'eerste-afspraak': intake + behandeling,
	/** Ontspanningsmassage op haptonomische basis, 60 minuten. */
	ontspanningsmassage: 95,
	/** Fascia- of deep tissue massage, 60 minuten. */
	fasciamassage: 95
} satisfies Record<string, number>;

/** An amount as a Dutch page writes it: `€ 60`, or `€ 62,50` with cents. */
function euros(amount: number): string {
	const digits = Number.isInteger(amount) ? 0 : 2;
	const number = amount.toLocaleString('nl-NL', {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
	// A non-breaking space, so the sign never ends up at the end of a line
	// with the amount on the next.
	return `€ ${number}`;
}

/** The placeholders for `#lib/content/preprocess-placeholders.js`. */
export const ratePlaceholders: Record<string, string> = Object.fromEntries(
	Object.entries(rates).map(([name, amount]) => [`tarief-${name}`, euros(amount)])
);
