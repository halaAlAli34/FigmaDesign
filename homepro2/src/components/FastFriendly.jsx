import { useWindowSize } from '../hooks/useWindowSize'

// Exact icons matching the screenshot style — small, outlined, on dark bg
const GuaranteeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <path d="M16 3L4 8v7c0 7 5.2 13.5 12 15.4C22.8 28.5 28 22 28 15V8L16 3z" stroke="rgba(255,255,255,.7)" strokeWidth="1.8" fill="none"/>
    <path d="M11 16l3.5 3.5L21 12" stroke="rgba(255,255,255,.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="22" cy="10" r="4" fill="#15b2f5" opacity=".9"/>
    <path d="M20.5 10l1 1 2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const QuotesIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <rect x="3" y="5" width="22" height="17" rx="2" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/>
    <path d="M3 11h22M8 5v6M20 5v6" stroke="rgba(255,255,255,.7)" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M7 16h6M7 19.5h10" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M19 16l2 2-2 2" stroke="rgba(255,255,255,.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const LocalIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <path d="M16 3C11.6 3 8 6.6 8 11c0 6.8 8 18 8 18s8-11.2 8-18c0-4.4-3.6-8-8-8z" stroke="rgba(255,255,255,.7)" strokeWidth="1.8" fill="none"/>
    <circle cx="16" cy="11" r="3" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/>
  </svg>
)
const FastIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="12" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/>
    <path d="M16 9v7l4 4" stroke="rgba(255,255,255,.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 6l1.5 2M22 6l-1.5 2" stroke="rgba(255,255,255,.4)" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)
const FlexibleIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <rect x="3" y="6" width="26" height="22" rx="2" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/>
    <path d="M3 13h26M10 3v6M22 3v6" stroke="rgba(255,255,255,.7)" strokeWidth="1.8" strokeLinecap="round"/>
    <rect x="8" y="17" width="5" height="5" rx="1" fill="rgba(255,255,255,.35)"/>
    <rect x="16" y="17" width="5" height="5" rx="1" fill="rgba(255,255,255,.15)"/>
  </svg>
)
const CommitIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
    <path d="M28 5H4a1 1 0 00-1 1v18a1 1 0 001 1h24a1 1 0 001-1V6a1 1 0 00-1-1z" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/>
    <path d="M3 12h26" stroke="rgba(255,255,255,.7)" strokeWidth="1.8"/>
    <path d="M9 18h6M9 22h12" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="22" cy="21" r="5" fill="#142257" stroke="rgba(255,255,255,.4)" strokeWidth="1"/>
    <path d="M19.5 21l1.5 1.5L24 19" stroke="rgba(255,255,255,.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const features = [
  { Icon: GuaranteeIcon, title: 'Satisfaction Guarantee',  desc: "you don't need to worry about scams or our performance results. our company has been verified and strives for optimal results" },
  { Icon: QuotesIcon,    title: 'Free Quotes',              desc: 'Get personalized cost estimates without any obligation. Experience transparency and peace of mind as you explore our service.' },
  { Icon: LocalIcon,     title: 'Local Professionals',      desc: 'Our services cover the Nationwide, US area, including urban, suburban, and rural locations for both long and short term maintenance' },
  { Icon: FastIcon,      title: 'Fast 24–Hour Service',     desc: 'need fast handling for repairs to drains, leaks or something else? Our experts are available anytime to help you solve the problem' },
  { Icon: FlexibleIcon,  title: 'Flexible Appointments',    desc: 'We offer convenient appointment times that can accommodate your busy schedule, day or night, 7 days a week.' },
  { Icon: CommitIcon,    title: '100% Commitment-Free',     desc: 'You are free to ask us about the problems you are facing. We offer a no-commitment approach to put your mind at ease' },
]

// Notch size
const N = 36

export default function FastFriendly() {
  const w = useWindowSize()
  const isMobile = w <= 768
  const BG = '#0f1d4a'

  return (
    <section style={{ background: '#fff', padding: isMobile ? '0 0 0' : '0' }}>
      {/* Outer wrapper creates the notch effect by layering white bg with clipped dark box */}
      <div style={{ position: 'relative' }}>

        {/* The actual dark card — clipped at all 4 corners */}
        <div style={{
  background: BG,
  maxWidth: '1200px',     // adjust as needed
  margin: isMobile ? '0' : '0 auto',
  position: 'relative',
  overflow: 'visible',
  clipPath: isMobile ? 'none' : `polygon(
    ${N}px 0%,
    calc(100% - ${N}px) 0%,
    100% ${N}px,
    100% calc(100% - ${N}px),
    calc(100% - ${N}px) 100%,
    ${N}px 100%,
    0% calc(100% - ${N}px),
    0% ${N}px
  )`,
  padding: isMobile ? '48px 20px' : '56px 64px',
}}>

          {/* Subtle dot grid */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.04) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none', zIndex: 0 }} />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: 1060, margin: '0 auto' }}>

            {/* ── Top row: heading left / desc right ── */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: isMobile ? 16 : '0 80px',
              alignItems: 'flex-start',
              marginBottom: isMobile ? 36 : 52,
              paddingBottom: isMobile ? 28 : 44,
              borderBottom: '1px solid rgba(255,255,255,.08)',
            }}>
              <h2 style={{
                fontWeight: 800,
                fontSize: isMobile ? 26 : 34,
                color: '#fff',
                lineHeight: 1.25,
                letterSpacing: '-.3px',
              }}>
                Fast, Friendly, and<br />Satisfaction Guarantee
              </h2>
              <p style={{
                fontSize: 14,
                color: 'rgba(255,255,255,.58)',
                lineHeight: 1.8,
                marginTop: isMobile ? 0 : 6,
              }}>
                No matter how big or small your work is, whether it's for the interior or
                exterior of your home, we are ready to serve and help you solve your
                home problems.
              </p>
            </div>

            {/* ── Features: 2 cols, left has 3 rows, right has 2 rows (matches screenshot) ── */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: isMobile ? 28 : '0 80px',
              position: 'relative',
            }}>
             
              {!isMobile && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '-20px',
                  right: '-20px',
                  height: 0,
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  zIndex: 0,
                }} />
              )}

              {/* Left column — 3 features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 28 : 36, position: 'relative', zIndex: 1 }}>
                {features.slice(0, 3).map(({ Icon, title, desc }) => (
                  <FeatureItem key={title} Icon={Icon} title={title} desc={desc} isMobile={isMobile} />
                ))}
              </div>

              {/* Right column — 3 features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 28 : 36, position: 'relative', zIndex: 1 }}>
                {features.slice(3).map(({ Icon, title, desc }) => (
                  <FeatureItem key={title} Icon={Icon} title={title} desc={desc} isMobile={isMobile} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureItem({ Icon, title, desc, isMobile }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      {/* Icon — no box, just the icon directly */}
      <div style={{ flexShrink: 0, marginTop: 2, width: 32, display: 'flex', justifyContent: 'center' }}>
        <Icon />
      </div>
      <div>
        <h4 style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 6, lineHeight: 1.3 }}>{title}</h4>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,.52)', lineHeight: 1.7 }}>{desc}</p>
      </div>
    </div>
  )
}
