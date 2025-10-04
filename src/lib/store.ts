import { create } from 'zustand'

export type Listing = {
  id: string
  type: 'agent' | 'service'
  title: string
  desc: string
  price: number
  sub?: number | null
  category: string
  rating: number
  reviews: number
}

type State = {
  listings: Listing[]
}
export const useStore = create<State>(()=>({
  listings: [
    { id:'l1', type:'agent', title:'Sales Email Writer', desc:'Generates tailored outbound sequences.', price:99, sub:29, rating:4.8, reviews:186, category:'Sales' },
    { id:'l2', type:'service', title:'Custom Agent Build', desc:'2-week sprint with integrations.', price:3990, sub:null, rating:4.9, reviews:73, category:'Custom' },
    { id:'l3', type:'agent', title:'Support Triage Bot', desc:'Classifies and drafts replies.', price:129, sub:19, rating:4.6, reviews:52, category:'Support' },
  ]
}))
