import { Link } from 'react-router-dom'
export default function AdminHome(){
  return (
    <div className="grid grid-3">
      <div className="card">
        <div className="mb-2" style={{fontWeight:600}}>KYC Queue</div>
        <div className="text-muted">2 pending</div>
        <Link className="btn" to="/admin/kyc" style={{marginTop:12, display:'inline-block'}}>Open</Link>
      </div>
      <div className="card">
        <div className="mb-2" style={{fontWeight:600}}>Disputes</div>
        <div className="text-muted">1 open</div>
        <Link className="btn" to="/admin/disputes" style={{marginTop:12, display:'inline-block'}}>Open</Link>
      </div>
      <div className="card">
        <div className="mb-2" style={{fontWeight:600}}>Fees & Policy</div>
        <div className="text-muted">Commission 12%, Escrow 7 days</div>
        <Link className="btn" to="/admin/config" style={{marginTop:12, display:'inline-block'}}>Open</Link>
      </div>
    </div>
  )
}
