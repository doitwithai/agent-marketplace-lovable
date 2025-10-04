import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="grid grid-2" style={{alignItems:'center'}}>
      <div>
        <h1 style={{fontSize:36, fontWeight:700}}>A trusted marketplace for MindStudio agents</h1>
        <p className="text-muted">Buy ready-made agents or hire verified builders. Escrow, subscriptions, and payouts (demo).</p>
        <div className="flex" style={{gap:12, margin:'16px 0'}}>
          <Link className="btn" to="/market">Explore Agents</Link>
          <Link className="btn secondary" to="/dashboard">Become a Builder</Link>
        </div>
        <div className="flex" style={{gap:16}}><span>✅ Escrow & Disputes</span><span>✅ Verified Builders</span><span>✅ Payouts</span></div>
      </div>
      <div className="card" style={{height:260}}>Hero image / promo</div>
    </div>
  )
}
