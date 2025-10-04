export default function Subscriptions(){
  const subs = [{ id:'s1', title:'Sales Email Writer', renews:'2025-11-01', amount:29.00, status:'active' }]
  return (
    <div className="card">
      <div className="mb-2" style={{fontWeight:600}}>Subscriptions</div>
      {subs.map(s=> (
        <div key={s.id} className="flex-between card" style={{marginBottom:8}}>
          <div>
            <div style={{fontWeight:600}}>{s.title}</div>
            <div className="text-muted" style={{fontSize:12}}>Renews {s.renews}</div>
          </div>
          <div className="flex" style={{gap:12, alignItems:'center'}}>
            <div>${s.amount.toFixed(2)}/mo</div>
            <button className="btn secondary">Manage</button>
          </div>
        </div>
      ))}
    </div>
  )
}
