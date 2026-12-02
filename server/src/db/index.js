import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../../data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = process.env.DATABASE_PATH ? path.resolve(__dirname, '../../', process.env.DATABASE_PATH) : path.join(dataDir, 'elite-nonveg.db');
export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export function migrate() {
  db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE, phone TEXT UNIQUE, password_hash TEXT,
    role TEXT NOT NULL DEFAULT 'Customer', status TEXT NOT NULL DEFAULT 'Active', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), token_hash TEXT NOT NULL, expires_at TEXT NOT NULL, created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS otp_codes (
    id TEXT PRIMARY KEY, phone TEXT NOT NULL, code TEXT NOT NULL, expires_at TEXT NOT NULL, consumed_at TEXT
  );
  CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY, at TEXT NOT NULL, actor_id TEXT, actor_name TEXT, action TEXT NOT NULL, entity TEXT NOT NULL, entity_id TEXT, detail TEXT, ip TEXT, immutable INTEGER NOT NULL DEFAULT 1
  );
  CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS collections (
    name TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1, updated_at TEXT NOT NULL, PRIMARY KEY(name,id)
  );
  CREATE TABLE IF NOT EXISTS accounting_entries (
    id TEXT PRIMARY KEY, at TEXT NOT NULL, type TEXT NOT NULL, account TEXT NOT NULL, debit REAL NOT NULL DEFAULT 0, credit REAL NOT NULL DEFAULT 0, ref_type TEXT, ref_id TEXT, memo TEXT, actor TEXT
  );
  CREATE TABLE IF NOT EXISTS approvals (
    id TEXT PRIMARY KEY, type TEXT NOT NULL, entity TEXT NOT NULL, entity_id TEXT NOT NULL, status TEXT NOT NULL, requested_by TEXT, approved_by TEXT, payload TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS integration_events (
    id TEXT PRIMARY KEY, provider TEXT NOT NULL, event_type TEXT NOT NULL, payload TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL
  );
  `);
}

export function audit({ actorId=null, actorName='System', action, entity, entityId='', detail='', ip='' }) {
  const at = new Date().toISOString();
  db.prepare(`INSERT INTO audit_logs(id,at,actor_id,actor_name,action,entity,entity_id,detail,ip,immutable) VALUES (?,?,?,?,?,?,?,?,?,1)`)
    .run(crypto.randomUUID(), at, actorId, actorName, action, entity, String(entityId), detail, ip);
}

export function getCollection(name) {
  return db.prepare(`SELECT data FROM collections WHERE name=? ORDER BY updated_at DESC`).all(name).map(r => JSON.parse(r.data));
}
export function putCollection(name, item) {
  const now = new Date().toISOString();
  const existing = db.prepare(`SELECT version FROM collections WHERE name=? AND id=?`).get(name, String(item.id));
  const version = (existing?.version || 0) + 1;
  db.prepare(`INSERT INTO collections(name,id,data,version,updated_at) VALUES (?,?,?,?,?)
    ON CONFLICT(name,id) DO UPDATE SET data=excluded.data, version=excluded.version, updated_at=excluded.updated_at`)
    .run(name, String(item.id), JSON.stringify({ ...item, _version: version }), version, now);
  return { ...item, _version: version };
}
export function deleteCollection(name, id) {
  db.prepare(`DELETE FROM collections WHERE name=? AND id=?`).run(name, String(id));
}
export function getSetting(key, fallback=null) {
  const row = db.prepare(`SELECT value FROM settings WHERE key=?`).get(key);
  return row ? JSON.parse(row.value) : fallback;
}
export function setSetting(key, value) {
  db.prepare(`INSERT INTO settings(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value`).run(key, JSON.stringify(value));
}
