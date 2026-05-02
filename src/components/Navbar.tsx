import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/post-property', label: 'Post Property' },
  { to: '/admin', label: 'Admin' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050814cc] backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-semibold text-mig-white">MIG <span className="text-mig-gold">Real Estate</span></Link>
        <button onClick={() => setOpen(!open)} className="md:hidden text-mig-white">{open ? <X /> : <Menu />}</button>
        <div className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm ${isActive ? 'text-mig-gold' : 'text-mig-muted hover:text-mig-white'}`}>
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/10 px-4 py-3 md:hidden">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="block py-2 text-mig-muted hover:text-mig-white">
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
