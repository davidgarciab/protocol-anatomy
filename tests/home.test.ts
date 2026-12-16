import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { comparisonCards, pathCards, protocolGroups } from '../src/data/home';
import { learningPaths } from '../src/data/paths';
import { loanView } from '../src/lib/loan-demo';

const ids = (collection: string) =>
  readdirSync(join(import.meta.dirname, '..', 'src', 'content', collection))
    .map((file) => file.replace(/\.mdx?$/, ''))
    .sort();

describe('home page data', () => {
  it('places every protocol in exactly one group', () => {
    const grouped = protocolGroups.flatMap((group) => group.protocols.map(([id]) => id as string));
    expect(grouped.sort()).toEqual(ids('protocols'));
  });

  it('has a card for every learning path and comparison', () => {
    expect(Object.keys(pathCards).sort()).toEqual(learningPaths.map((path) => path.id).sort());
    expect(Object.keys(comparisonCards).sort()).toEqual(ids('comparisons'));
  });
});

describe('loan demo', () => {
  it('is safe at the starting price', () => {
    expect(loanView(2_500)).toMatchObject({ healthFactor: '1.33', status: 'Safe', room: '25%' });
  });

  it('allows half the debt to be repaid just under a health factor of 1', () => {
    expect(loanView(1_800)).toMatchObject({ healthFactor: '0.96', status: 'At risk', room: '0%' });
    expect(loanView(1_800).note).toContain('up to half');
  });

  it('allows all of the debt to be repaid deep under water', () => {
    expect(loanView(1_500).note).toContain('repay all');
  });
});
