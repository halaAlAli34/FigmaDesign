import { useState } from 'react'
import { useWindowSize } from '../hooks/useWindowSize'

const SF = () => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" fill="#f4b301"/></svg>
const SH = () => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 17.77V2L9.19 8.26 2 9.27l5 4.87-1.18 6.88z" fill="#f4b301"/><path d="M12 17.77l6.18 3.25-1.18-6.88 5-4.87-6.91-1.01z" fill="#ddd"/></svg>
const SE = () => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" fill="#ddd"/></svg>
const Prev = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
const Next = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>

function Stars({r}) {
  return <div style={{display:'flex',gap:2,justifyContent:'center',marginTop:4}}>
    {[1,2,3,4,5].map(i => i<=Math.floor(r)?<SF key={i}/>:i-r<1&&r%1!==0?<SH key={i}/>:<SE key={i}/>)}
  </div>
}

const reviews = [
  {text:'Roof repairs can be a real headache, but HomePro makes it easy! Their roofing team turned my leaky roof into a stockade. With their craftsmanship and the best materials, my house is now ready to weather any storm.',name:'Kende Attila',rating:3.5,avatar:'https://i.pravatar.cc/48?img=47'},
  {text:'The plumbing team arrived within the hour and fixed a burst pipe that had been flooding my basement. Professional, clean, and affordable. I could not be happier with the service.',name:'Sarah Mitchell',rating:5,avatar:'https://i.pravatar.cc/48?img=5'},
  {text:'Needed a locksmith at 2AM after locking myself out. HomePro had someone at my door in 30 minutes. The technician was friendly, fast, and very reasonably priced. Highly recommend!',name:'James Lawrence',rating:5,avatar:'https://i.pravatar.cc/48?img=12'},
  {text:'Finally got our bathroom remodeled after years of putting it off. The HomePro team handled design, demolition, and installation flawlessly. The result is stunning and was delivered on time.',name:'Diana Roberts',rating:4.5,avatar:'https://i.pravatar.cc/48?img=25'},
  {text:'Mold was growing in our attic and I was worried it would spread. The HomePro mold removal team was thorough, professional, and explained every step. Our home is completely clear now.',name:'Tom Whitfield',rating:5,avatar:'https://i.pravatar.cc/48?img=33'},
]

export default function Reviews() {
  const [idx,setIdx] = useState(0)
  const w = useWindowSize()
  const isMobile = w <= 600
  const r = reviews[idx]

  return (
    <section style={{background:'#fff',padding: isMobile?'48px 0':'80px 0'}}>
      <div style={{maxWidth:1160,margin:'0 auto',padding:'0 20px'}}>
        <h2 style={{textAlign:'center',fontWeight:800,fontSize:isMobile?22:32,lineHeight:1.3,marginBottom:28}}>
          Here our original reviews<br/>from trusted platform
        </h2>
        <div style={{display:'flex',alignItems:'center',gap:8,justifyContent:'center',marginBottom:28}}>
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l2.7 8.3H23l-7 5 2.7 8.3-7-5.1-7 5.1 2.7-8.3-7-5h7.3z" fill="#00b67a"/></svg>
          <span style={{fontWeight:700,fontSize:20,color:'#191919'}}>Trustpilot</span>
        </div>
                  <div
            style={{
              width: '100%',
              maxWidth: '700px',
              margin: '0 auto 32px',
              borderTop: '1px solid #e5e7eb'
            }}
          />
        <div style={{position:'relative',maxWidth:600,margin:'0 auto'}}>
          <div style={{position:'absolute',top:'50%',left:0,right:0,height:1,transform:'translateY(-50%)',pointerEvents:'none',zIndex:0}}/>

          {/* Prev */}
          <button onClick={()=>setIdx(i=>(i-1+reviews.length)%reviews.length)}
            style={{position:'absolute',left:0,top:'50%',transform:'translateY(-50%)',width:36,height:36,borderRadius:'50%',background:'#fff',border:'1px solid #e5e7eb',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:'var(--muted)',zIndex:2,boxShadow:'0 2px 8px rgba(0,0,0,.08)'}}>
            <Prev/>
          </button>

          <div style={{padding:`0 ${isMobile?48:60}px`,textAlign:'center',position:'relative',zIndex:1}}>
            <p style={{fontSize:isMobile?13:15,color:'var(--foreground)',lineHeight:1.8,marginBottom:20}}>{r.text}</p>
            <div style={{display:'flex',alignItems:'center',gap:12,justifyContent:'center'}}>
              <img src={r.avatar} alt={r.name} style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',border:'2px solid #e5e7eb'}} onError={e=>{e.currentTarget.style.display='none'}}/>
              <div style={{textAlign:'left'}}>
                <p style={{fontWeight:700,fontSize:14,color:'var(--foreground)'}}>{r.name}</p>
                <Stars r={r.rating}/>
              </div>
            </div>
          </div>

          {/* Next */}
          <button onClick={()=>setIdx(i=>(i+1)%reviews.length)}
            style={{position:'absolute',right:0,top:'50%',transform:'translateY(-50%)',width:36,height:36,borderRadius:'50%',background:'var(--secondary)',border:'none',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:'#fff',zIndex:2,boxShadow:'0 2px 12px rgba(21,178,245,.35)'}}>
            <Next/>
          </button>
        </div>

        <div style={{display:'flex',justifyContent:'center',gap:6,marginTop:28}}>
          {reviews.map((_,i)=>(
            <button key={i} onClick={()=>setIdx(i)} style={{width:i===idx?32:20,height:6,borderRadius:99,background:i===idx?'var(--secondary)':'var(--primary-muted)',border:'none',cursor:'pointer',padding:0,transition:'width .2s'}}/>
          ))}
        </div>
      </div>
    </section>
  )
}
