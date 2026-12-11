import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INDEXNOW_ENDPOINT, indexNowPayload, sitemapUrls } from '../src/lib/indexnow';

const dist = join(import.meta.dirname, '..', 'dist');
if (!existsSync(dist)) {
  console.error('No dist/ folder. Run pnpm build first.');
  process.exit(1);
}

const urls = readdirSync(dist)
  .filter((entry) => /^sitemap-\d+\.xml$/.test(entry))
  .flatMap((entry) => sitemapUrls(readFileSync(join(dist, entry), 'utf8')));

if (urls.length === 0) {
  console.error('No URLs found in the sitemap.');
  process.exit(1);
}

const payload = indexNowPayload(urls);
if (process.argv.includes('--dry-run')) {
  console.log(`Would submit ${urls.length} URLs to ${INDEXNOW_ENDPOINT}`);
  process.exit(0);
}

// Run this after the deploy is live: IndexNow fetches the key file from the site before accepting URLs.
const response = await fetch(INDEXNOW_ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow responded ${response.status} for ${urls.length} URLs.`);
if (!response.ok) process.exit(1);
