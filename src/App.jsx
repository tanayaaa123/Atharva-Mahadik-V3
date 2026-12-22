import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {brands} from './brands.js';
import {config,youtubeId,gaId} from './config.js';
import books from './books.js';
import poster from './assets/poster.jpg';
import jubilant from './assets/jubilant.png';
import dominos from './assets/dominos.svg';
import company from './assets/own/company.webp';
import kels from './assets/own/kels.webp';
import igi from './assets/own/igi.webp';
import capital from './assets/own/capital.webp';
import kastion from './assets/own/kastion.webp';
import sattva from './assets/own/sattva.webp';
import {shots} from './dominos.js';

const goals=['Acquire more customers.','Convert more demand into revenue.','Generate more value from every customer.','Make customers come back more often.','Improve the economics of the business.','Create new sources of growth.','Enter new markets.','Increase operational efficiency.','Build strategic partnerships.','Enhance customer lifetime value.','Expand global presence.','Strengthen competitive position.'];
const work=[['AMONG','Rethinking the dating experience.'],['Rental Discovery','Making property search simpler.'],['Good Broker','A better way to buy and sell.'],['TEMPO','Building better habit patterns.'],['India’s Got Ideas','Turning ideas into impact.']];
const links=[['Business opportunities','companies'],['Product ideas','work'],['Writing and speaking','writing'],['Contact','contact']];
const HEADLINE='Product strategies that drive KPIs and bring a smile to your board members’ faces.';
const TALK='How AI & data are reshaping business operations';
// Atharv's own businesses. c = hover accent.
const own=[
  {name:'Mahadik & Company',c:'#521321',src:company,cls:'wide'},
  {name:'KELS — Kastion Environmental Systems',c:'#14401f',src:kels,cls:'wide'},
  {name:'India’s Got Ideas',c:'#ff4f1f',src:igi,cls:'tile'},
  {name:'Mahadik Capital',c:'#5a0614',src:capital},
  {name:'Kastion Realty',c:'#730a2a',src:kastion,cls:'mark',label:true},
  {name:'SattvaDaily',c:'#bd8a3e',src:sattva}
];
const mail=s=>`mailto:${config.contactEmail}?subject=${encodeURIComponent(s)}`;
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const pad=n=>String(n+1).padStart(2,'0');

function track(who){
  if(!gaId||window.gtag)return;
  window.dataLayer=[];window.gtag=function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());window.gtag('config',gaId);
  if(who)window.gtag('event','residency_choice',{resident:who});
  const s=document.createElement('script');s.src=`https://www.googletagmanager.com/gtag/js?id=${gaId}`;document.head.append(s);
}
const Arrow=()=><svg className="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg>;

function Logo({name}){
  const ref=useRef(null),[box,setBox]=useState('0 0 24 24'),b=brands[name];
  useLayoutEffect(()=>{const r=ref.current.getBBox();setBox(`${r.x} ${r.y} ${r.width} ${r.height}`)},[]);
  return <li className="r" style={{'--c':b.hex}}><svg viewBox={box} role="img" aria-label={name}><path ref={ref} d={b.path} fillRule={b.rule||'nonzero'} fill="currentColor"/></svg></li>;
}

// Letters fade in at an even pace while the caret glides between them, driven frame by frame (no timer jitter).
const STEP=48; // milliseconds per letter
function Typed({text,start}){
  const ref=useRef(null);
  useEffect(()=>{
    const h=ref.current,chars=h.querySelectorAll('.ch'),caret=h.querySelector('.caret');
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf,t0,shown=0,done=false,dead=false;
    const place=p=>{
      let i=Math.max(0,Math.min(Math.floor(p),chars.length-1)),f=Math.max(0,Math.min(p-i,1));
      if(i&&chars[i].textContent===' '){i--;f=1} // at a line break the caret waits at the end of the word
      const c=chars[i];
      caret.style.transform=`translate3d(${c.offsetLeft+c.offsetWidth*f}px,${c.offsetTop}px,0)`;
      caret.style.height=c.offsetHeight+'px';
    };
    const finish=()=>{done=true;chars.forEach(c=>c.classList.add('on'));place(chars.length);caret.classList.add('done')};
    const frame=t=>{
      t0??=t;const p=(t-t0)/STEP;
      if(p>=chars.length)return finish();
      while(shown<=p)chars[shown++].classList.add('on');
      place(p-1);raf=requestAnimationFrame(frame);
    };
    const resize=()=>{if(done)place(chars.length)};
    addEventListener('resize',resize);
    place(0);
    let wait;
    if(start)document.fonts.ready.then(()=>{if(dead)return;still?finish():wait=setTimeout(()=>raf=requestAnimationFrame(frame),350)});
    return()=>{dead=true;clearTimeout(wait);cancelAnimationFrame(raf);removeEventListener('resize',resize)};
  },[start]);
  return <h1 ref={ref} aria-label={text}><span aria-hidden="true">{[...text].map((c,i)=><span key={i} className="ch">{c}</span>)}</span><i className="caret" aria-hidden="true"/></h1>;
}

