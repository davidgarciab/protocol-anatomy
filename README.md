# Protocol Anatomy

Protocol Anatomy is a static, independent educational resource for understanding how major DeFi protocols work: how they account for assets, price trades, liquidate collateral, and change across versions. It is built from open sources only: public documentation, deployed contract code, and governance records.

Tagline: How DeFi protocols work, where the money sits, how they change.

It covers eighteen protocols: Aave, Uniswap, MakerDAO / Sky, Curve Finance and Lido from the first edition, Morpho, EigenLayer, Ethena, Spark and Pendle added on 29 October 2026, and Compound, Balancer, Chainlink, Hyperliquid, Rocket Pool, Euler, Aerodrome and Safe added on 23 November 2026. The canonical site is `https://protocols.davidgarciab.com`.

## Contributing

Built by [David Garcia](https://github.com/davidgarciab). Corrections, new topics, and tooling improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the editorial rules and workflow, or open a [correction](https://github.com/davidgarciab/protocol-anatomy/issues/new?template=correction.yml) or [topic proposal](https://github.com/davidgarciab/protocol-anatomy/issues/new?template=topic.yml).

## Stack

- [Astro](https://astro.build/) 7 renders the site to static HTML.
- TypeScript and Zod schemas in `src/content.config.ts` validate article metadata at build time.
- Markdown in `src/content/` is the article source. MDX is enabled for a future article that needs a component, but the current articles are Markdown.
- Diagrams are HTML fragments in `src/diagrams/registry.ts`, inserted by a rehype plugin wherever an article contains `<diagram-placeholder name="..."></diagram-placeholder>`.
- Search is a client-side filter over `/search-index.json`, which the build writes from the published pages and the search page fetches on load. There is no search service. Without JavaScript, the search page lists every page.
- Styling is plain CSS in `src/styles/global.css`, plus `src/styles/home.css` for the home page. Type is Schibsted Grotesk, Inter and IBM Plex Mono, self-hosted from `@fontsource`. There is no remote font request. Home page grouping and card copy live in `src/data/home.ts`. Analytics are PostHog behind a consent banner; see [Analytics and consent](#analytics-and-consent).

pnpm is the package manager. The lockfile is `pnpm-lock.yaml`.

## Prerequisites

- Node.js 24.21.0 (see `.nvmrc`). Astro accepts Node.js 22.12 and newer; this project pins the current Active LTS line, 24.x.
- pnpm 12.13.0 (`packageManager` in `package.json`; `corepack enable` selects it)

## Install and run

```bash
pnpm install
pnpm dev
```

The dev server prints a local URL. It is not the canonical site.

```bash
pnpm build
pnpm preview
```

`pnpm build` writes the static site to `dist/`.

## Checks

| Command | What it does | Network |
| --- | --- | --- |
| `pnpm check` | Typecheck the Astro project | No |
| `pnpm test` | Unit tests for validation, search, and canonical URLs | No |
| `pnpm validate` | Metadata, internal links, diagrams, version vocabulary, placeholders | No |
| `pnpm build` | Production build | No |
| `pnpm verify:dist` | Required routes, canonical host, source lists, 404 `noindex` | No |
| `pnpm audit:a11y` | axe-core on key built pages | No |
| `pnpm check:assets` | Fail if a built JS, CSS, or HTML file exceeds the review limit | No |
| `pnpm check:links` | Fetch cited https URLs and write `link-report.json` | Yes |
| `pnpm editorial:review` | Compare cited files and releases with `editorial/baseline.json` | Yes |
| `pnpm distribute -- concepts/<id>` | Print reviewable social drafts for one article | No |

`pnpm check:links` is intentionally outside the default test run. A 403 or a timeout is reported as restricted or temporary. Only HTTP 404 and 410 fail the command. A successful response does not prove a sentence is supported.

`pnpm editorial:review` reads `editorial/sources.json`, a bounded list of GitHub files and releases. It writes `editorial/review.md` and does not edit articles. `--write-baseline` records the SHAs and tags just observed. `--refresh` ignores the six-hour cache in `editorial/.cache.json`. A source that does not answer is listed as unavailable and the previous baseline entry is kept. The same finding is not treated as a new review merely because the command runs again. GitHub Actions runs this weekly, in `.github/workflows/editorial-review.yml`, and opens or updates one `editorial-review` issue when the diff changes. That workflow is separate from `.github/workflows/check.yml`, so a GitHub outage does not fail the production build. No token is stored in the repository. Actions uses its built-in `GITHUB_TOKEN`.

`pnpm distribute -- concepts/concentrated-liquidity` prints the drafts in `distribution/concentrated-liquidity.md` after checking that every https URL in them is the article’s canonical URL or one of its sources. It does not call a network API and it does not publish. A missing draft file prints the article’s headings and sources so the next drafts can be written against them.

GitHub Actions runs the offline commands on push and pull request. See `.github/workflows/check.yml`.

## Repository map

- `src/pages/` — routes. Collection pages use `getStaticPaths`.
- `src/layouts/` — base document and article chrome.
- `src/components/` — header, footer, contents, sources, related links.
- `src/content/protocols/` — one overview per protocol.
- `src/content/guides/` — version and architecture comparisons.
- `src/content/concepts/` — cross-protocol mechanisms.
- `src/content/site/methodology.md` — how claims are sourced.
- `src/data/glossary.ts` — glossary entries.
- `src/diagrams/registry.ts` — diagram HTML.
- `src/lib/` — pure helpers and editorial rules.
- `scripts/` — validation, link checks, build verification.
- `public/` — favicon and `robots.txt`.

## Add a protocol

1. Write `src/content/protocols/<id>.md` with the protocol schema: category, mechanism, version context, version list, concepts, guides, glossary ids, and https sources.
2. Write at least one guide in `src/content/guides/` whose `protocol` field is that id.
3. Add the id to `REQUIRED_PROTOCOLS` in `src/lib/content-rules.ts` if it should be mandatory for this edition.
4. Link the new concept and glossary ids from the article, and add any missing glossary entries.
5. Place it in a group in `src/data/home.ts`, or the tests fail.
6. Run `pnpm validate`, `pnpm test` and `pnpm build`.

Use a version status from the controlled list: `released`, `active`, `historical`, `deprecated`, `proposed`, `in-development`. Do not add a version because the sequence would look complete.

## Add an article

Put the file in the matching content directory. The filename is the URL slug. Frontmatter is validated both by Zod during the Astro build and by `pnpm validate`.

Required editorial checks before treating an article as done:

- The mechanism is explained: state, actors, formula or invariant, and the failure case.
- Version claims cite a primary source and use the status vocabulary.
- Historical behavior is distinguished from current behavior.
- Code blocks say whether they are an excerpt or an educational sketch, and excerpts name the file and tag or commit.
- Educational Solidity is not described as compiled, audited, or safe for assets.
- `lastVerified` is the date those sources were actually read, in `YYYY-MM-DD`.
- A substantive change to a published article adds an entry to its `changes` list (`date`, one-line `summary`). That date becomes the page’s “Updated” date and `dateModified`, and the entry appears on `/changes/` and in `/rss.xml`. Moving `lastVerified` alone is not a change.
- Internal links point at published pages or glossary ids.
- The article is useful without the protocol’s marketing homepage.

`pnpm validate` rejects `TODO`, `TBD`, `PLACEHOLDER`, “lorem ipsum”, and “coming soon” outside code fences. It also rejects descriptions over 180 characters, short bodies, unknown ids, and canonical-looking localhost links.

## Citations

Each article’s `sources` array is rendered at the bottom of the page and aggregated at `/sources`. A source has `title`, `url` (https only), `kind` (`docs`, `whitepaper`, `code`, `governance`, `security`, `specification`, `research`), and `publisher`.

Put the source next to the claim in the prose as a normal Markdown link, and keep the same URL in `sources`. Do not cite a homepage when a section, file, or proposal exists.

## Diagrams and code

Add a diagram by exporting a new HTML figure from `src/diagrams/registry.ts` and inserting:

```html
<diagram-placeholder name="diagram-id"></diagram-placeholder>
```

The figure needs a caption and a text description. Label simplified flows as simplified. The build fails on an unknown diagram name. Rendered Markdown is cached by file digest, so a diagram-plugin change does not rebuild articles until you delete `node_modules/.astro` and run the build again.

A calculator is a registry entry built with `calculator()`: a form whose inputs carry the worked example’s values and whose `<output>` elements are pre-filled with that example’s results, so the figure reads correctly without JavaScript. `src/components/Calculators.astro` makes it live using the pure functions in `src/lib/calculators.ts`, which `tests/calculators.test.ts` pins to the numbers printed in the articles. Change an example and its test together.

Code samples use fenced blocks. The article layout adds a Copy button when JavaScript is available. The code remains readable without it.

## Social preview images

`src/pages/og/[...path].png.ts` renders a 1200×630 PNG for each protocol, guide, concept, and methodology page at build time, plus `og/default.png` for every other page. `src/lib/og.ts` lays the card out with Satori, which turns text into paths using the Schibsted Grotesk and Inter files from `@fontsource`, and sharp rasterizes it. The build therefore does not depend on fonts installed on the Cloudflare image. The card uses the article’s kicker, title, and `description`, so keep descriptions readable on their own. `pnpm verify:dist` fails if a page’s `og:image` file was not built.

## Deploy to Cloudflare Pages

Production is the Cloudflare Pages project `protocol-anatomy` on the existing `davidgarciab@gmail.com` account. Pushes to `main` build and deploy. Other branches and pull requests get preview deployments. The site is static: no Worker, database, or API token is required at runtime.

Pages build settings:

- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Output directory: `dist`
- Production branch: `main`
- `NODE_VERSION`: `24.21.0` (also `.nvmrc`)
- `PNPM_VERSION`: `12.13.0`

The v3 Pages image does not read `packageManager` or the lockfile to choose pnpm, so `PNPM_VERSION` has to be set on the project. Do not add a paid build feature. The only analytics is PostHog, described below.

`public/_headers` sets `nosniff`, a strict referrer policy, `X-Frame-Options: DENY`, and a permissions policy, and marks the hashed files in `/_astro/` as immutable for a year. HSTS is set in the Cloudflare dashboard, not in `_headers`.

The Content-Security-Policy is a `<meta>` tag that Astro writes from `security.csp` in `astro.config.ts`. `script-src` lists `'self'`, the PostHog asset host, and a SHA-256 hash for each inline script, so an injected script does not run. `style-src` allows `'unsafe-inline'` because Shiki writes inline `style` attributes; the build prints a warning about that, which is expected. The PostHog hosts follow `PUBLIC_POSTHOG_HOST` at build time. `pnpm verify:dist` fails if a page has no CSP or allows inline scripts. A meta CSP cannot set `frame-ancestors`; `X-Frame-Options` covers framing.

Custom domain: `https://protocols.davidgarciab.com`. The zone `davidgarciab.com` is already on this Cloudflare account, on the Free plan, with nameservers `shubhi.ns.cloudflare.com` and `albert.ns.cloudflare.com`. The hostname is attached to the Pages project and is active. Public DNS resolves it to Cloudflare’s proxied addresses, and the certificate is issued for `protocols.davidgarciab.com`.

Do not replace unrelated DNS records, and do not change nameservers. The Wrangler login used for this project can deploy Pages and read the zone. It still cannot list or edit DNS records. If the hostname is removed, the replacement is one proxied CNAME: name `protocols`, target `protocol-anatomy.pages.dev`.

Cloudflare Pages serves each directory `index.html` at a trailing slash and redirects the slashless path with `308`. Canonical URLs, the sitemap, and internal links use that trailing slash so they match the URL that returns `200`.

Rollback: in the Pages project, open Deployments and roll back to an earlier successful production deployment. That does not rewrite Git history.

Inspect status with `npx wrangler pages deployment list --project-name protocol-anatomy`. No repository secret is required for the Git integration. A direct-upload fallback would need `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; this project does not use that path.

Pages serves `404.html` for unknown paths. Cloudflare’s free allowance changes. Check the current Pages terms before relying on them. This project does not add Workers, images, or other paid features.

## Analytics and consent

PostHog (EU cloud) measures page views. It is off unless `PUBLIC_POSTHOG_KEY` is set at build time, and it starts in simple mode by default; accepting cookies in the consent banner (`src/components/ConsentBanner.astro`) upgrades it to enhanced. The footer's "Cookie settings" button reopens the banner, and `/privacy/` describes both levels.

- **Simple:** anonymous page views, `persistence: 'memory'`, no autocapture. Nothing is written to cookies or storage.
- **Enhanced:** cookie plus localStorage identity, autocapture, and page-leave events.
- Session recording and surveys are disabled at both levels, and Do Not Track is respected. Options live in `src/lib/analytics.ts` and are covered by `tests/analytics*.test.ts`.
- **Production only.** Events are sent only when the build is a production build and the hostname is `protocols.davidgarciab.com`. Local dev, `astro preview`, and `*.pages.dev` previews never load PostHog. To see the banner locally, put `PUBLIC_POSTHOG_KEY=phc_...` in `.env`; choices are stored but nothing is sent.
- **Setup:** add `PUBLIC_POSTHOG_KEY` (the project API key, which is public by design) to the Pages project's environment variables. `PUBLIC_POSTHOG_HOST` defaults to `https://eu.i.posthog.com`; change it for a US project.
- PostHog's library is loaded from PostHog's asset host by the official loader snippet, not bundled, to stay within the `check:assets` limit. `pnpm verify:dist` fails if a page carries a PostHog script tag, or if the banner is present or absent in disagreement with `PUBLIC_POSTHOG_KEY`.

## Known limits

- The publication is not an audit and does not track live risk parameters or balances.
- `lastVerified` is an editorial date, not a chain query.
- Link checking can be blocked by a host even when the page exists.
- Automated accessibility scans disable color-contrast because the headless DOM does not reliably compute it. Contrast was reviewed in the design tokens and should be rechecked in a browser after visual changes.
- Some historical Maker documentation URLs now redirect into Sky’s documentation shell. Prefer the `dss` source when a redirected page no longer contains the module text.
- Google Search Console is not connected, and this repository has no Search Console credential. Indexing status is not known from here. To submit the sitemap, add the URL-prefix property `https://protocols.davidgarciab.com/` in Search Console, verify it, and submit `https://protocols.davidgarciab.com/sitemap-index.xml`. The HTML-file or HTML-tag method avoids a DNS change. Google displays the token during verification. Do not invent one. This maintenance pass does not change DNS.
- Analytics are PostHog behind consent (see Analytics and consent). Search queries and impressions remain a Search Console question.

## License

- **Source code** is licensed under the [MIT License](LICENSE).
- **Original editorial content** (articles, glossary entries, diagrams) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt it, including commercially, with attribution, a link to the license, and a note of any changes.
- **Third-party material** (quoted source-code excerpts, trademarks, logos, quotations) stays under its owners' terms and is not relicensed here.

Protocol names belong to their respective owners. Protocol Anatomy is an independent educational publication. Details and suggested attribution are in [CONTENT_LICENSE.md](CONTENT_LICENSE.md).
