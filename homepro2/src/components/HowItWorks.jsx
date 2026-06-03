import { useWindowSize } from '../hooks/useWindowSize'
import workerSmile from '../assets/worker-smile.png'

const steps = [
  {num:'1.',title:'Call us\nanytime 24/7',   desc:'You can contact us directly, we will quickly put you in touch with our home care professionals who are ready anytime'},
  {num:'2.',title:'Schedule\nService',        desc:'After connecting your call, our home care experts will answer your questions and provide flexible appointment times'},
  {num:'3.',title:'Your request\nis complated',desc:'Once your technician arrives, he will diagnose the problem and provide an estimate. If you decide to continue, the technician will get to work'},
]

export default function HowItWorks() {
  const w = useWindowSize()
  const isMobile = w <= 900

  return (
    <section id="how-it-works" style={{ background:'#fff', padding: isMobile ? '48px 0' : '80px 0' }}>
      <div style={{ maxWidth:1160, margin:'0 auto', padding:'0 20px' }}>
        <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 40 : 64, alignItems:'center' }}>

          {/* Image */}
          <div style={{ position:'relative', maxWidth: isMobile ? 340 : '100%', margin: isMobile ? '0 auto' : 0, width:'100%' }}>
            <div style={{ borderRadius:28, overflow:'hidden', background:'var(--surface)', aspectRatio:'3/3.6' }}>
              <img src={workerSmile} alt="Technician" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top' }}/>
            </div>
            <div style={{ position:'absolute', bottom:20, right: isMobile ? 8 : -8, background:'#fff', borderRadius:12, padding:'10px 14px', boxShadow:'0 8px 32px rgba(20,34,87,.15)', display:'flex', alignItems:'center', gap:10 }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="M20 2L23.5 10.5L33 12L26.5 18.5L28.2 28L20 23.5L11.8 28L13.5 18.5L7 12L16.5 10.5Z" fill="#15b2f5"/><path d="M14 20l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <div>
                <p style={{ fontSize:13,fontWeight:700,color:'var(--primary)' }}>Verified Pro</p>
                <p style={{ fontSize:11,color:'var(--muted)' }}>Licensed & Insured</p>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div>
            <h2 style={{ fontWeight:800, fontSize: isMobile ? 26 : 34, color:'var(--foreground)', marginBottom:32 }}>
              How HomePro<br/>works?
            </h2>
            {steps.map((step,i) => (
              <div key={step.num} style={{ display:'flex', gap:20, position:'relative', paddingBottom: i<2 ? 28 : 0 }}>
                {i<2 && <div style={{ position:'absolute',left:20,top:42,bottom:0,width:2,background:'linear-gradient(to bottom,#e5e7eb,transparent)' }}/>}
                <div style={{ flexShrink:0,width:42,display:'flex',justifyContent:'center' }}>
                  <span style={{ fontSize:38,fontWeight:800,color:i===0?'var(--primary)':'var(--primary-muted)',lineHeight:1 }}>{step.num}</span>
                </div>
                <div style={{ paddingTop:4 }}>
                  <h4 style={{ fontWeight:700,fontSize:15,color:'var(--foreground)',marginBottom:6,whiteSpace:'pre-line',lineHeight:1.35 }}>{step.title}</h4>
                  <p style={{ fontSize:13,color:'var(--muted)',lineHeight:1.7 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
