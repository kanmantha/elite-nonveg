import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';
import Modal from '../../components/ui/Modal';
import { InputField, SelectField } from '../../components/ui/Fields';
import StatusBadge from '../../components/ui/StatusBadge';

const BLANK = { date:'', product:'', qty:0, reason:'', by:'', status:'Approved' };
export default function AdminStockAdjustmentsPage(){
  const {state,dispatch}=useStore(); const notify=useToast(); const [editing,setEditing]=useState(null);
  const rows=state.stockAdjustments||[]; const canEdit=state.adminRole!=='Growth';
  const save=(e)=>{ e.preventDefault(); if(!canEdit) return notify('No permission'); const id=editing.id||`ADJ-${1000+rows.length+1}`; const qty=Number(editing.qty)||0; const item={...editing,id,qty,by:editing.by||state.adminRole};
    dispatch({type:'UPSERT',collection:'stockAdjustments',item,auditDetail:`Stock adjustment ${id} saved`});
    if(item.status==='Approved'){ const p=state.products.find(x=>x.name===item.product); if(p){ const stock=Math.max(0,p.stock+qty); dispatch({type:'UPSERT',collection:'products',item:{...p,stock},audit:false}); dispatch({type:'UPSERT',collection:'inventoryLedger',item:{id:Date.now()+Math.random(),date:item.date,product:p.name,type:'Adjustment',qty,ref:id,by:item.by,balance:stock},audit:false}); }}
    notify('Stock adjustment saved'); setEditing(null);
  };
  return <div>
    <div className="ad-page-head"><div><div className="eyebrow">Products & Stock</div><h1 className="ad-page-title">Stock Adjustments</h1><p className="muted">Record damage, spoilage, corrections and manual stock adjustments with ledger posting.</p></div>{canEdit && <button className="btn" onClick={()=>setEditing({...BLANK,date:new Date().toISOString().slice(0,10),by:state.adminRole})}><Plus size={15}/> New adjustment</button>}</div>
    <section className="panel ad-panel"><div className="table-wrap"><table className="table"><thead><tr><th>Adjustment</th><th>Product</th><th>Date</th><th>Qty</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>
      {rows.map(r=> <tr key={r.id}><td><b>{r.id}</b><div className="subtle">{r.by}</div></td><td>{r.product}</td><td>{r.date}</td><td style={{color:r.qty<0?'#c62828':'#2e7d32',fontWeight:700}}>{r.qty>0?`+${r.qty}`:r.qty}</td><td>{r.reason}</td><td><StatusBadge value={r.status}/></td><td>{canEdit && <button className="btn btn-sm btn-outline" onClick={()=>setEditing({...r})}>Edit</button>}</td></tr>)}
    </tbody></table></div></section>
    <Modal open={!!editing} title={editing?.id?'Edit adjustment':'New stock adjustment'} onClose={()=>setEditing(null)} footer={<><button className="btn btn-outline" onClick={()=>setEditing(null)}>Cancel</button><button className="btn" form="adj-form" type="submit">Save</button></>}>
      {editing && <form id="adj-form" className="ad-form-grid" onSubmit={save}>
        <InputField label="Date" type="date" value={editing.date} onChange={(e)=>setEditing({...editing,date:e.target.value})} />
        <SelectField label="Product" value={editing.product} onChange={(e)=>setEditing({...editing,product:e.target.value})} options={['',...state.products.map(p=>p.name)]} />
        <InputField label="Qty (+/-)" type="number" value={editing.qty} onChange={(e)=>setEditing({...editing,qty:e.target.value})} />
        <SelectField label="Status" value={editing.status} onChange={(e)=>setEditing({...editing,status:e.target.value})} options={['Draft','Approved','Rejected']} />
        <InputField label="Reason" className="span-2" value={editing.reason} onChange={(e)=>setEditing({...editing,reason:e.target.value})} />
        <InputField label="By" value={editing.by} onChange={(e)=>setEditing({...editing,by:e.target.value})} />
      </form>}
    </Modal>
  </div>;
}
