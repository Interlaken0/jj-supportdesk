import { describe, it, expect, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import connectionModule from '../src/main/db/connection.js';

const { openDatabase } = connectionModule;

describe('openDatabase', () => {
  const tmpFiles = [];

  afterEach(() => {
    for (const f of tmpFiles.splice(0)) {
      try { fs.rmSync(f, { force: true }); } catch { /* ignore */ }
    }
  });

  it('opens with foreign keys enforced and migrations applied', () => {
    const db = openDatabase(':memory:');
    expect(db.pragma('foreign_keys', { simple: true })).toBe(1);
    expect(
      db.prepare('SELECT count(*) c FROM schema_migrations').get().c
    ).toBe(1);
    db.close();
  });

  it('sets WAL journal mode on a file database', () => {
    const file = path.join(
      fs.mkdtempSync(path.join(os.tmpdir(), 'jjsd-')),
      'test.db'
    );
    tmpFiles.push(file);
    const db = openDatabase(file);
    expect(db.pragma('journal_mode', { simple: true })).toBe('wal');
    db.close();
  });

  it('seeds only when asked, and stays empty otherwise', () => {
    const plain = openDatabase(':memory:');
    expect(plain.prepare('SELECT count(*) c FROM items').get().c).toBe(0);
    plain.close();

    const seeded = openDatabase(':memory:', { seedDev: true });
    expect(seeded.prepare('SELECT count(*) c FROM items').get().c).toBe(5);
    seeded.close();
  });
});
