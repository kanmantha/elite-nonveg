import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db, audit } from '../db/index.js';

const SECRET = process.env.JWT_SECRET || 'dev-secret';
export function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role, name: user.name }, SECRET, { expiresIn: '12h' });
}
export function authRequired(req, res, next) {
  const hdr = req.headers.authorization || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, SECRET); return next(); } catch { return res.status(401).json({ error: 'Invalid token' }); }
}
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    if (req.user.role === 'Owner' || roles.includes(req.user.role)) return next();
    return res.status(403).json({ error: 'Forbidden' });
  };
}
export function loginHandler(req, res) {
  const { email, password } = req.body || {};
  const user = db.prepare('SELECT * FROM users WHERE email=? AND status=?').get(email, 'Active');
  if (!user || !bcrypt.compareSync(password || '', user.password_hash || '')) return res.status(401).json({ error: 'Invalid credentials' });
  audit({ actorId: user.id, actorName: user.name, action: 'LOGIN', entity: 'user', entityId: user.id, detail: 'Password login', ip: req.ip });
  res.json({ token: signToken(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
