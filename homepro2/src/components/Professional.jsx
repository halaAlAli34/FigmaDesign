import { useWindowSize } from '../hooks/useWindowSize'
import workersRoof from '../assets/workers-roof.png'

const Check = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L19 7" stroke="#142257" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
const features = ['Repair and Installation','Plumbing','Maintenance','Budget-friendly','Home Security Services','Eco-friendly solutions']

export default function Professional() {
  const w = useWindowSize()
  const isMobile = w <= 768

  return (
    <section id="about" style={{ background: '#fff', padding: isMobile ? '48px 0' : '72px 0' }}>
       <div style={{position:'absolute',top:0,left:'50%',transform:'translateX(-50%)',width:400,height:10,background:'#142257',clipPath:'polygon(0 0,100% 0,80% 100%,20% 100%)'}}/>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 36 : 56, alignItems: 'center' }}>

          {/* Image first on mobile */}
          {isMobile && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 260, aspectRatio: '1/1.08', background: 'var(--secondary)', clipPath: 'polygon(50% 0%,100% 25%,100% 100%,0% 100%,0% 25%)', overflow: 'hidden' }}>
                <img src={workersRoof} alt="Roofers" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
              </div>
            </div>
          )}

          {/* Text */}
          <div>
            <h2 style={{ fontSize: isMobile ? 26 : 34, fontWeight: 800, color: 'var(--primary)', lineHeight: 1.25, marginBottom: 16 }}>
              Professional for your<br />home services
            </h2>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 24 }}>
              You need help for home care? We are home care professionals focused in the US region. We provide{' '}
              <span style={{  textDecorationStyle: 'dashed', textDecorationColor: 'var(--secondary)' }}>several services that</span>{' '}
              support home services
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '10px 20px', marginBottom: 28 }}>
              {features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Check /><span style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--primary)', borderRadius: 12, padding: '14px 20px', display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ color: 'rgba(255,255,255,.75)', fontSize: 12 }}>We already 24 hours fast services to help you. You can contact us at</span>
              <a href="tel:8886175894" style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>(888) 617-5894</a>
            </div>
          </div>

          {/* Image on desktop (right side) */}
          {!isMobile && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: '100%', maxWidth: 400, aspectRatio: '1/1.08', background: 'var(--secondary)', clipPath: 'polygon(50% 0%,100% 25%,100% 100%,0% 100%,0% 25%)', overflow: 'hidden' }}>
                <img src={workersRoof} alt="Roofers" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
