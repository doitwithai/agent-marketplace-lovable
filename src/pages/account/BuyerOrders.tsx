export default function BuyerOrders(){
  const orders = [
    { id:'o1', title:'Support Triage Bot', date:'2025-09-10', status:'completed', gross:129.00 },
    { id:'o2', title:'Custom Agent Build', date:'2025-10-01', status:'escrowed', gross:3990.00 },
  ]
  return (
    <div className="card">
      <div className="mb-2" style={{fontWeight:600}}>My Orders</div>
      {orders.map(o=> (
        <div key={o.id} className="flex-between card" style={{marginBottom:8}}>
          <div>
            <div style={{fontWeight:600}}>{o.title}</div>
            <div className="text-muted" style={{fontSize:12}}>{o.date} • {o.status}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontWeight:600}}>${o.gross.toFixed(2)}</div>
            {o.status==='escrowed' && <button className="btn secondary" style={{marginTop:6}}>Accept & Release</button>}
          </div>
        </div>
      ))}
    </div>
  )
}
