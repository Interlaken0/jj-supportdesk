// Migration 001: initial schema v1.
// DDL per docs/database/schema.md. Vocabulary columns (type, category,
// fix_kind, source, cohort) carry no CHECK: vocabularies live in the
// `settings` table so Jeff can extend them without a migration
// (initiation principle 8). Structural enums (status, link kind) are
// constrained here because the lifecycle is fixed by docs/workflow.md.

module.exports = {
  version: 1,
  description:
    'initial schema: customers, contacts, products, items, ' +
    'status_history, item_links, settings',

  up(db) {
    db.exec(`
      CREATE TABLE customers (
        id         TEXT PRIMARY KEY,
        name       TEXT NOT NULL,
        cohort     TEXT,
        notes      TEXT,
        active     INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL
      );

      CREATE TABLE contacts (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id TEXT NOT NULL REFERENCES customers(id),
        name        TEXT,
        email       TEXT
      );

      CREATE TABLE products (
        id         TEXT PRIMARY KEY,
        name       TEXT NOT NULL,
        components TEXT,
        active     INTEGER NOT NULL DEFAULT 1
      );

      CREATE TABLE items (
        id                       TEXT PRIMARY KEY,
        type                     TEXT NOT NULL,
        title                    TEXT NOT NULL,
        customer_id              TEXT NOT NULL REFERENCES customers(id),
        contact_name             TEXT,
        product_id               TEXT NOT NULL REFERENCES products(id),
        component                TEXT,
        symptoms                 TEXT NOT NULL,
        details                  TEXT,
        tags                     TEXT,
        category                 TEXT,
        status                   TEXT NOT NULL DEFAULT 'new'
                                 CHECK (status IN ('new','investigating',
                                       'solution-found','resolved','closed')),
        solution_summary         TEXT,
        solution_text            TEXT,
        fix_kind                 TEXT,
        close_reason             TEXT,
        source                   TEXT,
        priority_override        INTEGER,
        priority_override_reason TEXT,
        archived                 INTEGER NOT NULL DEFAULT 0,
        owner                    TEXT NOT NULL DEFAULT 'jeff',
        created_at               TEXT NOT NULL,
        updated_at               TEXT NOT NULL
      );

      CREATE TABLE status_history (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        item_id     TEXT NOT NULL REFERENCES items(id),
        from_status TEXT,
        to_status   TEXT NOT NULL,
        by          TEXT NOT NULL DEFAULT 'jeff',
        note        TEXT,
        at          TEXT NOT NULL
      );

      CREATE TABLE item_links (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        item_id    TEXT NOT NULL REFERENCES items(id),
        kind       TEXT NOT NULL CHECK (kind IN ('related-to','duplicate-of')),
        target_id  TEXT NOT NULL REFERENCES items(id),
        created_at TEXT NOT NULL,
        UNIQUE (item_id, kind, target_id),
        CHECK (item_id != target_id)
      );

      CREATE TABLE settings (
        key   TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `);
  },
};
