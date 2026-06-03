import { useState } from 'react'
import { useWindowSize } from '../hooks/useWindowSize'

const HomeIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V10.5Z" fill="#15b2f5" stroke="#15b2f5" strokeWidth="1"/></svg>
const MenuIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
const CloseIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>

const links = [
  { label: 'About Us', href: '#about'    },
  { label: 'Services',  href: '#services' },
  { label: 'Our Blog',  href: '#blog'     },
  { label: 'Contact',   href: '#cta'  },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const w = useWindowSize()
  const isMobile = w <= 768

  return (
    <>
      <header style={{ background: 'var(--primary)', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 16px rgba(0,0,0,.25)' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <HomeIcon />
            <span style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>HomePro</span>
          </a>

          {/* Desktop nav */}
          {!isMobile && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
              {links.map(l => (
                <a key={l.label} href={l.href} style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,.85)' }}>{l.label}</a>
              ))}
            </nav>
          )}

          {/* Desktop badge */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff4d4d', display: 'inline-block' }} />
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>24 Hour Services</span>
            </div>
          )}

          {/* Mobile burger */}
          {isMobile && (
            <button onClick={() => setOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center' }}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile menu */}
      {isMobile && open && (
        <div style={{ background: 'var(--primary-accent)', position: 'sticky', top: 64, zIndex: 99, borderTop: '1px solid rgba(255,255,255,.1)' }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              style={{ display: 'block', color: '#fff', fontWeight: 600, fontSize: 16, padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
              {l.label}
            </a>
          ))}
          <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff4d4d', display: 'inline-block' }} />
            <span style={{ color: 'rgba(255,255,255,.65)', fontSize: 13, fontWeight: 600 }}>24 Hour Services</span>
          </div>
        </div>
      )}
    </>
  )
}