function Gallery({onClose}){
  const [i,setI]=useState(0),[dir,setDir]=useState(1),x0=useRef(null),box=useRef(null);
  const go=d=>{setDir(d);setI(v=>(v+d+shots.length)%shots.length)};
  useEffect(()=>{
    const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
    addEventListener('keydown',k);box.current?.focus();return()=>removeEventListener('keydown',k);
  },[]);
  const s=shots[i];
  return <div className="gal" role="dialog" aria-modal="true" aria-label="Domino’s photos" ref={box} tabIndex={-1}
    onTouchStart={e=>x0.current=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-x0.current;if(Math.abs(d)>50)go(d<0?1:-1)}}>
    <div className="gal-top"><span>Domino’s</span><b>{i+1} / {shots.length}</b><button onClick={onClose} aria-label="Close">Close ✕</button></div>
    <div className="gal-stage"><button className="nav prev" onClick={()=>go(-1)} aria-label="Previous"><Arrow/></button>
      <img key={i} className={dir>0?'fwd':'back'} src={s.src} alt={s.alt}/>
      <button className="nav" onClick={()=>go(1)} aria-label="Next"><Arrow/></button></div>
    <p className="gal-cap" key={'c'+i}>{s.title}</p>
    <div className="gal-th">{shots.map((t,n)=><button key={n} className={n===i?'on':''} onClick={()=>{setDir(n>i?1:-1);setI(n)}} aria-label={`Photo ${n+1}`}><img src={t.src} alt=""/></button>)}</div>
  </div>;
}

