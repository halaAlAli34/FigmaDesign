import { useWindowSize } from '../hooks/useWindowSize'

const icons = {
  plumbing:  <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M17 7a5 5 0 00-9.9-1H3v2h4.1A5.002 5.002 0 0017 7zm-5 3a3 3 0 110-6 3 3 0 010 6zm1 2H9l-1.5 7h9L15 12zm-3 5.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/></svg>,
  roofing:   <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>,
  mold:      <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C8 2 5 5 5 9c0 2.4 1.1 4.5 2.8 5.9L5 22h14l-2.8-7.1C17.9 13.5 19 11.4 19 9c0-4-3-7-7-7z"/></svg>,
  tree:      <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M17 12h-3V7h-4v5H7l5 5 5-5zm-5 9c1.1 0 2-.9 2-2H10c0 1.1.9 2 2 2zM5 15v2h14v-2H5z"/></svg>,
  appliance: <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M18 2.01L6 2c-1.1 0-2 .89-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.11-.9-1.99-2-1.99zM18 20H6v-9.02h12V20zm0-11H6V4h12v5zM9 5H7v3h2V5z"/></svg>,
  bathroom:  <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M19 8H5a3 3 0 00-3 3v4h2v4h2v-4h12v4h2v-4h2v-4a3 3 0 00-3-3zm1 5H4v-2a1 1 0 011-1h14a1 1 0 011 1v2zM7 8a2 2 0 110-4 2 2 0 010 4z"/></svg>,
  locksmith: <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>,
}
const services = [
  {key:'plumbing', title:'Plumbing services',  desc:'Drain pipe leaking, pipe clogged, replace the pipe line'},
  {key:'roofing',  title:'Roofing repair',      desc:'Roof leaks, tile replacement, roof cleaning and maintenance'},
  {key:'mold',     title:'Mold Removal',        desc:'Removing and cleaning mildew, Restoration and Prevention'},
  {key:'tree',     title:'Tree Trimming',       desc:'Trimming and cleaning, Deadwood removal, Tree shaping'},
  {key:'appliance',title:'Appliance Repair',    desc:'repair of washing machines, refrigerators, Air conditioner, etc'},
  {key:'bathroom', title:'Bathroom Remodeling', desc:'Design and Consulting, installation, Repairing, tile repair'},
  {key:'locksmith',title:'Locksmith',           desc:'Lock Installation and Repair, Duplication, Lock Rekeying'},
]

function Card({svc}) {
  return (
    <div>
      <div style={{ width:52,height:52,borderRadius:12,background:'var(--primary)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:14 }}>{icons[svc.key]}</div>
      <h3 style={{ fontWeight:700,fontSize:15,color:'var(--foreground)',marginBottom:8 }}>{svc.title}</h3>

      <p style={{ fontSize:13,color:'var(--muted)',lineHeight:1.65 }}>{svc.desc}</p>
    </div>
  )
}

export default function Services() {
  const w = useWindowSize()
  const cols = w <= 500 ? 1 : w <= 900 ? 2 : 4

  return (
    <section id="services" style={{ background:'#fff', padding: w <= 768 ? '48px 0' : '72px 0' }}>
      <div style={{ maxWidth:1160, margin:'0 auto', padding:'0 20px' }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
         
          <h2 style={{ fontSize: w<=768?26:36, fontWeight:800, marginBottom:14 }}>Our Services</h2>
          <p style={{ fontSize:14,color:'var(--muted)',maxWidth:440,margin:'0 auto',lineHeight:1.7 }}>
            You have problems with leaking pipes, broken tiles, lost keys or want to tidy up the trees around you, of course you need our help!
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:`repeat(${cols},1fr)`, gap:28, marginBottom:28 }}>
          {services.slice(0,4).map(s => <Card key={s.key} svc={s}/>)}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:`repeat(${cols},1fr)`, gap:28 }}>
          {services.slice(4).map(s => <Card key={s.key} svc={s}/>)}
          <div style={{ background:'var(--secondary)',borderRadius:16,padding:'28px 20px' }}>
            <p style={{ fontWeight:800,fontSize:18,color:'#fff',marginBottom:8 }}>More service?</p>
            <p style={{ fontSize:13,color:'rgba(255,255,255,.85)',lineHeight:1.5,marginBottom:16 }}>You can tell us what you need and we can help!</p>
            <a href="#contact" style={{ display:'block',background:'#fff',color:'var(--secondary)',fontWeight:700,fontSize:14,borderRadius:99,padding:'10px 0',textAlign:'center' }}>Call Us Now</a>
          </div>
        </div>
      </div>
      <div style={{ textAlign:'center',marginTop:48 }}>
       
      </div>
    </section>
  )
}
