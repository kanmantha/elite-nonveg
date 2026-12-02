import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';
import { money } from '../../utils/format';

const BLANK = { orderId:'', customer:'', date:'', amount:0, mode:'UPI', reason:'', status:'Pending' };
export default function AdminRefundsPage(){
  const {state,dispatch}=useStore(); const notify=useToast(); const [editing,setEditing]=useState(null);
  const rows=state.refunds||[]; const canEdit=state.adminRole!=='Growth';
  const save=(e)=>{ e.preventDefault(); if(!canEdit) return notify('No permission'); const item={...editing,id:editing.id||`RF-${1000+rows.length+1}`,amount:Number(editing.amount)||0}; dispatch({type:'UPSERT',collection:'refunds',item,auditDetail:`Refund ${item.id} saved`}); if(item.orderId){ const o=state.orders.find(x=>x.id===item.orderId); if(o && item.status==='Processed') dispatch({type:'UPDATE_ORDER',id:o.id,patch:{payment:`Refunded · ${item.mode}`}}); } notify('Refund saved'); setEditing(null); };
  return <div>
    <div className="ad-page-head"><div><div className="eyebrow">Finance</div><h1 className="ad-page-title">Refunds</h1><p className="muted">Track customer refunds and cancellation settlements.</p></div>{canEdit && <button className="btn" onClick={()=>setEditing({...BLANK,date:new Date().toISOString().slice(0,10)})}><Plus size={15}/> New refund</button>}</div>
    <div className="ad-stat-grid"><article className="ad-stat-card"><span className="muted">Total refunded</span><strong>{money(rows.filter(r=>r.status==='Processed').reduce((s,r)=>s+r.amount,0))}</strong><span className="badge badge-green">Processed</span></article><article className="ad-stat-card"><span className="muted">Pending</span><strong>{money(rows.filter(r=>r.status!=='Processed').reduce((s,r)=>s+r.amount,0))}</strong><span className="badge badge-amber">Open</span></article></div>
    <section className="panel ad-panel"><div className="table-wrap"><table className="table"><thead><tr><th>Refund</th><th>Order/Customer</th><th>Date</th><th>Mode</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
      {rows.map(r=> <tr key={r.id}><td><b>{r.id}</b><div className="subtle">{r.reason}</div></td><td>{r.orderId}<div className="subtle">{r.customer}</div></td><td>{r.date}</td><td>{r.mode}</td><td>{money(r.amount)}</td><td><StatusBadge value={r.status}/></td><td>{canEdit && <button className="btn btn-sm btn-outline" onClick={()=>setEditing({...r})}>Edit</button>}</td></tr>)}
    </tbody></table></div></section>
    <Modal open={!!editing} title={editing?.id?'Edit refund':'New refund'} onClose={()=>setEditing(null)} footer={<><button className="btn btn-outline" onClick={()=>setEditing(null)}>Cancel</button><button className="btn" form="rf-form" type="submit">Save</button></>}>
      {editing && <form id="rf-form" className="ad-form-grid" onSubmit={save}>
        <SelectField label="Order" value={editing.orderId} onChange={(e)=>{const o=state.orders.find(x=>x.id===e.target.value); setEditing({...editing,orderId:e.target.value,customer:o?.customer||editing.customer,amount:o?.total||editing.amount});}} options={['',...state.orders.map(o=>o.id)]} />
        <InputField label="Customer" value={editing.customer} onChange={(e)=>setEditing({...editing,customer:e.target.value})} />
        <InputField label="Date" type="date" value={editing.date} onChange={(e)=>setEditing({...editing,date:e.target.value})} />
        <InputField label="Amount" type="number" value={editing.amount} onChange={(e)=>setEditing({...editing,amount:e.target.value})} />
        <SelectField label="Mode" value={editing.mode} onChange={(e)=>setEditing({...editing,mode:e.target.value})} options={['UPI','Bank','Card','Wallet','Cash']} />
        <SelectField label="Status" value={editing.status} onChange={(e)=>setEditing({...editing,status:e.target.value})} options={['Pending','Processed','Failed','Rejected']} />
        <InputField label="Reason" className="span-2" value={editing.reason} onChange={(e)=>setEditing({...editing,reason:e.target.value})} />
      </form>}
    </Modal>
  </div>;
}
