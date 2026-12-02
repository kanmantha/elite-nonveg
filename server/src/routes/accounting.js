import { Router } from 'express';
import { db, audit } from '../db/index.js';
import { authRequired, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';

const r = Router();
r.use(authRequired);

r.get('/pnl', requireRole('Owner','Operations'), asyncHandler(async (req,res)=>{
  const from = req.query.from || '0000-00-00';
  const to = req.query.to || '9999-99-99';
  const rows = db.prepare(`SELECT account, SUM(debit) debit, SUM(credit) credit FROM accounting_entries WHERE substr(at,1,10)>=? AND substr(at,1,10)<=? GROUP BY account`).all(from,to);
  const income = rows.filter(r=>r.account.startsWith('Income')).reduce((s,r)=>s+r.credit-r.debit,0);
  const expense = rows.filter(r=>r.account.startsWith('Expense')).reduce((s,r)=>s+r.debit-r.credit,0);
  res.json({ from,to,income,expense,profit:income-expense,rows });
}));

r.post('/entries', requireRole('Owner'), asyncHandler(async (req,res)=>{
  const { type, account, debit=0, credit=0, refType, refId, memo } = req.body || {};
  const id = crypto.randomUUID(); const at = new Date().toISOString();
  db.prepare(`INSERT INTO accounting_entries(id,at,type,account,debit,credit,ref_type,ref_id,memo,actor) VALUES (?,?,?,?,?,?,?,?,?,?)`)
    .run(id,at,type||'Manual',account,Number(debit),Number(credit),refType||'',refId||'',memo||'',req.user.name);
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'CREATE', entity:'accounting_entry', entityId:id, detail:`${account} dr ${debit} cr ${credit}`, ip:req.ip });
  res.json({ ok:true, id });
}));

r.get('/entries', requireRole('Owner','Operations'), asyncHandler(async (_req,res)=>{
  res.json({ items: db.prepare('SELECT * FROM accounting_entries ORDER BY at DESC LIMIT 500').all() });
}));
export default r;
