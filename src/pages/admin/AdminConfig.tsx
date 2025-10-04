import { useState } from 'react'
export default function AdminConfig(){
  const [commission, setCommission] = useState(12)
  const [escrow, setEscrow] = useState(7)
  return (
    <div className="card" style={{maxWidth:400}}>
      <div className="mb-2" style={{fontWeight:600}}>Fees & Policy</div>
      <label>Commission (%)</label>
      <input className="input" type="number" value={commission} onChange={e=>setCommission(parseFloat(e.target.value||'0'))}/>
      <label className="mt-3">Escrow hold (days)</label>
      <input className="input" type="number" value={escrow} onChange={e=>setEscrow(parseFloat(e.target.value||'0'))}/>
      <button className="btn" style={{width:'100%', marginTop:12}}>Save</button>
      <div className="text-muted" style={{fontSize:12, marginTop:6}}>These map to a `fees_config` table in the full build.</div>
    </div>
  )
}
