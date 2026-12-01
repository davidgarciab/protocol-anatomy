---
title: "Methodology"
description: "How Protocol Anatomy chooses sources, dates version claims, and corrects pages when a protocol changes."
summary: "Articles are written from protocol documentation, papers, source files, and governance posts. A last-verified date means those sources were read for that page. It does not mean an audit. Figures quoted from a governance update stay attributed to that update."
status: "published"
published: "2026-10-13"
lastVerified: "2026-12-01"
changes:
  - date: "2026-12-01"
    summary: "Recorded the source check of 26 November 2026 and the re-read of nine concept pages on 1 December."
  - date: "2026-10-29"
    summary: "Recorded the addition of five protocols and that pages gaining new sections were re-read for those sections only. Link checking now treats a deep link that redirects to a home page as broken."
  - date: "2026-10-26"
    summary: "Re-verified every page against its sources on 26 October 2026. The Maker documentation pages and the Uniswap docs host had moved, and the citations now point to the new locations."
order: 1
tags:
  - methodology
  - sources
sources:
  - title: "Aave V4 overview"
    url: "https://github.com/aave/aave-v4/blob/main/docs/overview.md"
    kind: "docs"
    publisher: "Aave"
  - title: "How Uniswap works"
    url: "https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works"
    kind: "docs"
    publisher: "Uniswap"
  - title: "Vat (core accounting)"
    url: "https://developers.skyeco.com/protocol/core/vat/"
    kind: "docs"
    publisher: "Sky"
  - title: "Understanding StableSwap"
    url: "https://docs.curve.finance/protocol/pool/understanding-stableswap"
    kind: "docs"
    publisher: "Curve"
  - title: "Lido tokens integration guide"
    url: "https://github.com/lidofinance/docs/blob/main/docs/guides/lido-tokens-integration-guide.md"
    kind: "docs"
    publisher: "Lido"
---

Protocol Anatomy explains how a few widely used protocols account for assets. The pages are for anyone who wants the mechanism, the version boundary, and the source, whether or not they read contracts. The research uses open sources only: public documentation, deployed code, and governance records. The pages are not price commentary, and they are not a substitute for the protocol’s own docs when you are about to send a transaction.

## Reading a claim here

A claim on a protocol, version or concept page is meant to be checkable in three steps.

1. Find the claim’s source in the page’s Sources list. Sources are grouped by kind: contract code and specifications first, then documentation and papers, then governance records.
2. Open it. A code citation names a file and, where it matters, a tag or commit. A documentation citation names the page. The page says which version it describes.
3. Compare the date. “Last verified” is when the sources on that page were read, and a version claim is only as current as that date.

The [comparison pages](/compare/) and the [questions page](/questions/) restate what the articles they link to establish. They carry the same sources, and their “last verified” date is the date of the latest underlying article they draw on, not a new read of the sources. When a comparison and an article disagree, the article and its cited sources win, and the comparison is the page to correct.

## What gets cited

Sources are preferred in this order:

1. The protocol’s own technical documentation.
2. A whitepaper or formal note published by the protocol.
3. Source code in the protocol’s repository, at a file, tag, or commit named on the page.
4. Governance proposals and official development updates.
5. Security write-ups and incident reports from the protocol, when a page is actually about an incident.
6. A standard such as an ERC or an Ethereum consensus document, when the protocol depends on it.

A company blog can establish a date the organization announced, which is how the Uniswap v4 launch post and the Lido Dual Governance overview are used. A blog sentence about safety or market leadership is not treated as evidence of those qualities. Marketing pages that describe collateral mixes or “trustless” architecture are not used as proof of either.

Secondary explainers are not in the source lists for the protocol pages. If a fact is only in a secondary source, it is not stated.

## Version status

Each protocol and version guide carries a version list with a controlled status:

| Status | Meaning on this site |
| --- | --- |
| active | A production design the cited docs still describe as something users or integrators can be on |
| released | Shipped, used when the important fact is that it left development |
| historical | An earlier design, kept so the newer one has a predecessor |
| deprecated | A mechanism the protocol’s own current interface marks as deprecated |
| proposed | Discussed or voted, not established here as deployed |
| in-development | Being built, not established here as activated |

A version is not added because a number would make a tidy sequence. Aave V4 is listed because the protocol’s overview and the 2026 governance updates describe an activated deployment. Uniswap v4 is listed because the project’s launch post and current docs describe it. No page invents a V5.

“Active” does not mean “the only deployment.” Aave V3 and V4 are both active on the evidence used here. Old Curve pools stay on their original bytecode after a new factory implementation exists.

## Code examples

A fenced Solidity block is one of three things, and the paragraph around it says which.

- A short excerpt from a named file, tag, or commit. The excerpt is small. The license of that repository still applies to the original. This site does not relicense it.
- An educational sketch, marked as one, with a compiler pragma. It has not been compiled or deployed as part of publishing this site unless a page says that a command was run. None of the sketches are meant to hold assets.
- A formula in a text block, copied from a cited derivation rather than typeset as if the contracts computed real numbers.

If the excerpt and the docs disagree, the page says so. Master branches move. A citation of `master` is tied to the last-verified date, not to a promise that the file is frozen.

## What last verified means

`lastVerified` is the date the sources listed on that page were read for the claims on that page. The first edition was read on 13 October 2026, and every page was re-read against its sources on 26 October 2026. On 29 October 2026 five protocols were added, and the pages that gained sections that day were re-read for those sections only, so their date reflects the new material and not a second full re-read. On 26 November 2026 the pages were checked against their cited sources, mainly for what had changed upstream, and the corrected pages took that date. On the concept pages among them only the changed claims and a sample of the others had been checked, so on 1 December 2026 the nine concept pages carrying that date were re-read against the sources they list. `lastVerified` is not a security audit date, not a bug-bounty date, and not a claim that every parameter was read from chain that day.

Numbers that move are handled in one of two ways. They are omitted, which is the default for loan-to-value, caps, and TVL. Or they are attributed, which is how the September 2026 Aave Labs update is quoted: as that post’s report, not as a live balance this site refreshes.

## Corrections

Protocols change. A page can be wrong because a governance payload landed, because a doc URL started redirecting at a marketing page, or because an excerpt was trimmed badly. The correction path is an issue or a change on the [project repository](https://github.com/davidgarciab/protocol-anatomy) naming the page, the sentence, and the source that contradicts it. A corrected page should move `lastVerified` only after the new source has been read, and should keep the distinction between historical behavior and current behavior in the prose.

A substantive correction or addition is recorded in the page’s `changes` list with its date and a one-line summary. The page then shows an “Updated” date and a Changes section, its structured data uses that date as `dateModified`, and the change appears on [What changed](/changes/) and in the [RSS feed](/rss.xml). Re-reading sources without changing the text moves `lastVerified` only.

Automated checks in the repository catch broken internal links, missing metadata, unknown version statuses, and unfinished-article markers. They do not catch a false sentence that is grammatically fine and cites a real URL. The URL being real is not the same as the sentence being supported. That judgment stays with the person editing the page. The contributor notes in the README are the checklist for the next article.

`pnpm editorial:review` compares a bounded list of official releases and cited files with the last reviewed snapshot. A weekly GitHub Action can open one issue when that comparison changes. The issue names the source, the articles that cite it, and a review action. It does not edit articles, and it does not move `lastVerified`. A new commit can be formatting or an unrelated feature. Unavailable sources stay in the local report instead of being filed again every week.
