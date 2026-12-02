import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db, migrate, putCollection, setSetting, audit } from './index.js';
import { SEED_STATE } from '../../../src/data/seed.js';

migrate();
const now = new Date().toISOString();
const adminEmail = 'owner@elitenonveg.com';
const existing = db.prepare('SELECT id FROM users WHERE email=?').get(adminEmail);
if (!existing) {
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO users(id,name,email,phone,password_hash,role,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(id, 'Owner', adminEmail, '9000000000', bcrypt.hashSync('Admin@123', 10), 'Owner', 'Active', now, now);
  audit({ actorName: 'Seed', action: 'CREATE', entity: 'user', entityId: id, detail: 'Seeded owner user' });
}

for (const [name, value] of Object.entries(SEED_STATE)) {
  if (Array.isArray(value)) {
    for (const item of value) putCollection(name, { ...item, id: item.id ?? crypto.randomUUID() });
  }
}
setSetting('app_settings', SEED_STATE.settings || {});
audit({ actorName: 'Seed', action: 'SEED', entity: 'system', entityId: 'seed', detail: 'Seeded collections' });
console.log('Seeded');
