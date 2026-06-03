import { useWindowSize } from '../hooks/useWindowSize'
import workerDoor   from '../assets/worker-door.png'
import workerToilet from '../assets/worker-toilet.png'

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M5 12l5 5L19 7" stroke="#15b2f5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const trustItems = [
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2L3 6v5c0 5.25 3.8 10.15 9 11.5C17.2 21.15 21 16.25 21 11V6l-9-4zm0 10.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="rgba(255,255,255,.7)"/></svg>, label: 'Satisfaction\nGuarantee' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/><path d="M12 7v5l3 3" stroke="rgba(255,255,255,.7)" strokeWidth="1.8" strokeLinecap="round"/></svg>, label: '24H\nAvailability' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/><circle cx="12" cy="9" r="2.5" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/></svg>, label: 'Local US\nProfessional' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/><path d="M3 10h18M8 3v4M16 3v4" stroke="rgba(255,255,255,.7)" strokeWidth="1.8" strokeLinecap="round"/></svg>, label: 'Flexible\nAppointments' },
]

export default function Hero() {
  const w = useWindowSize()
  const isMobile  = w <= 768
  const isTablet  = w > 768 && w <= 1024

  const cardW = isMobile ? 0 : isTablet ? 180 : 230

  return (
    <section style={{ background: '#0e1a45', position: 'relative', overflow: 'hidden' }}>

      {/* ── Main area ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : `${cardW}px 1fr ${cardW}px`,
        minHeight: isMobile ? 'auto' : 420,
        alignItems: 'stretch',
      }}>

        {/* Left worker card */}
        {!isMobile && (
          <div style={{
            position: 'relative',
            borderRadius: '0 18px 18px 0',
            overflow: 'hidden',
            background: '#1a2a5e',
            margin: '16px 0 16px 16px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}>
            <img
              src={workerDoor}
              alt="Technician"
              style={{
                height: isTablet ? 320 : 400,
                width: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
              }}
            />
          </div>
        )}

        {/* Center text */}
        <div style={{
          textAlign: 'center',
          padding: isMobile ? '48px 20px 40px' : '52px 40px 44px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Pills */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
            {['Maintenances', 'Repairs', 'Improvements'].map((t, i) => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {i > 0 && (
                  <span style={{ color: 'rgba(255,255,255,.35)', fontSize: 16, lineHeight: 1 }}>•</span>
                )}
                <span style={{ color: 'rgba(255,255,255,.75)', fontSize: 13, fontWeight: 500, letterSpacing: '.02em' }}>{t}</span>
              </span>
            ))}
          </div>

          {/* Heading */}
          <h1 style={{
            color: '#fff',
            fontWeight: 800,
            fontSize: isMobile ? 30 : isTablet ? 38 : 46,
            lineHeight: 1.18,
            marginBottom: 18,
            letterSpacing: '-.5px',
          }}>
            Need improvement<br />or repair your home?<br />we can help!
          </h1>

          {/* Checks */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginBottom: 28 }}>
            {['Free Quotes', '100% Commitment-Free'].map(t => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,.8)', fontSize: 13, fontWeight: 500 }}>
                <Check />{t}
              </span>
            ))}
          </div>

          {/* CTA — outlined cyan pill with phone icon */}
          <a href="#contact" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            color: '#fff',
            fontWeight: 700,
            fontSize: 15,
            borderRadius: 9999,
            padding: '12px 28px',
            border: '2px solid var(--secondary)',
            textDecoration: 'none',
            transition: 'background .2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(21,178,245,.15)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Call Us Now
            <span style={{
              width: 30, height: 30,
              borderRadius: '50%',
              background: 'var(--secondary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z"/>
              </svg>
            </span>
          </a>
        </div>

        {/* Right worker card */}
        {!isMobile && (
          <div style={{
            position: 'relative',
            borderRadius: '18px 0 0 18px',
            overflow: 'hidden',
            background: '#1a2a5e',
            margin: '16px 16px 16px 0',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}>
            <img
              src={workerToilet}
              alt="Technician"
              style={{
                height: isTablet ? 320 : 400,
                width: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
              }}
            />
          </div>
        )}
      </div>

      {/* ── Trust bar ── */}
      <div style={{ background: 'rgba(0,0,0,.25)', borderTop: '1px solid rgba(255,255,255,.06)' }}>
        <div style={{
          maxWidth: 1160, margin: '0 auto',
          padding: isMobile ? '14px 20px' : '16px 20px',
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: isMobile ? '14px 24px' : '0 56px',
        }}>
          {trustItems.map(({ icon, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {icon}
              <span style={{
                color: 'rgba(255,255,255,.85)',
                fontSize: 11,
                fontWeight: 600,
                whiteSpace: 'pre-line',
                lineHeight: 1.4,
                textAlign: 'left',
              }}>{label}</span>
               <div style={{position:'absolute',bottom:0,left:'0%',transform:'translateX(-50%)',width:800,height:15,background:'#fff',clipPath:'polygon(0 0,100% 0,80% 100%,20% 100%)'}}/>
                <div style={{position:'absolute',bottom:0,left:'100%',transform:'translateX(-50%)',width:800,height:15,background:'#fff',clipPath:'polygon(0 0,100% 0,80% 100%,20% 100%)'}}/>     
            </div>
            
          ))}
        </div>
      </div>
    </section>
  )
}
