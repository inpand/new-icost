import './base.css'
import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Link, useLocation} from 'react-router-dom'
import Site72 from './Site72'
import {pages} from './Content72'

function Estimator() {
  return <main className="page tool-page">
    <section className="page-hero"><h1>iCost AI</h1>
      <a href="/estimator.html" target="_blank" rel="noopener">Open in new tab</a> ? <a href="/estimator.html" download>Download standalone tool</a>
    </section>
    <iframe title="iCost AI estimator" src="/estimator.html" style={{width:'100%',height:'85vh',border:0}} />
  </main>
}

function Support({verify = false}) {
  const base = import.meta.env.VITE_PORTAL_URL
  const title = verify ? 'Certificate verification' : 'Member login'
  return <main className="page"><section className="page-hero"><h1>{title}</h1>
    {base && <a className="primary" href={new URL(verify ? '/verify' : '/login',base).href}>{title}</a>}
    <Link className="secondary" to="/contact" state={{category:verify ? 'Certification Enquiry' : 'Membership Support'}}>
      {verify ? 'Request verification' : 'Request member support'}
    </Link>
  </section></main>
}

const routes = {
  ...pages,
  '/icostai': {Page:Estimator,title:'iCost AI',parent:'/ecosystem'},
  '/login': {Page:Support,title:'Member Login'},
  '/verify': {Page:() => <Support verify />,title:'Certificate Verification',parent:'/services'}
}

function App() {
  const location = useLocation()
  const page = routes[location.pathname.replace(/\/+$/, '') || '/']
  return page ? <Site72 page={page} location={location}/> : <main>Page not found. <Link to="/">Home</Link></main>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
