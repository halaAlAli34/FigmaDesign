import { useState } from 'react'
import { useWindowSize } from '../hooks/useWindowSize'

const faqs = [
  {q:'What is HomePro?',a:'HomePro is a home care platform that connects homeowners with professional service providers offering a wide range of home services, including repairs, maintenance, cleaning, and more.'},
  {q:'Are the service providers on HomePro reliable and qualified?',a:'All HomePro service providers are background-checked, licensed, and insured. We vet every technician before they join our network to ensure they meet our strict quality and professionalism standards.'},
  {q:'What if I have an issue or complaint about a service provider?',a:'Customer satisfaction is our top priority. If you experience any issue, contact our support team immediately. We will investigate and resolve the matter promptly.'},
  {q:'How are payments handled on HomePro?',a:'Payments are handled securely after the service is completed. We accept all major credit cards, debit cards, and digital payment methods. No hidden fees — ever.'},
  {q:'How do I leave a review for a service provider?',a:'After your service is completed, you will receive a follow-up message with a link to leave a review. Your feedback helps us maintain quality.'},
]
const Down = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
const Up   = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18 15l-6-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>

export default function FAQ() {
  const [open,setOpen] = useState(0)
  const w = useWindowSize()
  const isMobile = w <= 768

  return (
    <section style={{background:'#fff',padding:isMobile?'48px 0':'80px 0'}}>
      <div style={{maxWidth:1160,margin:'0 auto',padding:'0 20px'}}>
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 2px 2fr',gap:isMobile?'32px 0':'0 48px',alignItems:'start'}}>

          {/* Left */}
          <div>
            <h2 style={{fontWeight:800,fontSize:isMobile?24:34,color:'var(--foreground)',lineHeight:1.25,marginBottom:16}}>
              Frequently Asked<br/>Questions
            </h2>
            <p style={{fontSize:14,color:'var(--muted)'}}>
              Still need help?{' '}
              <a href="#contact" style={{color:'var(--secondary)',fontWeight:700}}>Get Help Now</a>
            </p>
          </div>

          {/* Divider */}
          {!isMobile && <div style={{background:'#e5e7eb',alignSelf:'stretch',minHeight:200}}/>}

          {/* Accordion */}
          <div>
            {faqs.map((faq,i)=>(
              <div key={i} style={{borderBottom:'1px solid #e5e7eb',paddingBottom:0}}>
                {i===0 && <div style={{borderTop:'1px solid #e5e7eb'}}/>}
                <button onClick={()=>setOpen(open===i?-1:i)}
                  style={{width:'100%',background:'none',border:'none',textAlign:'left',fontFamily:'var(--font-sans)',fontSize:15,fontWeight:600,color:'var(--foreground)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:'18px 0'}}>
                  <span>{faq.q}</span>
                  <span style={{color:'var(--primary-muted)',flexShrink:0}}>{open===i?<Up/>:<Down/>}</span>
                </button>
                <div style={{overflow:'hidden',maxHeight:open===i?300:0,transition:'max-height .35s ease',paddingBottom:open===i?16:0}}>
                  <p style={{fontSize:14,color:'var(--muted)',lineHeight:1.65}}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
