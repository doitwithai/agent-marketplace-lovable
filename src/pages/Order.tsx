import { useParams } from 'react-router-dom'

export default function Order(){
  const { id } = useParams()
  const commissionPct = 12
  const gross = 99
  const commission = +(gross * commissionPct/100).toFixed(2)
  const net = +(gross - commission).toFixed(2)

  return (
    <div className="card">
      <div className="mb-2" style={{fontWeight:600}}>Order #{id}</div>
      <div>Status: paid</div>
      <div>Gross: ${gross.toFixed(2)}</div>
      <div>Commission ({commissionPct}%): -${commission.toFixed(2)}</div>
      <div>Net to builder: ${net.toFixed(2)}</div>
      <div className="text-muted" style={{fontSize:12}}>For services, funds are held in escrow and released after acceptance or 7 days.</div>
    </div>
  )
}
