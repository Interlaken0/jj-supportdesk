// Database connection for JJ SupportDesk.
// The single way a database is opened: file location, pragmas and
// migrations all happen here. Callers in the main process pass the
// resolved path (app.getPath('userData') + 'jj-supportdesk.db' in
// production); tests pass ':memory:'. Per docs/database/schema.md:
// WAL mode, foreign keys ON, migrations applied on open.

const Database = require('better-sqlite3');
const { migrate } = require('./migrate.js');
const { seed } = require('./seed.js');

function openDatabase(filePath, { seedDev = false } = {}) {
  const db = new Database(filePath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  migrate(db);
  if (seedDev) seed(db);
  return db;
}

module.exports = { openDatabase };
