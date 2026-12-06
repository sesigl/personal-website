/**
 * The languages of the site. Pages and UI exist in every locale.
 * Articles, study material and the newsletter are written in English only.
 */
export const LOCALES = ["en", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Open Graph locale codes. */
export const OG_LOCALES: Record<Locale, string> = { en: "en_US", de: "de_DE" };

/** Turns `Astro.currentLocale` (or any string) into a supported locale. */
export function toLocale(value: string | undefined): Locale {
	return LOCALES.find((locale) => locale === value) ?? DEFAULT_LOCALE;
}

export function otherLocale(locale: Locale): Locale {
	return locale === "en" ? "de" : "en";
}
