import { useParams, Link } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { useMemo, useState } from 'react'
import { redact } from '@/lib/redact'

export default function Listing(){
  const { id } = useParams()
  const { listings } = useStore()
  const l = useMemo(()=> listings.find(x=>x.id===id) || listings[0], [id, listings])
  const [mode, setMode] = useState<'one'|'sub'|'escrow'>('one')
  const [chat, setChat] = useState<string[]>(['Buyer: Can you integrate HubSpot?','Builder: Yes, included in Pro.'])
  const [msg, setMsg] = useState('')

  return (
    <div className="grid" style={{gap:16, gridTemplateColumns:'2fr 1fr'}}>
      <div className="grid" style={{gap:16}}>
        <div className="card">
          <h2 style={{fontSize:24, fontWeight:600}}>{l.title}</h2>
          <div className="text-muted">{l.desc}</div>
          <div className="text-muted" style={{fontSize:14}}>Category: {l.category}</div>
        </div>
        <div className="card">
          <div className="mb-2" style={{fontWeight:600}}>Ask the seller (PII redacted)</div>
          <div className="card" style={{background:'#f9fafb', maxHeight:180, overflow:'auto', marginBottom:8}}>
            {chat.map((c,i)=>(<div key={i} style={{fontSize:14, marginBottom:6}}>{c}</div>))}
          </div>
          <div className="flex" style={{gap:8}}>
            <input className="input" placeholder="Type a message" value={msg} onChange={e=>setMsg(e.target.value)} />
            <button className="btn" onClick={()=>{ setChat([...chat, 'You: '+redact(msg)]); setMsg('') }}>Send</button>
          </div>
          <div className="text-muted" style={{fontSize:12, marginTop:6}}>Emails/phones/links are redacted to keep transactions on‑platform.</div>
        </div>
      </div>
      <div className="grid" style={{gap:16}}>
        <div className="card">
          <div className="mb-2" style={{fontWeight:600}}>Pricing</div>
          <label className="flex-between card"><span>One‑time</span><input type="radio" name="mode" checked={mode==='one'} onChange={()=>setMode('one')} /></label>
          {l.sub ? <label className="flex-between card"><span>Subscription</span><input type="radio" name="mode" checked={mode==='sub'} onChange={()=>setMode('sub')} /></label> : null}
          <label className="flex-between card"><span>Service via Escrow</span><input type="radio" name="mode" checked={mode==='escrow'} onChange={()=>setMode('escrow')} /></label>
          <Link className="btn" to="/checkout" style={{width:'100%', marginTop:8}}>Checkout</Link>
          <div className="text-muted" style={{fontSize:12}}>Commission & net to builder shown on confirmation.</div>
        </div>
        <div className="card" style={{fontSize:14}}>
          <div>✅ Escrow & disputes</div>
          <div>✅ Anti‑circumvention terms</div>
          <div>✅ License included (IP retained by builder)</div>
        </div>
      </div>
    </div>
  )
}
