import { useState } from 'react'
import { useWindowSize } from '../hooks/useWindowSize'

const HomeIco = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
const YT=()=><svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg>
const IG=()=><svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z"/></svg>
const FB=()=><svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M17 2v4h-2c-.69 0-1 .81-1 1.5V10h3l-.5 4H14v8h-4v-8H8v-4h2V6.5C10 3.47 11.97 2 14.5 2H17z"/></svg>
const TW=()=><svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.521 8.521 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>
const ML=()=><svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>

export default function Footer() {
  const [email,setEmail]=useState('')
  const [done,setDone]=useState(false)
  const w = useWindowSize()
  const isMobile = w <= 640
  const submit=e=>{e.preventDefault();if(email.trim()){setDone(true);setEmail('')}}

  return (
    <footer style={{background:'var(--secondary)'}}>
      {/* Newsletter */}
      <div style={{background:'rgba(255,255,255,.15)',borderBottom:'1px solid rgba(255,255,255,.15)'}}>
        <div style={{maxWidth:1160,margin:'0 auto',padding:'20px',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:16}}>
          <div>
            <p style={{fontWeight:700,fontSize:15,color:'#fff',marginBottom:2}}>Stay Connected with Our Newsletter</p>
            <p style={{fontSize:13,color:'rgba(255,255,255,.8)'}}>Subscribe to our newsletter to get more news, promo, or news services</p>
          </div>
          {done
            ? <div style={{background:'rgba(255,255,255,.25)',borderRadius:10,padding:'10px 20px',color:'#fff',fontWeight:700,fontSize:14}}>✓ Subscribed!</div>
            : <form onSubmit={submit} style={{display:'flex',background:'#fff',borderRadius:10,padding:'6px 6px 6px 16px',alignItems:'center',gap:8,width:isMobile?'100%':'auto',minWidth:isMobile?'unset':280}}>
                <input type="email" placeholder="Enter email address" value={email} onChange={e=>setEmail(e.target.value)} required style={{flex:1,border:'none',outline:'none',background:'transparent',fontFamily:'var(--font-sans)',fontSize:14,color:'var(--primary)',minWidth:0}}/>
                <button type="submit" style={{background:'var(--secondary)',color:'#fff',border:'none',borderRadius:99,padding:'9px 18px',fontWeight:700,fontSize:13,cursor:'pointer',flexShrink:0}}>Subscribe</button>
              </form>
          }
        </div>
      </div>

      {/* Main */}
      <div style={{maxWidth:1160,margin:'0 auto',padding:'40px 20px 24px'}}>
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':w<=768?'1fr 1fr':'2fr 1fr 1fr',gap:isMobile?28:'28px 48px',marginBottom:32}}>
          {/* Brand */}
          <div style={{gridColumn:isMobile?'1':'auto'}}>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}>
              <div style={{width:32,height:32,borderRadius:8,background:'rgba(255,255,255,.25)',display:'flex',alignItems:'center',justifyContent:'center'}}><HomeIco/></div>
              <span style={{fontWeight:800,fontSize:18,color:'#fff'}}>HomePro</span>
            </div>
            <p style={{fontSize:13,color:'rgba(255,255,255,.8)',lineHeight:1.7,maxWidth:260,marginBottom:16}}>Home Pro is your premier destination for top-notch smart home service and repair.</p>
            <div style={{display:'flex',gap:8}}>
              {[YT,IG,FB,TW,ML].map((Icon,i)=>(
                <a key={i} href="#" style={{width:32,height:32,borderRadius:8,background:'rgba(255,255,255,.2)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <Icon/>
                </a>
              ))}
            </div>
          </div>
          {/* Company */}
          <div>
            <p style={{fontWeight:700,fontSize:14,color:'#fff',marginBottom:14}}>Company</p>
            {[{l:'About us',h:'#about'},{l:'Services',h:'#services'},{l:'Our Blog',h:'#blog'},{l:'Contact',h:'#cta'}].map(({l,h})=>(
              <a key={l} href={h} style={{display:'block',fontSize:13,color:'rgba(255,255,255,.8)',fontWeight:500,marginBottom:10}}>{l}</a>
            ))}
          </div>
          {/* Legal */}
          <div>
            <p style={{fontWeight:700,fontSize:14,color:'#fff',marginBottom:14}}>Legal</p>
            {['Terms','Privacy','Cookies','License'].map(l=>(
              <a key={l} href="#" style={{display:'block',fontSize:13,color:'rgba(255,255,255,.8)',fontWeight:500,marginBottom:10}}>{l}</a>
            ))}
          </div>
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,.2)',paddingTop:18,textAlign:'center'}}>
          <p style={{fontSize:13,color:'rgba(255,255,255,.75)'}}>©2023 HomePro. All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}
