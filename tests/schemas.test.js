import { describe, it, expect } from 'vitest';
import s from '../src/shared/schemas.js';

const VALID_ITEM = {
  type: 'problem',
  title: 'Generated DLL not found on 64-bit hosts',
  customer_id: 'CUS-0001',
  product_id: 'PRD-0001',
  symptoms: 'App fails on launch after update',
};

describe('NewItem boundary validation', () => {
  it('accepts a well-formed item', () => {
    expect(s.NewItem.safeParse(VALID_ITEM).success).toBe(true);
  });

  it.each([
    ['type not in vocabulary', { ...VALID_ITEM, type: 'bug' }],
    ['empty title', { ...VALID_ITEM, title: '' }],
    ['missing symptoms', (({ symptoms, ...rest }) => rest)(VALID_ITEM)],
    ['malformed customer id', { ...VALID_ITEM, customer_id: 'ACME' }],
    ['malformed product id', { ...VALID_ITEM, product_id: 'P-1' }],
    ['upper-case tag', { ...VALID_ITEM, tags: ['DLL'] }],
  ])('rejects %s', (_label, payload) => {
    expect(s.NewItem.safeParse(payload).success).toBe(false);
  });
});

describe('StatusTransition guards', () => {
  const base = { item_id: 'ITM-0001' };

  it('rejects solution-found without a solution summary', () => {
    expect(
      s.StatusTransition.safeParse({ ...base, to_status: 'solution-found' }).success
    ).toBe(false);
  });

  it('accepts solution-found with a summary', () => {
    expect(
      s.StatusTransition.safeParse({
        ...base,
        to_status: 'solution-found',
        solution_summary: 'Reinstall the generated DLL',
      }).success
    ).toBe(true);
  });

  it('rejects closure without a close reason', () => {
    expect(
      s.StatusTransition.safeParse({ ...base, to_status: 'closed' }).success
    ).toBe(false);
  });

  it('accepts ordinary transitions without extra fields', () => {
    expect(
      s.StatusTransition.safeParse({ ...base, to_status: 'investigating' }).success
    ).toBe(true);
  });
});

describe('PriorityOverride', () => {
  it('requires a reason with the manual band', () => {
    expect(
      s.PriorityOverride.safeParse({ item_id: 'ITM-0001', band: 1 }).success
    ).toBe(false);
  });

  it('accepts band plus reason', () => {
    expect(
      s.PriorityOverride.safeParse({
        item_id: 'ITM-0001',
        band: 1,
        reason: 'customer escalation',
      }).success
    ).toBe(true);
  });
});
