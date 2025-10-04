import { useState } from 'react'

export default function Checkout(){
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  async function startCheckout(){
    setLoading(true)
    try{
      // In Vite demo, we don't have a server. This is a placeholder.
      // Option 1: Replace with your own backend endpoint that creates a Stripe Checkout Session.
      // Option 2: Use a Stripe Payment Link and just redirect window.location.href = 'https://buy.stripe.com/test_xxx'
      setResult({ message: 'Client-only demo. Replace with your payment link or backend endpoint.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="mb-2" style={{fontWeight:600}}>Stripe Checkout (Demo)</div>
      <p className="text-muted" style={{fontSize:14}}>This Vite build is client-only. To take payment you can:<br/>• Redirect to a Stripe <b>Payment Link</b>, or<br/>• Call your backend endpoint that creates a Checkout Session.</p>
      <button className="btn" onClick={startCheckout} disabled={loading}>{loading?'Working...':'Create Checkout Session'}</button>
      {result && <pre className="mt-3">{JSON.stringify(result,null,2)}</pre>}
    </div>
  )
}
