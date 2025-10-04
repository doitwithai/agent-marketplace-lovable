import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Market from './pages/Market'
import Listing from './pages/Listing'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
import Dashboard from './pages/Dashboard'
import NewListing from './pages/NewListing'
import AdminHome from './pages/admin/AdminHome'
import AdminKyc from './pages/admin/AdminKyc'
import AdminDisputes from './pages/admin/AdminDisputes'
import AdminConfig from './pages/admin/AdminConfig'
import BuyerOrders from './pages/account/BuyerOrders'
import Subscriptions from './pages/account/Subscriptions'

export default function App(){
  return (
    <>
      <header className="header">
        <div className="container flex-between" style={{padding:'16px 0'}}>
          <div style={{fontWeight:600}}>MindStudio Market</div>
          <nav className="nav">
            <Link to="/market">Market</Link>
            <Link to="/dashboard">Builder</Link>
            <Link to="/account/orders">Buyer</Link>
            <Link to="/admin">Admin</Link>
            <Link className="btn secondary" to="/market">Explore</Link>
            <Link className="btn" to="/dashboard">List an Agent</Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{padding:'24px 0'}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/market" element={<Market/>}/>
          <Route path="/listings/:id" element={<Listing/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/orders/:id" element={<Order/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/dashboard/listings/new" element={<NewListing/>}/>
          <Route path="/admin" element={<AdminHome/>}/>
          <Route path="/admin/kyc" element={<AdminKyc/>}/>
          <Route path="/admin/disputes" element={<AdminDisputes/>}/>
          <Route path="/admin/config" element={<AdminConfig/>}/>
          <Route path="/account/orders" element={<BuyerOrders/>}/>
          <Route path="/account/subscriptions" element={<Subscriptions/>}/>
        </Routes>
      </main>

      <footer className="footer">
        <div className="container" style={{padding:'16px 0'}}>
          <div className="text-muted">© {new Date().getFullYear()} MindStudio Market — Demo • Terms • Privacy • AUP</div>
        </div>
      </footer>
    </>
  )
}
