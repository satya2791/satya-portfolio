import { useEffect, useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { NAV, RESUME, EM } from '../data'
import { useReveal } from '../hooks/useReveal'

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const link = ({ isActive }) => `capitalize hover:text-sky transition-colors ${isActive ? 'act' : ''}`
  const items = NAV.map(([n, to]) => <NavLink key={to} to={to} end className={link}>{n}</NavLink>)
  return (
    <header className="sticky z-20 backdrop-blur bg-navy/80 border-b border-white/10" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between" aria-label="Main">
        <Link to="/" className="font-bold grad">Satya Valli</Link>
        <button className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
        <div className="hidden md:flex gap-6 text-sm">{items}</div>
        <div className="hidden md:flex gap-2 text-sm">
          <a href={RESUME} target="_blank" rel="noopener" className="btn card px-4 py-2 rounded-lg">Resume</a>
          <Link to="/contact" className="btn gbtn px-4 py-2 rounded-lg">Hire me</Link>
        </div>
      </nav>
      {open && <div className="md:hidden flex flex-col px-5 pb-4 gap-3 text-sm">{items}</div>}
    </header>
  )
}

function Footer() {
  return (
    <footer className="text-center text-sm text-white/50 py-8 px-5 border-t border-white/10">
      <p>Frontend developer and CSM student, building thoughtful interfaces and learning how AI fits into the web.</p>
      <p className="mt-2"><a className="hover:text-sky" href={'mailto:' + EM}>{EM}</a></p>
      <p className="mt-2">© 2026 Boddupalli Satya Valli</p>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useReveal(pathname)
  useEffect(() => {
    window.scrollTo(0, 0)
    const n = NAV.find(([, to]) => to === pathname)
    document.title = (n && pathname !== '/' ? n[0] + ' · ' : '') + 'Boddupalli Satya Valli'
  }, [pathname])
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-5 py-12 min-h-[70vh]">
        <div key={pathname} className="view"><Outlet /></div>
      </main>
      <Footer />
    </>
  )
}
