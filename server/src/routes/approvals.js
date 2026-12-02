import { Router } from 'express';
import { db, audit } from '../db/index.js';
import { authRequired, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';

const r = Router();
r.use(authRequired);

r.get('/', requireRole('Owner','Operations'), asyncHandler(async (_req,res)=>{
  res.json({ items: db.prepare('SELECT * FROM approvals ORDER BY created_at DESC LIMIT 200').all() });
}));

r.post('/', requireRole('Owner','Operations','Growth'), asyncHandler(async (req,res)=>{
  const { type, entity, entityId, payload } = req.body || {};
  const now = new Date().toISOString(); const id = crypto.randomUUID();
  db.prepare('INSERT INTO approvals(id,type,entity,entity_id,status,requested_by,payload,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(id,type,entity,String(entityId), 'Pending', req.user.name, JSON.stringify(payload||{}), now, now);
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'REQUEST_APPROVAL', entity, entityId, detail:type, ip:req.ip });
  res.json({ id });
}));

r.post('/:id/decision', requireRole('Owner'), asyncHandler(async (req,res)=>{
  const status = req.body?.status === 'Approved' ? 'Approved' : 'Rejected';
  const now = new Date().toISOString();
  db.prepare('UPDATE approvals SET status=?, approved_by=?, updated_at=? WHERE id=?').run(status, req.user.name, now, req.params.id);
  const row = db.prepare('SELECT * FROM approvals WHERE id=?').get(req.params.id);
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'APPROVAL_DECISION', entity:row?.entity||'approval', entityId:req.params.id, detail:status, ip:req.ip });
  res.json({ ok:true });
}));
export default r;
