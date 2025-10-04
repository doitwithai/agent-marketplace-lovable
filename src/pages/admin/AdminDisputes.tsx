export default function AdminDisputes(){
  const disputes = [{ id:'d1', order:'o2', reason:'Scope not met', status:'open' }]
  return (
    <div className="card">
      <div className="mb-2" style={{fontWeight:600}}>Disputes</div>
      {disputes.map(d=> (
        <div key={d.id} className="flex-between card" style={{marginBottom:8}}>
          <div>
            <div style={{fontWeight:600}}>Order {d.order}</div>
            <div className="text-muted" style={{fontSize:14}}>{d.reason} • {d.status}</div>
          </div>
          <div className="flex" style={{gap:8}}>
            <button className="btn secondary">Refund</button>
            <button className="btn">Release</button>
          </div>
        </div>
      ))}
    </div>
  )
}
