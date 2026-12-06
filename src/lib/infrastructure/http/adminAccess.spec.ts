import { describe, expect, it } from 'vitest';
import { hasAdminCredentials, isAdminPath } from './adminAccess';

const basic = (credentials: string) => `Basic ${btoa(credentials)}`;

describe('isAdminPath', () => {
  it.each(['/admin', '/admin/', '/_actions/admin.sendNewsletter', '/_actions/admin.getNewsletterProgress/'])(
    'should protect %s',
    (path) => {
      expect(isAdminPath(path)).toBe(true);
    },
  );

  it.each(['/%61dmin', '/_actions/%61dmin.sendNewsletter', '/%2561dmin', '/ADMIN', '/%41dmin'])(
    'should protect the encoded or differently cased path %s',
    (path) => {
      expect(isAdminPath(path)).toBe(true);
    },
  );

  it('should protect a path that cannot be decoded', () => {
    expect(isAdminPath('/%E0%A4%A')).toBe(true);
  });

  it.each(['/', '/about', '/de/ki-training', '/search', '/_actions/submitTrainingInquiry', '/blog/some-post'])(
    'should leave %s public',
    (path) => {
      expect(isAdminPath(path)).toBe(false);
    },
  );
});

describe('hasAdminCredentials', () => {
  it('should accept the admin user with the right password', () => {
    expect(hasAdminCredentials(basic('admin:secret'), 'secret')).toBe(true);
  });

  it('should accept a password that contains a colon', () => {
    expect(hasAdminCredentials(basic('admin:se:cret'), 'se:cret')).toBe(true);
  });

  it.each([
    ['no header', null],
    ['a wrong password', basic('admin:wrong')],
    ['a wrong user', basic('root:secret')],
    ['a header that is not Base64', 'Basic !!!'],
    ['another scheme', 'Bearer secret'],
    ['a header without a value', 'Basic'],
  ])('should reject %s', (_label, header) => {
    expect(hasAdminCredentials(header, 'secret')).toBe(false);
  });

  it('should reject everything when no password is configured', () => {
    expect(hasAdminCredentials(basic('admin:'), '')).toBe(false);
  });
});
