import { SITE } from './site';

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

// The key is public by design: IndexNow verifies ownership by fetching it from the site root.
export const INDEXNOW_KEY = '3353c31cb7de506c79f93cedf5b03175';

export function sitemapUrls(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

export function indexNowPayload(urls: string[]) {
  return {
    host: new URL(SITE.url).host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE.url}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  };
}
