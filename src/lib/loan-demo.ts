import { formatNumber, healthCheck } from './calculators';

/** The home page's worked example. The slider changes only the price. */
export const LOAN_EXAMPLE = { collateral: 4, price: 2_500, threshold: 80, debt: 6_000, min: 1_000, max: 3_500 };

export function loanView(price: number) {
  const check = healthCheck(LOAN_EXAMPLE.collateral, price, LOAN_EXAMPLE.threshold, LOAN_EXAMPLE.debt)!;
  const room = Math.max(0, (1 - check.liquidationPrice / price) * 100);
  return {
    state: check.liquidatable ? 'at-risk' : 'safe',
    price: `$${formatNumber(price, 0)}`,
    healthFactor: formatNumber(check.healthFactor),
    status: check.liquidatable ? 'At risk' : 'Safe',
    room: `${formatNumber(room, 0)}%`,
    note: check.liquidatable
      ? `A liquidator can now repay ${check.closeFactor === 1 ? 'all' : 'up to half'} of the debt and take collateral at a bonus.`
      : 'The loan is safe while the health factor stays at 1 or above.',
  };
}