function Video(){
  const id=youtubeId(config.videoUrl),[n,setN]=useState(id?0:2),[play,setPlay]=useState(false);
  const srcs=[`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,`https://i.ytimg.com/vi/${id}/hqdefault.jpg`,poster];
  const next=()=>setN(v=>Math.min(v+1,2));
  if(play)return <div className="vid"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={TALK} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/></div>;
  return <div className="vid r">
    <button className="vplay" onClick={()=>id?setPlay(true):window.open(config.videoUrl,'_blank')} aria-label="Play video">
      <img src={srcs[n]} alt={TALK} onError={next} onLoad={e=>{if(e.target.naturalWidth<200)next()}}/>
      <i><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></i></button>
    <a className="btn" href={`https://youtu.be/${id}`} target="_blank" rel="noopener">Watch on YouTube <Arrow/></a></div>;
}

export default function App(){
  const [who,setWho]=useState(()=>store.get('resident'));
  const [consent,setConsent]=useState(()=>store.get('consent'));
  const [cookie,setCookie]=useState(consent===null),[an,setAn]=useState(consent==='1');
  const [gal,setGal]=useState(false),[menu,setMenu]=useState(false),[on,setOn]=useState(0),[hold,setHold]=useState(false),[solid,setSolid]=useState(false);
  const hero=useRef(null);
  useEffect(()=>{document.body.style.overflow=!who||menu||gal?'hidden':''},[who,menu,gal]);
  useEffect(()=>{if(consent==='1')track(who)},[consent,who]);
  useEffect(()=>{const f=()=>setSolid(scrollY>30);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
  useEffect(()=>{if(hold||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setOn(o=>(o+1)%12),2200);return()=>clearInterval(t)},[hold]);
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
    document.querySelectorAll('.r').forEach(e=>io.observe(e));return()=>io.disconnect();
  },[who]);
  const move=e=>{const r=hero.current.getBoundingClientRect();hero.current.style.setProperty('--mx',e.clientX-r.left+'px');hero.current.style.setProperty('--my',e.clientY-r.top+'px')};
  const choose=v=>{store.set('resident',v);setWho(v)};
  const save=v=>{store.set('consent',v);setConsent(v);setCookie(false);if(gaId)window[`ga-disable-${gaId}`]=v!=='1'};
  return <>
    {!who&&<div className="gate" role="dialog" aria-modal="true" aria-labelledby="gt"><div>
      <h2 id="gt">Welcome</h2><p>Please choose the option that applies to you. Both open the same website.</p>
      {[['india','I am an India resident'],['other','I am not an India resident']].map(([v,l])=><button key={v} onClick={()=>choose(v)}><span>{l}</span><i><Arrow/></i></button>)}
    </div></div>}

    <header className={(solid||menu?'solid ':'')+(menu?'open':'')}>
      <a className="brand" href="#top" onClick={()=>setMenu(false)}>ATHARV MAHADIK</a>
      <nav>{links.map(([l,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{l}</a>)}</nav>
      <a className="btn sm hide-m" href="#contact">Get in touch</a>
      <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}><b/><b/></button>
    </header>

    <main id="top">
      <section className="hero" ref={hero} onPointerMove={move}>
        <Typed text={HEADLINE} start={!!who}/>
        <div className="hero-row"><p>Product strategy, private equity and strategy consulting</p>
          <div><a className="btn" href="#contact">Get in touch <Arrow/></a><a className="btn ghost" href="#work">Product ideas</a></div></div>
        <ol className="board" onPointerEnter={()=>setHold(true)} onPointerLeave={()=>setHold(false)}>
          {goals.map((g,i)=><li key={g} className={i===on?'on':''} style={{'--i':i}} onClick={()=>setOn(i)}><small>{pad(i)}</small><span>{g}</span></li>)}
        </ol>
      </section>

      <section id="companies" className="l"><div className="head r"><small>01</small><h2>Existing businesses. New possibilities.</h2></div>
        <ul className="logos">{['Uber','Swiggy','Zomato','CRED','Airbnb','Apple'].map(x=><Logo key={x} name={x}/>)}
          <li className="r click" style={{'--c':'#2360a5'}}><button onClick={()=>setGal(true)} aria-label="Open Domino’s photos"><img src={dominos} alt="Domino’s"/><em>View photos <Arrow/></em></button></li>
          <li className="r img" style={{'--c':'#2650a0'}}><img src={jubilant} alt="Jubilant FoodWorks"/></li></ul>
        <p className="note">Independent ideas. No affiliation with or endorsement by these companies is implied. Logos belong to their owners.</p>
        <h3 className="own-h r">My own businesses</h3>
        <ul className="logos own">{own.map(o=><li key={o.name} className={'r '+(o.cls||'')} style={{'--c':o.c}}>
          {o.src?<img src={o.src} alt={o.label?'':o.name}/>:<span className="co-name">{o.name}</span>}{o.label&&<span className="co-name">{o.name}</span>}</li>)}</ul></section>

      <section id="work"><div className="head r"><small>02</small><div><h2>From ideas to impact.</h2><p className="sub">Product concepts, business opportunities and strategic explorations across industries.</p></div></div>
        <div className="rows">{work.map(([t,d],i)=><a key={t} className="row r" href={mail(t)}><small>{pad(i)}</small><h3>{t}</h3><p>{d}</p><em>Ask about this <Arrow/></em></a>)}</div></section>

      <section className="l two">
        <div className="card r"><small>A</small><h3>Acquire an idea.</h3><p>Explore independently developed product concepts and business models.</p><a className="btn dark" href="#work">Explore ideas <Arrow/></a></div>
        <div className="card r"><small>B</small><h3>Hire my thinking.</h3><p>Bring me a business challenge. Let’s explore solutions together.</p><a className="btn dark" href={mail('Business challenge')}>Discuss a challenge <Arrow/></a></div></section>

      <section id="writing" className="spot"><div className="head r"><small>03</small><div><h2>More from me.</h2><p className="sub">Books, articles and speaking on product, business and strategy.</p></div></div>
        <div className="books r" dangerouslySetInnerHTML={{__html:books}}/></section>

      <section className="l talk"><div className="r"><h2>{TALK}</h2><p className="sub">Panel discussion: The Next Chapter for Indian Businesses</p></div>
        <Video/></section>
    </main>

    <footer id="contact"><h2 className="r">Build better.<br/>Grow stronger.</h2><a className="btn big" href={mail('Hello')}>Email me <Arrow/></a>
      <div className="foot"><span>© 2026 Atharv Mahadik</span><button onClick={()=>{setAn(consent==='1');setCookie(true)}}>Cookie settings</button></div></footer>

    {gal&&<Gallery onClose={()=>setGal(false)}/>}

    {who&&cookie&&<aside className="cookie" role="dialog" aria-label="Cookie settings">
      <h4>Cookie settings</h4><p>We save your choices on this device. Analytics cookies help us understand how the site is used.</p>
      <label className="sw"><span>Necessary<br/><small>Always on</small></span><input type="checkbox" checked disabled/><i/></label>
      <label className="sw"><span>Analytics<br/><small>Optional</small></span><input type="checkbox" checked={an} onChange={e=>setAn(e.target.checked)}/><i/></label>
      <div><button className="btn sm" onClick={()=>save('1')}>Accept all</button><button className="btn sm ghost" onClick={()=>save('0')}>Reject</button><button className="btn sm ghost" onClick={()=>save(an?'1':'0')}>Save</button></div>
    </aside>}
  </>;
}