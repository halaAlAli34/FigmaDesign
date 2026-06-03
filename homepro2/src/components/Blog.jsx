import { useWindowSize } from '../hooks/useWindowSize'
const posts = [
  {date:'19 Jan 2023',title:'Understanding Smart Home Systems & Maintenance',excerpt:'Discover the ultimate guide to troubleshooting common smart home issues. From connectivity problems to device malfunctions, we provide step-by-step solutions...',tags:['Plumbing','Architecture','Maintenance'],img:'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80'},
  {date:'19 Jan 2023',title:'The Ultimate Guide to Home Repairs and Renovations',excerpt:'Discover the ultimate guide to troubleshooting common smart home issues. From connectivity problems to device malfunctions, we provide step-by-step solutions...',tags:['Plumbing','Architecture','Maintenance'],img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80'},
  {date:'19 Jan 2023',title:'Painting Techniques for a Kitchen Refresh',excerpt:'Discover the ultimate guide to troubleshooting common smart home issues. From connectivity problems to device malfunctions, we provide step-by-step solutions...',tags:['Plumbing','Architecture','Maintenance'],img:'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80'},
]
const Chev = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>

export default function Blog() {
  const w = useWindowSize()
  const cols = w<=560?1:w<=900?2:3

  return (
    <section id="blog" style={{background:'#fff',padding:w<=768?'48px 0':'80px 0'}}>
      <div style={{maxWidth:1160,margin:'0 auto',padding:'0 20px'}}>
        <div style={{textAlign:'center',marginBottom:44}}>
          <h2 style={{fontWeight:800,fontSize:w<=768?24:36,marginBottom:12}}>Explore Insights in Our Blog</h2>
          <p style={{fontSize:14,color:'var(--muted)',lineHeight:1.7}}>Find lots of insights and information on our blog. Explore,<br/>learn, and get inspired today.</p>
         
        </div>

        <div style={{display:'grid',gridTemplateColumns:`repeat(${cols},1fr)`,gap:24}}>
          {posts.map((p,i)=>(
            <article key={i} style={{borderRadius:14,overflow:'hidden',border:'1px solid #f0f0f0',background:'#fff',transition:'box-shadow .2s,transform .2s',cursor:'pointer'}}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow='0 8px 32px rgba(20,34,87,.10)';e.currentTarget.style.transform='translateY(-2px)'}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow='none';e.currentTarget.style.transform='translateY(0)'}}>
              <div style={{height:180,overflow:'hidden',background:'var(--surface)'}}>
                <img src={p.img} alt={p.title} style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
              </div>
              <div style={{padding:'18px 18px 20px'}}>
                <p style={{fontSize:12,color:'var(--muted)',marginBottom:8}}>{p.date}</p>
                <h3 style={{fontWeight:700,fontSize:15,color:'var(--foreground)',lineHeight:1.4,marginBottom:8}}>{p.title}</h3>
                <p style={{fontSize:13,color:'var(--muted)',lineHeight:1.65,marginBottom:14}}>{p.excerpt}</p>
                <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                  {p.tags.map(t=><span key={t} style={{padding:'3px 10px',borderRadius:99,background:'var(--surface)',color:'var(--muted)',fontSize:11,fontWeight:600}}>{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{textAlign:'center',marginTop:32}}>
          
          <a href="#" style={{display:'inline-flex',alignItems:'center',gap:6,color:'var(--secondary)',fontWeight:700,fontSize:15}}>View More <Chev/></a>
        </div>
      </div>
    </section>
  )
}
