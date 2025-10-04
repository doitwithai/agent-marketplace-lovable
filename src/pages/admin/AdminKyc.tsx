export default function AdminKyc(){
  const items = [
    { id:'u1', name:'Atlas AI Studio', type:'business', status:'pending' },
    { id:'u2', name:'Indie Agent Lab', type:'individual', status:'pending' },
  ]
  return (
    <div className="card">
      <div className="mb-2" style={{fontWeight:600}}>KYC Queue</div>
      {items.map(k=> (
        <div key={k.id} className="flex-between card" style={{marginBottom:8}}>
          <div>
            <div style={{fontWeight:600}}>{k.name}</div>
            <div className="text-muted" style={{fontSize:14}}>{k.type} • {k.status}</div>
          </div>
          <div className="flex" style={{gap:8}}>
            <button className="btn secondary">Approve</button>
            <button className="btn">Reject</button>
          </div>
        </div>
      ))}
    </div>
  )
}
