// Migration runner for JJ SupportDesk.
// Applies pending files from src/main/db/migrations/ in version order,
// each in its own transaction, recorded in schema_migrations.
// Idempotent: a second run applies nothing.

const fs = require('node:fs');
const path = require('node:path');

const MIGRATIONS_DIR = path.join(__dirname, 'migrations');

function loadMigrations() {
  return fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith('.js'))
    .map((f) => require(path.join(MIGRATIONS_DIR, f)))
    .sort((a, b) => a.version - b.version);
}

function migrate(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version     INTEGER PRIMARY KEY,
      applied_at  TEXT NOT NULL,
      description TEXT
    );
  `);

  const applied = new Set(
    db.prepare('SELECT version FROM schema_migrations').all().map((r) => r.version)
  );
  const pending = loadMigrations().filter((m) => !applied.has(m.version));
  const insert = db.prepare(
    'INSERT INTO schema_migrations (version, applied_at, description) VALUES (?, ?, ?)'
  );

  for (const m of pending) {
    db.transaction(() => {
      m.up(db);
      insert.run(m.version, new Date().toISOString(), m.description);
    })();
  }

  return pending.map((m) => m.version);
}

module.exports = { migrate };
