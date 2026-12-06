import { describe, expect, it } from 'vitest';
import { LOCALES } from './locales';
import {
  alternateLinks,
  categoryPath,
  categoryPaths,
  categorySearchPath,
  localizedPath,
  routePaths,
  type RouteId,
} from './routes';

const ROUTE_IDS: RouteId[] = ['home', 'about', 'training', 'subscribe', 'search', 'imprint', 'privacy'];

describe('localized routes', () => {
  it('should give every page a path in every locale', () => {
    for (const route of ROUTE_IDS) {
      for (const locale of LOCALES) {
        expect(localizedPath(route, locale), `${route} (${locale})`).toMatch(/^\//);
      }
    }
  });

  it('should keep English pages at the root and German pages under /de', () => {
    for (const route of ROUTE_IDS) {
      expect(localizedPath(route, 'en')).not.toMatch(/^\/de(\/|$)/);
      expect(localizedPath(route, 'de')).toMatch(/^\/de(\/|$)/);
    }
  });

  it('should not use the same path for two pages', () => {
    const paths = ROUTE_IDS.flatMap((route) => Object.values(routePaths(route)));

    expect(new Set(paths).size).toBe(paths.length);
  });

  it('should treat the "all" category as the home page', () => {
    expect(categoryPaths('all')).toEqual(routePaths('home'));
    expect(categoryPath('tech', 'en')).toBe('/tech');
    expect(categoryPath('tech', 'de')).toBe('/de/tech');
  });

  it('should build the category search in the language of the page', () => {
    expect(categorySearchPath('tech', 'en')).toBe('/search?q=tech&categoryOnly');
    expect(categorySearchPath('tech', 'de')).toBe('/de/suche?q=tech&categoryOnly');
  });

  it('should list both languages and English as x-default in hreflang links', () => {
    expect(alternateLinks(routePaths('about'))).toEqual([
      { hreflang: 'en', href: '/about' },
      { hreflang: 'de', href: '/de/ueber-mich' },
      { hreflang: 'x-default', href: '/about' },
    ]);
  });
});
