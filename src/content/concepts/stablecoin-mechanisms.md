---
title: "Stablecoin mechanisms"
seoTitle: "How DAI and USDS are minted: stablecoin design"
description: "How DAI and USDS are minted against collateral, and why a Curve stablecoin pool is a different object."
summary: "A collateralized stablecoin is debt. Maker mints it against a vault and charges a stability fee. Sky’s USDS is a one-for-one token on that same debt. A Curve StableSwap pool only trades stablecoins. crvUSD is a third design that liquidates through an AMM."
status: "published"
published: "2026-10-13"
lastVerified: "2026-12-01"
changes:
  - date: "2026-12-01"
    summary: "Cited the sUSDS, peg-module, Ethena, GHO and Spark sources, and noted that the GHO docs and release notes disagree."
  - date: "2026-11-26"
    summary: "Updated how Aave’s GHO reaches borrowers since V3.4."
  - date: "2026-10-29"
    summary: "Added the delta-neutral and allocator-backed designs (Ethena, Spark) and Aave’s GHO to the list of mechanisms."
order: 8
group: "monetary"
tags:
  - stablecoin
  - dai
protocols:
  - maker-sky
  - curve
  - ethena
  - spark
glossary:
  - dai
  - usds
  - susds
  - stableswap
  - vault
related:
  - collateral-and-liquidation
  - on-chain-accounting
  - governance-and-upgrades
sources:
  - title: "sUSDS"
    url: "https://developers.skyeco.com/protocol/tokens/susds/"
    kind: "docs"
    publisher: "Sky"
  - title: "LitePSM"
    url: "https://developers.skyeco.com/protocol/liquidity/litepsm/"
    kind: "docs"
    publisher: "Sky"
  - title: "How USDe works"
    url: "https://docs.ethena.fi/overview/how-usde-works"
    kind: "docs"
    publisher: "Ethena"
  - title: "GHO stablecoin"
    url: "https://aave.com/docs/ecosystem/gho"
    kind: "docs"
    publisher: "Aave"
  - title: "Spark Savings"
    url: "https://docs.spark.finance/products/spark-savings"
    kind: "docs"
    publisher: "Spark"
  - title: "Spark Liquidity Layer"
    url: "https://docs.spark.finance/products/spark-liquidity-layer"
    kind: "docs"
    publisher: "Spark"
  - title: "Aave V3.4 features"
    url: "https://github.com/aave-dao/aave-v3-origin/blob/main/docs/3.4/Aave-v3.4-features.md"
    kind: "docs"
    publisher: "Aave"
  - title: "Vat (core accounting)"
    url: "https://developers.skyeco.com/protocol/core/vat/"
    kind: "docs"
    publisher: "Sky"
  - title: "Protocol token routes"
    url: "https://developers.skyeco.com/quick-start/protocol-token-routes/"
    kind: "docs"
    publisher: "Sky"
  - title: "USDS"
    url: "https://developers.skyeco.com/protocol/tokens/usds/"
    kind: "docs"
    publisher: "Sky"
  - title: "Understanding StableSwap"
    url: "https://docs.curve.finance/protocol/pool/understanding-stableswap"
    kind: "docs"
    publisher: "Curve"
  - title: "LLAMMA explainer"
    url: "https://docs.curve.finance/developer/crvusd/llamma-explainer"
    kind: "docs"
    publisher: "Curve"
  - title: "crvUSD overview"
    url: "https://docs.curve.finance/developer/crvusd/overview/"
    kind: "docs"
    publisher: "Curve"
---

“Stablecoin” names a target price, not a mechanism. The tokens on this site get to a dollar in different ways, and one of the famous “stablecoin protocols” is not minting one in its main AMM at all.

## Debt against collateral

[Maker](/protocols/maker-sky) mints DAI by letting a vault draw it against `ink`. The stablecoin is a liability recorded as `art * rate`. Repayment burns the liability and frees collateral. The peg is not a line in the Vat. The Vat enforces collateralization. The peg is a market outcome of liquidations, of the stability fee making DAI more or less attractive to mint, and of [peg modules](https://developers.skyeco.com/protocol/liquidity/litepsm/) that swap DAI or USDS with an external stablecoin at a fixed price while they have inventory.

USDS does not create a second liability ledger. The token routes say it shares issuance with DAI, and the converter is one-for-one. Holding USDS instead of DAI changes the token contract, including its upgrade proxy. It does not, by itself, change the vault that backed the unit.

sUSDS is not a stablecoin in the same sense. It is a [share of a savings module](https://developers.skyeco.com/protocol/tokens/susds/). Its USDS value is supposed to rise with the savings rate. Treating sUSDS as “one dollar” double-counts the yield.

<diagram-placeholder name="stablecoin-flow"></diagram-placeholder>

## A pool is not a mint

[Curve](/protocols/curve) StableSwap lets people trade tokens that already exist. The pool does not mint DAI when someone sells USDC into the three-pool. It changes the mix of reserves. If one of those tokens breaks its peg, the invariant will sell it, slowly and then quickly, to anyone who trades. Liquidity providers own the broken token. The AMM was doing what its `A` parameter told it to do.

That is why a Curve pool can be deep and still not be a guarantee. Amplification is leverage toward the assumption that the coins belong at the same price.

## crvUSD

crvUSD is Curve’s minted stablecoin, documented separately from StableSwap. Borrowers post collateral. LLAMMA sells that collateral into the stablecoin as the price falls, which is a liquidation design, not a peg pool. Savings crvUSD takes a portion of borrower interest. A dashboard that labels every Curve contract “the stablecoin pool” will mix LP tokens, controller debt, and scrvUSD shares.

## Hedged backing

A third family holds assets that move and offsets them with a derivative. Ethena’s [USDe](https://docs.ethena.fi/overview/how-usde-works) pairs spot collateral with short futures of the same size, so the pair holds a dollar value, and it earns the funding rate that shorts receive. Its peg rests on the hedge, on custody and on approved parties minting and redeeming, not on a liquidation buffer. The [delta-neutral dollars](/concepts/delta-neutral-dollars) page works through the numbers and the [comparison](/compare/collateralized-vs-synthetic-dollars) sets it beside Sky.

## Dollars minted by a market

Aave’s GHO can be minted only by [facilitators](https://aave.com/docs/ecosystem/gho), each within a bucket capacity governance sets. Since [V3.4](https://github.com/aave-dao/aave-v3-origin/blob/main/docs/3.4/Aave-v3.4-features.md), a facilitator mints it and supplies it to the V3 Ethereum market, where borrowers draw it, and its rate is set by governance and stewards. The [GHO docs](https://aave.com/docs/ecosystem/gho) still describe minting inside the `borrow` call, which the release notes replace. Spark packages Sky’s reserves into [savings vaults](https://docs.spark.finance/products/spark-savings) and a lending market, and a [rate-limited allocator](https://docs.spark.finance/products/spark-liquidity-layer) moves the money. In both, the stablecoin is one product of a larger system, so its risk is the system’s. See [Aave](/protocols/aave) and [Spark](/protocols/spark).

## What stability still depends on

A collateralized stablecoin depends on collateral prices, on liquidators or bands actually clearing inventory, and on governance not raising a debt ceiling past what the collateral can carry. A peg module depends on the external stablecoin and on the module’s inventory. A StableSwap pool depends on the issuers of the tokens inside it. None of these is “backed by code” in a way that removes the asset. The [security assumptions](/concepts/security-assumptions) page keeps that list short on purpose.
