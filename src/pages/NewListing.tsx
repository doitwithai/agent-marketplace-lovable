import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function NewListing(){
  const [title, setTitle] = useState('')
  const [type, setType] = useState<'agent'|'service'>('agent')
  const [price, setPrice] = useState(99)

  return (
    <div className="card" style={{maxWidth:640}}>
      <div className="mb-2" style={{fontWeight:600}}>New Listing</div>
      <label>Title</label>
      <input className="input" placeholder="Agent title" value={title} onChange={e=>setTitle(e.target.value)} />
      <label className="mt-3">Type</label>
      <select className="input" value={type} onChange={e=>setType(e.target.value as any)}>
        <option value="agent">Agent</option>
        <option value="service">Service</option>
      </select>
      <label className="mt-3">Price (USD)</label>
      <input className="input" type="number" value={price} onChange={e=>setPrice(+e.target.value||0)} />
      <div className="flex-between mt-3">
        <span className="text-muted" style={{fontSize:14}}>Media uploads, tags, categories…</span>
        <Link className="btn" to="/dashboard">Create</Link>
      </div>
    </div>
  )
}
