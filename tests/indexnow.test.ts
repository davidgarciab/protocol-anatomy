import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { INDEXNOW_KEY, indexNowPayload, sitemapUrls } from '../src/lib/indexnow';

describe('indexnow', () => {
  it('serves the key file with the key as its only content', () => {
    const file = readFileSync(join(import.meta.dirname, '..', 'public', `${INDEXNOW_KEY}.txt`), 'utf8');
    expect(file).toBe(INDEXNOW_KEY);
  });

  it('builds a payload that points at the key file', () => {
    const payload = indexNowPayload(['https://protocols.davidgarciab.com/']);
    expect(payload.host).toBe('protocols.davidgarciab.com');
    expect(payload.keyLocation).toBe(`https://protocols.davidgarciab.com/${INDEXNOW_KEY}.txt`);
  });

  it('reads locations from a sitemap', () => {
    expect(sitemapUrls('<urlset><url><loc>https://a/</loc></url><url><loc>https://b/</loc></url></urlset>')).toEqual([
      'https://a/',
      'https://b/',
    ]);
  });
});
