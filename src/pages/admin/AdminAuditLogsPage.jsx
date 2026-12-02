import { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { useStore } from '../../app/StoreContext';
import { useToast } from '../../app/ToastContext';

export default function AdminAuditLogsPage(){
  const {state}=useStore(); const notify=useToast(); const [q,setQ]=useState('');
  const rows=useMemo(()=>{ const t=q.toLowerCase(); return [...(state.auditLogs||[])].filter(r=>!q||`${r.at} ${r.actor} ${r.action} ${r.entity} ${r.ref} ${r.detail}`.toLowerCase().includes(t)); },[state.auditLogs,q]);
  const exportCsv=()=>{ const h='at,actor,action,entity,ref,detail\n'; const b=rows.map(r=>[r.at,r.actor,r.action,r.entity,r.ref,(r.detail||'').replace(/,/g,' ')].join(',')).join('\n'); const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([h+b],{type:'text/csv'})); a.download='audit-logs.csv'; a.click(); URL.revokeObjectURL(a.href); notify('Audit log exported'); };
  return <div>
    <div className="ad-page-head"><div><div className="eyebrow">Administration</div><h1 className="ad-page-title">Audit Logs</h1><p className="muted">Trace who changed what across ERP collections.</p></div><button className="btn btn-outline btn-sm" onClick={exportCsv}><Download size={14}/> Export</button></div>
    <div className="ad-toolbar"><label className="ad-search"><Search size={15}/><input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search actor, action, entity, ref"/></label></div>
    <section className="panel ad-panel"><div className="table-wrap"><table className="table"><thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Entity</th><th>Ref</th><th>Detail</th></tr></thead><tbody>
      {rows.map(r=> <tr key={r.id}><td>{String(r.at).replace('T',' ').slice(0,19)}</td><td>{r.actor}</td><td><span className="badge">{r.action}</span></td><td>{r.entity}</td><td>{r.ref}</td><td>{r.detail}</td></tr>)}
      {rows.length===0 && <tr><td colSpan="6" className="subtle">No audit logs.</td></tr>}
    </tbody></table></div></section>
  </div>;
}
