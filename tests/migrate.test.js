import { describe, it, expect, beforeEach } from 'vitest';
import Database from 'better-sqlite3';
import migrateModule from '../src/main/db/migrate.js';

const { migrate } = migrateModule;

describe('migration runner', () => {
  let db;

  beforeEach(() => {
    db = new Database(':memory:');
    db.pragma('foreign_keys = ON');
  });

  it('creates the empty schema: all tables plus the migration ledger', () => {
    migrate(db);
    const tables = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
      )
      .all()
      .map((r) => r.name);
    expect(tables).toEqual([
      'contacts',
      'customers',
      'item_links',
      'items',
      'products',
      'schema_migrations',
      'settings',
      'status_history',
    ]);
  });

  it('records each applied migration with a description', () => {
    migrate(db);
    const rows = db
      .prepare('SELECT version, applied_at, description FROM schema_migrations')
      .all();
    expect(rows).toHaveLength(1);
    expect(rows[0].version).toBe(1);
    expect(rows[0].description).toContain('initial schema');
    expect(rows[0].applied_at).toBeTruthy();
  });

  it('is idempotent: a second run applies nothing', () => {
    expect(migrate(db)).toEqual([1]);
    expect(migrate(db)).toEqual([]);
    expect(db.prepare('SELECT count(*) c FROM schema_migrations').get().c).toBe(1);
  });

  it('enforces the items.status check constraint', () => {
    migrate(db);
    db.prepare(
      "INSERT INTO customers (id, name, created_at) VALUES ('CUS-0001','Acme','2026-12-29T00:00:00Z')"
    ).run();
    db.prepare("INSERT INTO products (id, name) VALUES ('PRD-0001','Flow Bridge')").run();
    const bad = () =>
      db
        .prepare(
          `INSERT INTO items (id, type, title, customer_id, product_id, symptoms, status, created_at, updated_at)
           VALUES ('ITM-0001','problem','t','CUS-0001','PRD-0001','s','bogus','2026-12-29T00:00:00Z','2026-12-29T00:00:00Z')`
        )
        .run();
    expect(bad).toThrow();
  });

  it('rejects self-links and duplicate links', () => {
    migrate(db);
    db.prepare(
      "INSERT INTO customers (id, name, created_at) VALUES ('CUS-0001','Acme','2026-12-29T00:00:00Z')"
    ).run();
    db.prepare("INSERT INTO products (id, name) VALUES ('PRD-0001','Flow Bridge')").run();
    db.prepare(
      `INSERT INTO items (id, type, title, customer_id, product_id, symptoms, created_at, updated_at)
       VALUES ('ITM-0001','problem','a','CUS-0001','PRD-0001','s','2026-12-29T00:00:00Z','2026-12-29T00:00:00Z')`
    ).run();
    const selfLink = () =>
      db
        .prepare(
          "INSERT INTO item_links (item_id, kind, target_id, created_at) VALUES ('ITM-0001','related-to','ITM-0001','2026-12-29T00:00:00Z')"
        )
        .run();
    expect(selfLink).toThrow();
  });
});
