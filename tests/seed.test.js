import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import migrateModule from '../src/main/db/migrate.js';
import seedModule from '../src/main/db/seed.js';

const { migrate } = migrateModule;
const { seed } = seedModule;

describe('seed fixture', () => {
  let db;

  beforeEach(() => {
    db = new Database(':memory:');
    db.pragma('foreign_keys = ON');
    migrate(db);
  });

  it('populates customers, products, items and history', () => {
    seed(db);
    expect(db.prepare('SELECT count(*) c FROM customers').get().c).toBe(4);
    expect(db.prepare('SELECT count(*) c FROM products').get().c).toBe(4);
    expect(db.prepare('SELECT count(*) c FROM items').get().c).toBe(5);
    expect(db.prepare('SELECT count(*) c FROM status_history').get().c).toBe(12);
  });

  it('seeds vocabularies and ID counters into settings', () => {
    seed(db);
    const keys = db.prepare('SELECT key FROM settings').all().map((r) => r.key);
    for (const k of ['vocab.type', 'vocab.category', 'vocab.fix_kind',
      'vocab.close_reason', 'vocab.cohort', 'vocab.source', 'vocab.tags',
      'counter.customer', 'counter.product', 'counter.item']) {
      expect(keys).toContain(k);
    }
  });

  it('is idempotent: a second run changes nothing', () => {
    expect(seed(db)).toBe(true);
    expect(seed(db)).toBe(false);
    expect(db.prepare('SELECT count(*) c FROM items').get().c).toBe(5);
  });

  it('leaves no foreign-key violations', () => {
    seed(db);
    expect(db.pragma('foreign_key_check')).toHaveLength(0);
  });

  it('every seeded status is in the fixed lifecycle set', () => {
    seed(db);
    const statuses = db.prepare('SELECT DISTINCT status FROM items').all().map((r) => r.status);
    for (const st of statuses) {
      expect(['new', 'investigating', 'solution-found', 'resolved', 'closed']).toContain(st);
    }
  });
});
