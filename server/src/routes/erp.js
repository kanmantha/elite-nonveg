import { Router } from 'express';
import { db, getCollection, putCollection, deleteCollection, audit, getSetting, setSetting } from '../db/index.js';
import { authRequired, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';

const r = Router();
r.use(authRequired);

r.get('/state', asyncHandler(async (_req,res)=>{
  const names = ['products','orders','customers','leads','supportTickets','bulkLeads','reviews','coupons','campaigns','demandForecast','suppliers','purchaseOrders','grns','purchaseReturns','supplierPayments','expenses','invoices','creditNotes','refunds','inventoryLedger','stockAdjustments','pincodes','riders','team','socialPosts','blogs'];
  const state = {};
  for (const n of names) state[n] = getCollection(n);
  state.settings = getSetting('app_settings', {});
  state.auditLogs = db.prepare('SELECT * FROM audit_logs ORDER BY at DESC LIMIT 300').all();
  res.json(state);
}));

r.get('/collection/:name', requireRole('Owner','Operations','Growth'), asyncHandler(async (req,res)=>{
  res.json({ items: getCollection(req.params.name) });
}));

r.post('/collection/:name', requireRole('Owner','Operations','Growth'), asyncHandler(async (req,res)=>{
  const item = { ...req.body, id: req.body?.id ?? crypto.randomUUID() };
  const saved = putCollection(req.params.name, item);
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'UPSERT', entity:req.params.name, entityId:saved.id, detail:`Upsert ${req.params.name}`, ip:req.ip });
  res.json({ item: saved });
}));

r.delete('/collection/:name/:id', requireRole('Owner','Operations'), asyncHandler(async (req,res)=>{
  deleteCollection(req.params.name, req.params.id);
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'DELETE', entity:req.params.name, entityId:req.params.id, detail:`Delete ${req.params.name}`, ip:req.ip });
  res.json({ ok:true });
}));

r.put('/settings', requireRole('Owner'), asyncHandler(async (req,res)=>{
  setSetting('app_settings', req.body || {});
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'UPDATE', entity:'settings', entityId:'app_settings', detail:'Settings updated', ip:req.ip });
  res.json({ ok:true });
}));

r.get('/audit', requireRole('Owner','Operations'), asyncHandler(async (_req,res)=>{
  res.json({ items: db.prepare('SELECT * FROM audit_logs ORDER BY at DESC LIMIT 500').all() });
}));
export default r;
