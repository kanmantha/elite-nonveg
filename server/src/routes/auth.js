import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db, audit } from '../db/index.js';
import { signToken, authRequired } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';

const r = Router();
r.post('/login', asyncHandler(async (req,res)=>{
  const { email, password } = req.body || {};
  const user = db.prepare('SELECT * FROM users WHERE email=? AND status=?').get(email, 'Active');
  if (!user || !bcrypt.compareSync(password||'', user.password_hash||'')) return res.status(401).json({error:'Invalid credentials'});
  audit({ actorId:user.id, actorName:user.name, action:'LOGIN', entity:'user', entityId:user.id, detail:'Password login', ip:req.ip });
  res.json({ token: signToken(user), user:{id:user.id,name:user.name,email:user.email,role:user.role,phone:user.phone} });
}));

r.post('/otp/request', asyncHandler(async (req,res)=>{
  const phone = String(req.body?.phone||'').replace(/\D/g,'').slice(-10);
  if (phone.length !== 10) return res.status(400).json({error:'Valid phone required'});
  const code = '1234'; // replace with SMS provider
  const id = crypto.randomUUID();
  const expires = new Date(Date.now()+10*60*1000).toISOString();
  db.prepare('INSERT INTO otp_codes(id,phone,code,expires_at) VALUES (?,?,?,?)').run(id,phone,code,expires);
  audit({ actorName:'System', action:'OTP_REQUEST', entity:'otp', entityId:phone, detail:'OTP issued (demo/static in dev)', ip:req.ip });
  res.json({ ok:true, devCode: process.env.NODE_ENV==='production' ? undefined : code });
}));

r.post('/otp/verify', asyncHandler(async (req,res)=>{
  const phone = String(req.body?.phone||'').replace(/\D/g,'').slice(-10);
  const code = String(req.body?.code||'');
  const row = db.prepare('SELECT * FROM otp_codes WHERE phone=? AND consumed_at IS NULL ORDER BY rowid DESC LIMIT 1').get(phone);
  if (!row || row.code !== code || new Date(row.expires_at) < new Date()) return res.status(400).json({error:'Invalid or expired OTP'});
  db.prepare('UPDATE otp_codes SET consumed_at=? WHERE id=?').run(new Date().toISOString(), row.id);
  let user = db.prepare('SELECT * FROM users WHERE phone=?').get(phone);
  const now = new Date().toISOString();
  if (!user) {
    const id = crypto.randomUUID();
    db.prepare('INSERT INTO users(id,name,email,phone,role,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)')
      .run(id, `Customer ${phone.slice(-4)}`, null, phone, 'Customer', 'Active', now, now);
    user = db.prepare('SELECT * FROM users WHERE id=?').get(id);
  }
  audit({ actorId:user.id, actorName:user.name, action:'LOGIN', entity:'user', entityId:user.id, detail:'OTP login', ip:req.ip });
  res.json({ token: signToken(user), user:{id:user.id,name:user.name,email:user.email,role:user.role,phone:user.phone} });
}));

r.get('/me', authRequired, asyncHandler(async (req,res)=>{
  const user = db.prepare('SELECT id,name,email,phone,role,status FROM users WHERE id=?').get(req.user.sub);
  res.json({ user });
}));
export default r;
