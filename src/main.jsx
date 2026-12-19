import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, Play, Plus, Clapperboard, Film, Tv, Sparkles, Menu, X } from 'lucide-react'
import './style.css'

const films = [
  { id:1, title:'The Last Horizon', genre:'Adventure', year:'2025', tag:'FEATURED', image:'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1000&q=85', desc:'A journey beyond the edge of the known world.' },
  { id:2, title:'Midnight City', genre:'Thriller', year:'2024', image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&q=85', desc:'Every street has a secret.' },
  { id:3, title:'Neon Dreams', genre:'Sci-Fi', year:'2025', image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&q=85', desc:'Tomorrow is closer than you think.' },
  { id:4, title:'Wild Earth', genre:'Documentary', year:'2023', image:'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=700&q=85', desc:'Discover the beauty of our planet.' },
  { id:5, title:'The Golden Hour', genre:'Drama', year:'2024', image:'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=700&q=85', desc:'Some moments stay forever.' },
  { id:6, title:'Deep Blue', genre:'Adventure', year:'2022', image:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=700&q=85', desc:'An ocean of possibilities.' }
]
function App(){
 const [query,setQuery]=useState(''),[genre,setGenre]=useState('All'),[active,setActive]=useState(null),[saved,setSaved]=useState([]),[menu,setMenu]=useState(false)
 const categories=['All','Adventure','Thriller','Sci-Fi','Drama','Documentary']
 const filtered=useMemo(()=>films.filter(f=>(genre==='All'||f.genre===genre)&&f.title.toLowerCase().includes(query.toLowerCase())),[genre,query])
 const toggleSave=id=>setSaved(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id])
 return <div className="app">
  <header className="nav"><a className="brand" href="#"><span className="brand-mark">B</span><span>BURMAN<span className="brand-light">BOX</span><small>ENTERTAINMENT WITHOUT LIMITS</small></span></a>
   <nav className={menu?'nav-links open':'nav-links'}><a href="#home">Home</a><a href="#library">Explore</a><a href="#library">Movies</a><a href="#library">My List</a></nav>
   <div className="nav-actions"><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles..."/></label><button className="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
  </header>
  <main id="home">
   <section className="hero" style={{backgroundImage:"linear-gradient(90deg,#08090d 0%,rgba(8,9,13,.88) 38%,rgba(8,9,13,.18) 100%),linear-gradient(0deg,#08090d 0%,transparent 55%),url("+films[0].image+")"}}>
    <div className="hero-content"><div className="eyebrow"><Sparkles size={14}/> THE HOME OF GREAT STORIES</div><div className="hero-label">BURMAN BOX ORIGINAL</div><h1>Stories that<br/><em>stay with you.</em></h1><p>Discover your next favourite film. Your personal cinema starts here.</p><div className="hero-buttons"><button className="primary" onClick={()=>setActive(films[0])}><Play size={17} fill="currentColor"/> Explore featured</button><a className="secondary" href="#library"><Clapperboard size={17}/> Browse library</a></div><div className="hero-meta"><span>CURATED COLLECTION</span><i/> <span>YOUR CINEMA, YOUR WAY</span></div></div>
   </section>
   <section className="library" id="library"><div className="section-top"><div><div className="eyebrow">YOUR NEXT WATCH</div><h2>Explore the <em>library.</em></h2></div><span className="count">{filtered.length.toString().padStart(2,'0')} TITLES</span></div>
    <div className="filters">{categories.map(c=><button key={c} className={genre===c?'filter active':'filter'} onClick={()=>setGenre(c)}>{c}</button>)}</div>
    <div className="grid">{filtered.map((f,i)=><article className="film" key={f.id}><button className="poster" onClick={()=>setActive(f)} style={{backgroundImage:'url('+f.image+')'}}><span className="poster-shade"/><span className="play"><Play fill="currentColor" size={18}/></span>{f.tag&&<span className="tag">{f.tag}</span>}<span className="poster-index">0{i+1}</span></button><div className="film-info"><div><h3>{f.title}</h3><p>{f.year} <b>·</b> {f.genre}</p></div><button aria-label="Save to my list" className={saved.includes(f.id)?'save saved':'save'} onClick={()=>toggleSave(f.id)}><Plus size={18}/></button></div></article>)}</div>
    {filtered.length===0&&<div className="empty">No titles found. Try another search.</div>}
   </section>
   <section className="callout"><div className="callout-icon"><Film size={24}/></div><div><div className="eyebrow">YOUR PERSONAL COLLECTION</div><h2>Your movies. <em>One place.</em></h2><p>Upload your own movie collection in the next setup phase.</p></div><span className="coming">UPLOAD FEATURE · COMING NEXT</span></section>
  </main>
  <footer><a className="brand footer-brand" href="#"><span className="brand-mark">B</span><span>BURMAN<span className="brand-light">BOX</span><small>ENTERTAINMENT WITHOUT LIMITS</small></span></a><span>© 2026 BURMAN BOX · YOUR PERSONAL CINEMA</span></footer>
  {active&&<div className="modal-backdrop" onClick={()=>setActive(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setActive(null)}><X/></button><div className="modal-image" style={{backgroundImage:'url('+active.image+')'}}/><div className="modal-copy"><div className="eyebrow">{active.year} · {active.genre}</div><h2>{active.title}</h2><p>{active.desc}</p><p className="notice">This is a preview catalogue. Connect your own licensed video files in the next setup phase.</p><button className="primary" onClick={()=>toggleSave(active.id)}><Plus size={17}/> {saved.includes(active.id)?'Remove from My List':'Add to My List'}</button></div></div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>)
