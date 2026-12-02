import { Router } from 'express';
import { audit, db } from '../db/index.js';
import { authRequired, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';
import { sendEmail, sendSms, sendWhatsApp } from '../services/notifications.js';
import { createMockPaymentOrder, verifyRazorpaySignature } from '../services/payments.js';

const r = Router();

r.post('/payments/create-order', authRequired, asyncHandler(async (req,res)=>{
  const { amount, receipt } = req.body || {};
  const order = createMockPaymentOrder({ amount: Math.round(Number(amount||0)*100), receipt });
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'PAYMENT_ORDER', entity:'payment', entityId:order.id, detail:`${amount}`, ip:req.ip });
  res.json(order);
}));

r.post('/payments/verify', authRequired, asyncHandler(async (req,res)=>{
  const ok = verifyRazorpaySignature(req.body || {});
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'PAYMENT_VERIFY', entity:'payment', entityId:req.body?.paymentId||'', detail: ok?'verified':'failed', ip:req.ip });
  res.json({ ok });
}));

r.post('/payments/webhook', asyncHandler(async (req,res)=>{
  db.prepare('INSERT INTO integration_events(id,provider,event_type,payload,status,created_at) VALUES (?,?,?,?,?,?)')
    .run(crypto.randomUUID(),'razorpay',req.body?.event||'unknown',JSON.stringify(req.body||{}),'received',new Date().toISOString());
  res.json({ ok:true });
}));

r.post('/notify/email', authRequired, requireRole('Owner','Operations','Growth'), asyncHandler(async (req,res)=>{
  const result = await sendEmail(req.body||{});
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'NOTIFY_EMAIL', entity:'notification', entityId:req.body?.to||'', detail:req.body?.subject||'', ip:req.ip });
  res.json({ ok:true, result });
}));

r.post('/notify/whatsapp', authRequired, requireRole('Owner','Operations','Growth'), asyncHandler(async (req,res)=>{
  const result = await sendWhatsApp(req.body||{});
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'NOTIFY_WHATSAPP', entity:'notification', entityId:req.body?.to||'', detail:'WhatsApp', ip:req.ip });
  res.json({ ok:true, result });
}));

r.post('/notify/sms', authRequired, requireRole('Owner','Operations','Growth'), asyncHandler(async (req,res)=>{
  const result = await sendSms(req.body||{});
  audit({ actorId:req.user.sub, actorName:req.user.name, action:'NOTIFY_SMS', entity:'notification', entityId:req.body?.to||'', detail:'SMS', ip:req.ip });
  res.json({ ok:true, result });
}));
export default r;
