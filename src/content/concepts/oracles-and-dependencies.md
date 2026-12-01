---
title: "Oracles and external dependencies"
description: "Where Aave, Maker, Curve, and Lido take an input the chain cannot see, and what fails when that input is wrong."
summary: "Lending solvency, Maker’s spot price, some Curve coin rates, and Lido’s share rate all depend on data that is not the protocol’s own invariant. The contract will enforce the wrong number faithfully. Oracle design is the choice of who may write that number and how stale it may be."
status: "published"
published: "2026-10-13"
lastVerified: "2026-12-01"
changes:
  - date: "2026-12-01"
    summary: "Reworded what the swap guide says about price impact, noted how SparkLend’s two oracle descriptions differ, and cited the sources for each design."
  - date: "2026-11-26"
    summary: "Recorded that Aave V3.7 removed the price-oracle sentinel the page had described as current."
  - date: "2026-10-29"
    summary: "Added how isolated markets, SparkLend and Pendle principal tokens choose and combine price sources."
  - date: "2026-10-26"
    summary: "Updated the Lido accounting report description to the core v4.0.0 fields."
order: 10
group: "engineering"
tags:
  - oracles
  - dependencies
protocols:
  - aave
  - maker-sky
  - curve
  - lido
  - morpho
  - spark
  - pendle
  - compound
  - chainlink
  - euler
  - hyperliquid
glossary:
  - oracle
  - health-factor
  - share
related:
  - collateral-and-liquidation
  - liquid-staking
  - security-assumptions
sources:
  - title: "Spot"
    url: "https://developers.skyeco.com/protocol/core/spot/"
    kind: "docs"
    publisher: "Sky"
  - title: "Lido tokens integration guide"
    url: "https://github.com/lidofinance/docs/blob/main/docs/guides/lido-tokens-integration-guide.md"
    kind: "docs"
    publisher: "Lido"
  - title: "Morpho oracles"
    url: "https://docs.morpho.org/developers/contracts/oracles/"
    kind: "docs"
    publisher: "Morpho"
  - title: "SparkLend"
    url: "https://docs.spark.finance/products/sparklend"
    kind: "docs"
    publisher: "Spark"
  - title: "SparkLend oracles"
    url: "https://docs.spark.finance/products/sparklend/guides/oracles"
    kind: "docs"
    publisher: "Spark"
  - title: "Pendle oracle overview"
    url: "https://docs.pendle.finance/pendle-v2-dev/Oracles/OracleOverview"
    kind: "docs"
    publisher: "Pendle"
  - title: "Aave changelog"
    url: "https://aave.com/docs/resources/changelog"
    kind: "docs"
    publisher: "Aave"
  - title: "Aave V3 smart contracts"
    url: "https://aave.com/docs/developers/smart-contracts"
    kind: "docs"
    publisher: "Aave"
  - title: "Aave V4 overview"
    url: "https://github.com/aave/aave-v4/blob/main/docs/overview.md"
    kind: "docs"
    publisher: "Aave"
  - title: "Vat (core accounting)"
    url: "https://developers.skyeco.com/protocol/core/vat/"
    kind: "docs"
    publisher: "Sky"
  - title: "Integrating Stableswap-NG"
    url: "https://docs.curve.finance/developer/integration/stableswap-ng"
    kind: "docs"
    publisher: "Curve"
  - title: "AccountingOracle.sol at core v4.0.0"
    url: "https://github.com/lidofinance/core/blob/v4.0.0/contracts/0.8.9/oracle/AccountingOracle.sol"
    kind: "code"
    publisher: "Lido"
  - title: "Understanding swaps"
    url: "https://developers.uniswap.org/docs/get-started/concepts/traders/swaps"
    kind: "docs"
    publisher: "Uniswap"
---

An invariant can only see the storage and the tokens it is given. Collateral value, beacon-chain balances, and the exchange rate of a wrapped staking token are not in that storage until someone writes them. That write is an oracle, even when the protocol does not use the word.

## Four writes

