/** Home page layout: how protocols are grouped, and the short copy used only there. */
export const protocolGroups = [
  {
    id: 'lend',
    title: 'Lend',
    protocols: [
      ['aave', 'One shared pool, V3 to V4'],
      ['compound', 'One borrow asset per market'],
      ['morpho', 'Isolated immutable markets'],
      ['euler', 'Vaults that accept vaults'],
      ['spark', 'Sky reserves put to work'],
    ],
  },
  {
    id: 'trade',
    title: 'Trade',
    protocols: [
      ['uniswap', 'x·y=k to concentrated ranges'],
      ['curve', 'Flat prices near a peg'],
      ['balancer', 'One Vault holds every pool'],
      ['aerodrome', 'Now Aero: what changed'],
      ['hyperliquid', 'Order books on its own chain'],
      ['pendle', 'Yield split and traded'],
    ],
  },
  {
    id: 'dollars',
    title: 'Dollars',
    protocols: [
      ['maker-sky', 'Vault debt: DAI and USDS'],
      ['ethena', 'A hedged synthetic dollar'],
    ],
  },
  {
    id: 'stake',
    title: 'Stake',
    protocols: [
      ['lido', 'stETH shares and exit queue'],
      ['rocket-pool', 'Small bonds, pooled ETH'],
      ['eigenlayer', 'Restaking and slashing'],
    ],
  },
  {
    id: 'plumbing',
    title: 'Plumbing',
    protocols: [
      ['chainlink', 'Where prices come from'],
      ['safe', 'The multisig holding keys'],
    ],
  },
] as const;

/** One card per learning path in `paths.ts`. */
export const pathCards: Record<string, { question: string; group: string }> = {
  lending: { question: 'How does on-chain lending work?', group: 'lend' },
  exchanges: { question: 'How do exchanges price a trade?', group: 'trade' },
  stablecoins: { question: 'What keeps a stablecoin at $1?', group: 'dollars' },
  staking: { question: 'Where does staking yield come from?', group: 'stake' },
  yield: { question: 'Can yield be fixed and traded?', group: 'trade' },
  derivatives: { question: 'How do on-chain perpetuals run?', group: 'plumbing' },
  risk: { question: 'What can go wrong?', group: 'plumbing' },
};

export const conceptShortcuts: [id: string, label: string][] = [
  ['automated-market-makers', 'AMMs'],
  ['collateral-and-liquidation', 'Liquidation'],
  ['concentrated-liquidity', 'Concentrated liquidity'],
  ['oracles-and-dependencies', 'Oracles'],
  ['flash-liquidity', 'Flash loans'],
  ['restaking-and-slashing', 'Restaking'],
  ['proxies', 'Proxies'],
];

export const comparisonCards: Record<string, { title: string; subjects: string }> = {
  'amm-pricing-curves': { title: 'How they price a swap', subjects: 'Uniswap · Curve' },
  'lending-vs-vaults': { title: 'Pooled lending vs vault minting', subjects: 'Aave · Maker' },
  'liquidation-compared': { title: 'How a position gets liquidated', subjects: 'Aave · Maker · crvUSD' },
  'pooled-vs-isolated-lending': { title: 'Pooled vs isolated lending', subjects: 'Aave · Spark · Morpho' },
  'collateralized-vs-synthetic-dollars': { title: 'Collateralized vs synthetic dollars', subjects: 'Sky · Ethena · Spark' },
  'staking-vs-restaking': { title: 'Staking vs restaking', subjects: 'Lido · EigenLayer' },
  'balance-models': { title: 'Scaled, rebasing and share balances', subjects: 'aTokens · stETH · sUSDS' },
};

/** Exact text of FAQ items marked `featured`. The build fails if one is renamed. */
export const homeQuestions = [
  'When can an Aave V3 position be liquidated?',
  'Why can a flash loan be offered without collateral?',
  'What is impermanent loss in simple terms?',
  'Is USDe a normal stablecoin?',
  'How does the stETH balance grow?',
  'What are Safe modules and guards?',
  'What is restaking in simple terms?',
];
