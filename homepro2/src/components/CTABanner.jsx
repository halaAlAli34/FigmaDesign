import { useWindowSize } from '../hooks/useWindowSize'
const PhoneIco = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z"/></svg>
const Check = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L19 7" stroke="rgba(255,255,255,.7)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>

export default function CTABanner() {
  const w = useWindowSize()
  const isMobile = w <= 768
  return (
    <section
  id="cta"
  style={{
    background:'var(--primary)',
    position:'relative',
    overflow:'hidden',
    minHeight:isMobile?'auto':220
  }}
>
      <div style={{position:'absolute',top:0,left:'25%',transform:'translateX(-50%)',width:400,height:25,background:'#fff',clipPath:'polygon(0 0,100% 0,80% 100%,20% 100%)'}}/>
      <div style={{maxWidth:1160,margin:'0 auto',padding:isMobile?'56px 20px 48px':'64px 20px 52px',display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:32,alignItems:'center',position:'relative',zIndex:1}}>
        <div>
          <h2 style={{fontWeight:800,fontSize:isMobile?24:36,color:'#fff',lineHeight:1.25,marginBottom:16}}>
            Already to improve<br/>or repair your home?<br/>Let's Talk!
          </h2>
          <div style={{display:'flex',gap:20,marginBottom:24,flexWrap:'wrap'}}>
            {['Free Quotes','100% Commitment-Free'].map(t=>(
              <span key={t} style={{display:'flex',alignItems:'center',gap:6,fontSize:13,color:'rgba(255,255,255,.75)',fontWeight:600}}><Check/>{t}</span>
            ))}
          </div>
          <a href="tel:8886175894" style={{display:'inline-flex',alignItems:'center',gap:8,background:'var(--secondary)',color:'#fff',fontWeight:700,fontSize:14,borderRadius:9999,padding:'13px 30px',textDecoration:'none'}}>
            Call Us Now <PhoneIco/>
          </a>
        </div>
        {!isMobile && (
          <div style={{display:'flex',justifyContent:'flex-end',alignItems:'flex-end',gap:16,position:'relative',minHeight:180}}>
            <div style={{position:'absolute',left:'25%',bottom:'30%',zIndex:3,width:60,height:60,borderRadius:16,background:'var(--secondary)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 8px 24px rgba(21,178,245,.5)'}}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="white"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
            </div>
            <div style={{position:'absolute',inset:0,borderRadius:12,overflow:'hidden',opacity:.18,background:'url(https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=50) center/cover',zIndex:0}}/>
            <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=280&q=80" alt="Technician" style={{height:200,width:'auto',objectFit:'cover',borderRadius:14,position:'relative',zIndex:2}}/>
          </div>
        )}
      </div>
    </section>
  )
}
