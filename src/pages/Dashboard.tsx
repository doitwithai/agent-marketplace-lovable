import { Link } from 'react-router-dom'

export default function Dashboard(){
  return (
    <div className="grid" style={{gap:16, gridTemplateColumns:'2fr 1fr'}}>
      <div className="card">
        <div className="mb-2" style={{fontWeight:600}}>My Listings</div>
        <div className="card">Sales Email Writer — $99 (or $29/mo)</div>
        <div className="card">Support Triage Bot — $129 (or $19/mo)</div>
        <Link className="btn" to="/dashboard/listings/new" style={{marginTop:12, display:'inline-block'}}>New Listing</Link>
      </div>
      <div className="card">
        <div className="mb-2" style={{fontWeight:600}}>Earnings & Payouts</div>
        <div>Gross: $542.10</div>
        <div>Commission: -$65.05</div>
        <div>Net (lifetime): $477.05</div>
        <div>Pending (escrow): $89.00</div>
        <button className="btn" style={{width:'100%', marginTop:8}}>Withdraw (requires KYC)</button>
      </div>
    </div>
  )
}