Aave’s `AaveOracle` is the V3 registry of price sources. Health factor is a ratio of those prices. Earlier V3 releases also had a sentinel for layer-2 networks that blocked borrows and some liquidations while the sequencer was down and for a grace period afterward. [V3.7 removed it](https://aave.com/docs/resources/changelog). The idea behind a grace period still matters: a fresh price after downtime can liquidate people who had no time to repay, which is why [Chainlink’s consumer guidance](/guides/chainlink-reading-a-feed) covers it. V4’s overview says oracles are spoke-specific. Two markets sharing a hub can disagree about the price of the same asset. The hub does not reconcile them. It reconciles cash and debt shares.

Maker’s `spot` is the price the Vat trusts, already [scaled by the liquidation ratio](https://developers.skyeco.com/protocol/core/spot/). The oracle and the contract that pokes `spot` are outside `frob`. A stale `spot` makes unsafe vaults look safe, or the reverse. `drip` being stale is a different bug: it stales the debt, not the collateral price. Both have to be current for the safety check to mean what governance thinks it means.

Curve NG asset type 1 is an external rate, used for wrapped staking tokens. Asset type 3 calls `convertToAssets` on an ERC-4626. Those calls are rate oracles with a different interface. If `convertToAssets` can be manipulated inside a transaction, the pool’s invariant will trade at the manipulated rate. Asset type 2, rebasing, is not an oracle. The balance changes in the token itself. The pool has to measure balances rather than remember them. stETH is the usual example, which is why [Lido’s wrapper](https://github.com/lidofinance/docs/blob/main/docs/guides/lido-tokens-integration-guide.md) exists for protocols that cannot tolerate a rebase.

Lido’s accounting oracle is the bridge from consensus-layer ether to the share rate. The report at core `v4.0.0` carries validator and pending-deposit balances, a simulated share rate, withdrawal batches, and a bunker-mode flag. A wrong report rebases every stETH holder. There is no pool invariant that can disagree with it. The sanity checker is a bound on the report, not a view of the beacon chain.

## Spot prices from AMMs

Uniswap does not need an oracle to settle a swap. The reserves are the price. Other protocols sometimes read that price. A swap moves it. The swap guide describes price impact, the price shifting while a swap executes. An attacker can use it on purpose: push the reserves, borrow against the new price, push the reserves back. Time-weighted averages and medians exist because spot is a bad liquidation input. This site does not bless a particular oracle network. It says the dependency is there, and the [liquidation](/concepts/collateral-and-liquidation) rule is downstream of it.

## How newer designs choose their sources

An isolated market makes the oracle one of its five fixed parameters. [Morpho](/protocols/morpho) publishes an [oracle](https://docs.morpho.org/developers/contracts/oracles/) that composes Chainlink-interface feeds and a vault’s exchange rate, and a market creator who gets a decimal or a feed wrong creates a market that prices incorrectly forever. [SparkLend](/protocols/spark) [takes the median](https://docs.spark.finance/products/sparklend) of three sources, RedStone, Chainlink and Chronicle, and adds a killswitch that halts new borrowing when a pegged asset’s market price drifts from its underlying. Spark’s [oracle guide](https://docs.spark.finance/products/sparklend/guides/oracles) describes redundant feeds with a fallback, and fixed or exchange-rate prices for some assets, so check the oracle type of the market you use. [Pendle](/protocols/pendle) offers a [TWAP oracle](https://docs.pendle.finance/pendle-v2-dev/Oracles/OracleOverview) for principal tokens and a deterministic linear discount that rises to par at expiry. The first follows the market and can be moved by a thin pool. The second cannot be moved and also does not notice an impaired underlying. The [maturity and collateral guide](/guides/pendle-maturity-and-collateral) walks through that choice.

## Dependencies that are not price feeds

Node operators, Ethereum’s exit queue, governance guardians, and peg-module inventory are external in the same practical sense. The contract will wait on them. An oracle page that only lists price feeds understates Lido, where the dominant external system is the consensus layer, and understates Maker, where the dominant external system can be the collateral’s own issuer.

When a document says a system is decentralized because users can call the contracts, check whether the solvency check still has a writer. If it does, that writer is part of the design.
