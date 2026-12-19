import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, Play, Plus, Clapperboard, Film, Sparkles, Menu, X, Star, LoaderCircle, ExternalLink } from 'lucide-react'
import './style.css'

const KEY = import.meta.env.VITE_TMDB_API_KEY
const API = 'https://api.themoviedb.org/3'
const IMG = 'https://image.tmdb.org/t/p/'
const image = (path, size='w500') => path ? IMG + size + path : ''
const yearOf = date => date ? date.slice(0,4) : '—'

async function tmdb(path) {
  if (!KEY) throw new Error('TMDB API key is not configured. Add VITE_TMDB_API_KEY in GitHub Actions secrets and rebuild.')
  const response = await fetch(API + path + (path.includes('?') ? '&' : '?') + 'api_key=' + encodeURIComponent(KEY))
  if (!response.ok) throw new Error('TMDB request failed (' + response.status + '). Check your API key and try again.')
  return response.json()
}

function App(){
 const [query,setQuery]=useState('')
 const [genre,setGenre]=useState('All')
 const [movies,setMovies]=useState([])
 const [genres,setGenres]=useState([])
 const [active,setActive]=useState(null)
 const [details,setDetails]=useState(null)
 const [saved,setSaved]=useState([])
 const [menu,setMenu]=useState(false)
 const [loading,setLoading]=useState(true)
 const [error,setError]=useState('')
 const [mode,setMode]=useState('trending')

 useEffect(()=>{
  let live=true
  Promise.all([
   tmdb('/trending/movie/week?language=en-US'),
   tmdb('/genre/movie/list?language=en')
  ]).then(([movieData,genreData])=>{
   if(!live)return
   setMovies(movieData.results||[])
   setGenres(genreData.genres||[])
   setError('')
  }).catch(e=>live&&setError(e.message)).finally(()=>live&&setLoading(false))
  return ()=>{live=false}
 },[])

 useEffect(()=>{
  let live=true
  const timer=setTimeout(()=>{
   const path=query.trim()
    ? '/search/movie?include_adult=false&language=en-US&page=1&query='+encodeURIComponent(query.trim())
    : mode==='popular' ? '/movie/popular?language=en-US&page=1' : '/trending/movie/week?language=en-US'
   setLoading(true)
   tmdb(path).then(data=>{if(live){setMovies(data.results||[]);setError('')}})
    .catch(e=>live&&setError(e.message)).finally(()=>live&&setLoading(false))
  },250)
  return ()=>{live=false;clearTimeout(timer)}
 },[query,mode])

 const filtered=useMemo(()=>movies.filter(m=>genre==='All'||(m.genre_ids||[]).includes(Number(genre))),[movies,genre])
 const openMovie=async movie=>{
  setActive(movie);setDetails(null)
  try {
   const data=await tmdb('/movie/'+movie.id+'?append_to_response=videos,watch/providers&language=en-US')
   setDetails(data)
  } catch(e){setError(e.message)}
 }
 const toggleSave=id=>setSaved(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id])
 const hero=movies.find(m=>m.backdrop_path)||movies[0]
 const trailer=details?.videos?.results?.find(v=>v.site==='YouTube'&&v.type==='Trailer')
 const providers=details?.['watch/providers']?.results?.IN
 const watchLink=providers?.link
 return <div className="app">
  <header className="nav"><a className="brand" href="#"><span className="brand-mark">B</span><span>BURMAN<span className="brand-light">BOX</span><small>ENTERTAINMENT WITHOUT LIMITS</small></span></a>
   <nav className={menu?'nav-links open':'nav-links'}><a href="#home">Home</a><a href="#library">Explore</a><a href="#library">Movies</a><a href="#library">My List ({saved.length})</a></nav>
   <div className="nav-actions"><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search movies..."/></label><button className="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
  </header>
  <main id="home">
   <section className="hero" style={{backgroundImage:hero?.backdrop_path?'linear-gradient(90deg,#08090d 0%,rgba(8,9,13,.88) 38%,rgba(8,9,13,.18) 100%),linear-gradient(0deg,#08090d 0%,transparent 55%),url('+image(hero.backdrop_path,'original')+')':undefined}}>
    <div className="hero-content"><div className="eyebrow"><Sparkles size={14}/> THE HOME OF GREAT STORIES</div><div className="hero-label">DISCOVER SOMETHING GREAT</div><h1>Stories that<br/><em>stay with you.</em></h1><p>Explore movies from around the world. Find your next favourite film with BURMAN BOX.</p><div className="hero-buttons"><button className="primary" onClick={()=>hero&&openMovie(hero)}><Play size={17} fill="currentColor"/> Explore featured</button><a className="secondary" href="#library"><Clapperboard size={17}/> Browse library</a></div><div className="hero-meta"><span>POWERED BY TMDB</span><i/> <span>YOUR CINEMA, YOUR WAY</span></div></div>
   </section>
   <section className="library" id="library"><div className="section-top"><div><div className="eyebrow">YOUR NEXT WATCH</div><h2>{query?'Search results':mode==='popular'?'Popular movies':'Trending this week'} <em>library.</em></h2></div><span className="count">{filtered.length.toString().padStart(2,'0')} TITLES</span></div>
    <div className="filters"><button className={'filter '+(mode==='trending'?'active':'')} onClick={()=>{setMode('trending');setGenre('All')}}>Trending</button><button className={'filter '+(mode==='popular'?'active':'')} onClick={()=>{setMode('popular');setGenre('All')}}>Popular</button><button className={'filter '+(genre==='All'?'active':'')} onClick={()=>setGenre('All')}>All genres</button>{genres.map(g=><button key={g.id} className={'filter '+(genre===String(g.id)?'active':'')} onClick={()=>setGenre(String(g.id))}>{g.name}</button>)}</div>
    {error&&<div className="empty error">{error}</div>}
    {loading&&<div className="empty"><LoaderCircle className="spin" size={22}/> Loading movies from TMDB…</div>}
    {!loading&&<div className="grid">{filtered.map((m,i)=><article className="film" key={m.id}><button className="poster" onClick={()=>openMovie(m)} style={{backgroundImage:m.poster_path?'url('+image(m.poster_path)+')':'none'}}><span className="poster-shade"/><span className="play"><Play fill="currentColor" size={18}/></span><span className="poster-index">{String(i+1).padStart(2,'0')}</span></button><div className="film-info"><div><h3>{m.title}</h3><p>{yearOf(m.release_date)} <b>·</b> <Star size={10} fill="currentColor"/> {m.vote_average?m.vote_average.toFixed(1):'NR'}</p></div><button aria-label="Save to my list" className={saved.includes(m.id)?'save saved':'save'} onClick={()=>toggleSave(m.id)}><Plus size={18}/></button></div></article>)}</div>}
    {!loading&&filtered.length===0&&!error&&<div className="empty">No movies found. Try another search.</div>}
   </section>
   <section className="callout"><div className="callout-icon"><Film size={24}/></div><div><div className="eyebrow">MOVIE DISCOVERY</div><h2>Discover more. <em>Watch legally.</em></h2><p>TMDB provides movie information. Streaming availability depends on licensed providers in your region.</p></div><span className="coming">NO MOVIE UPLOADS REQUIRED</span></section>
  </main>
  <footer><a className="brand footer-brand" href="#"><span className="brand-mark">B</span><span>BURMAN<span className="brand-light">BOX</span><small>ENTERTAINMENT WITHOUT LIMITS</small></span></a><span>This product uses the TMDB API but is not endorsed or certified by TMDB.</span></footer>
  {active&&<div className="modal-backdrop" onClick={()=>setActive(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setActive(null)}><X/></button><div className="modal-image" style={{backgroundImage:active.backdrop_path?'url('+image(active.backdrop_path,'w1280')+')':active.poster_path?'url('+image(active.poster_path)+')':'none'}}/><div className="modal-copy"><div className="eyebrow">{yearOf(active.release_date)} · ★ {active.vote_average?.toFixed(1)||'NR'}</div><h2>{active.title}</h2><p>{details?.overview||active.overview||'Movie details loading…'}</p>{details?.genres?.length>0&&<p>{details.genres.map(g=>g.name).join(' · ')}</p>}{trailer&&<a className="secondary" href={'https://www.youtube.com/watch?v='+trailer.key} target="_blank" rel="noreferrer"><Play size={15}/> Watch trailer</a>}{watchLink&&<a className="secondary" style={{marginLeft:8}} href={watchLink} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Find legal streaming</a>}<button className="primary" style={{marginTop:14}} onClick={()=>toggleSave(active.id)}><Plus size={17}/> {saved.includes(active.id)?'Remove from My List':'Add to My List'}</button><p className="notice">Streaming availability is supplied by third-party providers and may change. TMDB does not host movie streams.</p></div></div></div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>)
