import { BASE_URL } from "../../../consts";
import type { Locale } from "../../../i18n/locales";
import { localizedPath } from "../../../i18n/routes";
import { buildPerson, PERSON_ID } from "../person/personStructuredData";

/** schema.org description of the home page: the website, its language and who publishes it. */
export function buildHomeStructuredData(locale: Locale, description: string): Record<string, unknown> {
  const homeUrl = `${BASE_URL}${localizedPath("home", locale).replace(/\/$/, "")}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${homeUrl}#website`,
        url: homeUrl,
        name: "Sebastian Sigl",
        description,
        inLanguage: locale,
        publisher: { "@id": PERSON_ID },
      },
      buildPerson(),
    ],
  };
}
