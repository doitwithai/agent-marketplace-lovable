import { Link } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { useMemo, useState } from 'react'

export default function Market(){
  const { listings } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')

  const data = useMemo(()=> listings.filter(l => 
    (cat==='all' || l.category===cat) &&
    (l.title.toLowerCase().includes(q.toLowerCase()) || l.desc.toLowerCase().includes(q.toLowerCase()))
  ), [q, cat, listings])

  return (
    <div className="grid" style={{gap:16}}>
      <div className="card">
        <div className="grid grid-2" style={{gap:12}}>
          <input className="input" placeholder="Search agents & services" value={q} onChange={e=>setQ(e.target.value)} />
          <select className="input" value={cat} onChange={e=>setCat(e.target.value)}>
            <option value="all">All</option>
            <option>Sales</option>
            <option>Support</option>
            <option>Custom</option>
          </select>
        </div>
      </div>
      <div className="grid grid-3">
        {data.map(l => (
          <div key={l.id} className="card">
            <div className="flex-between mb-2"><div style={{fontWeight:600}}>{l.title}</div><span className="badge">{l.type}</span></div>
            <div className="text-muted mb-3" style={{fontSize:14}}>{l.desc}</div>
            <div className="flex-between">
              <div style={{fontWeight:600}}>${l.price.toFixed(2)} {l.sub ? <span className="text-muted" style={{fontSize:13}}> or ${l.sub}/mo</span> : null}</div>
              <Link className="btn" to={`/listings/${l.id}`}>View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
