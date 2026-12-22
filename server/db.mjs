import { DatabaseSync } from 'node:sqlite';
import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export function openDb(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, 'fort.db'));
  db.exec(`
    PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA synchronous = NORMAL;
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS kids (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, fabric TEXT NOT NULL, face TEXT NOT NULL, knock TEXT,
      rules TEXT NOT NULL, blocked TEXT NOT NULL DEFAULT '[]', extra TEXT NOT NULL DEFAULT '{}', bunny TEXT);
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, kid INTEGER REFERENCES kids(id) ON DELETE CASCADE, grownup INTEGER NOT NULL DEFAULT 0, seen INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS usage (
      kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, day TEXT NOT NULL, site TEXT NOT NULL, seconds REAL NOT NULL, PRIMARY KEY (kid, day, site));
    CREATE TABLE IF NOT EXISTS visits (
      kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, site TEXT NOT NULL, via TEXT, first INTEGER NOT NULL, times INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (kid, site));
    CREATE TABLE IF NOT EXISTS saves (
      kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, site TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (kid, site, key));
    CREATE TABLE IF NOT EXISTS made (
      id INTEGER PRIMARY KEY, kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, kind TEXT NOT NULL, title TEXT NOT NULL,
      data TEXT NOT NULL, thumb TEXT, shared INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS pins (
      id INTEGER PRIMARY KEY, kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, url TEXT NOT NULL, title TEXT NOT NULL, UNIQUE (kid, url));
    CREATE TABLE IF NOT EXISTS scores (
      kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, game TEXT NOT NULL, score REAL NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (kid, game));
    CREATE TABLE IF NOT EXISTS bunnies (
      kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, bunny TEXT NOT NULL, name TEXT, crumbs INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, PRIMARY KEY (kid, bunny));
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY, kid INTEGER NOT NULL REFERENCES kids(id) ON DELETE CASCADE, dest INTEGER REFERENCES kids(id) ON DELETE CASCADE,
      text TEXT NOT NULL, doodle TEXT, at INTEGER NOT NULL, read INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS quilt (x INTEGER NOT NULL, y INTEGER NOT NULL, c INTEGER NOT NULL, kid INTEGER, PRIMARY KEY (x, y));
  `);
  const cache = new Map();
  const prep = (sql) => cache.get(sql) ?? (cache.set(sql, db.prepare(sql)), cache.get(sql));
  return {
    raw: db,
    one: (sql, ...a) => prep(sql).get(...a),
    all: (sql, ...a) => prep(sql).all(...a),
    run: (sql, ...a) => prep(sql).run(...a),
    setting: (k, d = null) => { const r = prep('SELECT value FROM settings WHERE key=?').get(k); return r ? JSON.parse(r.value) : d; },
    set: (k, v) => prep('INSERT INTO settings VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(k, JSON.stringify(v)),
  };
}

export const token = () => randomBytes(24).toString('base64url');
export function hashPin(pin) {
  const salt = randomBytes(16);
  return `${salt.toString('hex')}:${scryptSync(pin, salt, 32).toString('hex')}`;
}
export function checkPin(pin, stored) {
  if (!stored || typeof pin !== 'string') return false;
  const [salt, hash] = stored.split(':').map((x) => Buffer.from(x, 'hex'));
  return timingSafeEqual(scryptSync(pin, salt, 32), hash);
}
