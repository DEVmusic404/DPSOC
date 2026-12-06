import React, { useState, useEffect, useRef } from 'react';
import { Play, X, Menu, Download, Monitor, Gamepad2, Youtube, ChevronLeft, ChevronRight, Pause, ExternalLink, ShieldCheck, Music2, Swords, Check } from 'lucide-react';
import { fighters, films, worlds, channel, demoFile, album, companionGameUrl } from './content';
import { classifyPlatform, downloadState } from './platform';
import { defaultDemoDownloadUrl, androidDemoDownloadUrl, isExternalDownload } from './download';
import { pages } from './pages';
import { PrivacyPage, SupportPage } from './InformationPages';
import AlbumFeature from './AlbumFeature';
import SystemRequirements from './SystemRequirements';

function usePlatform() {
 const [platform, setPlatform] = useState(null);
 useEffect(() => { setPlatform(classifyPlatform({ userAgent:navigator.userAgent, platform:navigator.platform, maxTouchPoints:navigator.maxTouchPoints, mobile:navigator.userAgentData?.mobile })); }, []);
 return platform;
}
function FighterVisual({ fighter, paused, modalOpen }) {
 const ref = useRef(null); const [near, setNear] = useState(false); const [motion, setMotion] = useState(false); const [ready, setReady] = useState(false); const [failed, setFailed] = useState(false);
 useEffect(() => {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => setMotion(!query.matches && !navigator.connection?.saveData);
  update(); query.addEventListener('change',update);
  const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin:'100px' });
  observer.observe(ref.current); return () => { observer.disconnect(); query.removeEventListener('change',update); };
 }, []);
 const active = near && motion && !paused && !modalOpen && !failed;
 return <div ref={ref} className="fighter-visual">
  <div className="fighter-halo" />
  <img className={'fighter-still ' + (active && ready ? 'is-hidden':'')} src={'/characters/'+fighter.id+'.webp'} alt={fighter.name+' character portrait'} width="480" height="720" loading="lazy" />
  {active && <video className={'fighter-video '+(ready?'is-ready':'')} key={fighter.id} src={'/media/characters/'+fighter.id+'.mp4'} autoPlay muted playsInline loop preload="none" aria-hidden="true" onCanPlay={() => setReady(true)} onError={() => setFailed(true)} />}
  <span className="visual-caption">CHARACTER SELECT / {fighter.name}</span>
 </div>;
}
function DownloadButton({ platform, location = 'demo' }) {
 const state = downloadState(platform, __DEMO_DOWNLOAD_AVAILABLE__);
 const url = platform === 'android' ? androidDemoDownloadUrl : (import.meta.env.VITE_DEMO_DOWNLOAD_URL || defaultDemoDownloadUrl);
 const external = isExternalDownload(url);
 return <div className="download-control">
  {state.enabled ? <a className="button primary download-button" href={url} download={external ? undefined : demoFile} target={external && platform !== 'android' ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} data-demo-download={location}><Download size={20}/>{state.label}</a> : <button className="button primary download-button" disabled><Monitor size={20}/>{state.label}</button>}
  <p className="download-detail" role="status">{state.detail}</p>
 </div>;
}
export default function App({ page = pages[0] }) {
 const home = page.id === "home";
 const [navOpen,setNavOpen] = useState(false); const [selected,setSelected] = useState(0); const [query,setQuery] = useState('');
 const [paused,setPaused] = useState(false); const [modal,setModal] = useState(null); const dialog = useRef(null); const platform = usePlatform();
 const fighter = fighters[selected]; const filtered = fighters.filter(f => (f.name+' '+f.realm).toLowerCase().includes(query.toLowerCase()));
 useEffect(() => {
  const el=dialog.current; if (!el) return;
  if (modal && !el.open) el.showModal(); else if (!modal && el.open) el.close();
  if (!modal) return;
  document.querySelectorAll('video:not([muted])').forEach(video => { if (!el.contains(video) && !video.muted) video.pause(); });
  const previous=document.body.style.overflow; document.body.style.overflow='hidden'; return () => { document.body.style.overflow=previous; };
 },[modal]);
 const close = () => setModal(null);
 const step = delta => setSelected(n => (n+delta+fighters.length)%fighters.length);
 const selectFighter = index => { setSelected(index); document.getElementById('fighter-preview')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); };
 return <>
  <a className="skip-link" href="#main">Skip to content</a>
  <header className="site-header"><a className="wordmark" href="/" aria-label="DEVPOOL Sound of Combat home">DEVPOOL<span>SOUND OF COMBAT</span></a>
   <button className="nav-toggle" onClick={()=>setNavOpen(!navOpen)} aria-label={navOpen?'Close menu':'Open menu'} aria-expanded={navOpen} aria-controls="main-nav">{navOpen?<X/>:<Menu/>}</button>
   <nav id="main-nav" className={navOpen?'navigation is-open':'navigation'} aria-label="Main navigation">{pages.filter(item=>!item.footerOnly).map(item=><a key={item.id} href={item.path} aria-current={item.id===page.id?'page':undefined} onClick={()=>setNavOpen(false)}>{item.label}</a>)}</nav>
   <a href="/demo/" className="button primary header-button"><Gamepad2 size={17}/> PLAY THE DEMO</a>
  </header>
  <main id="main" className={home?"home-page":"interior-page"}>
   {!home && <h1 className="sr-only">{page.heading}</h1>}
   {home && <>
<section className="hero" id="top"><picture><source media="(max-width:650px)" srcSet="/assets/combat-hero-mobile.webp"/><img className="hero-background" src="/assets/hero.webp" alt="DEVPOOL in black armor and a red-trimmed coat, ready to strike in a fractured neon dream city" width="1672" height="941" fetchPriority="high"/></picture><div className="hero-overlay"/>
    <div className="hero-content"><p className="eyebrow">A DEV STUDIOS ORIGINAL <span className="eyebrow-divider"/> THE DEBUT GAME</p>
     <h1 className="sr-only">DEVPOOL: Sound of Combat — Official Game Site</h1><img className="hero-logo" src="/assets/devpool-logo.webp" alt="DEVPOOL: Sound of Combat" width="1000" height="400"/>
     <h2>BREAK THE DREAM.<br/><em>BRING THE FIGHT.</em></h2><p className="hero-copy">A cinematic action adventure.<br/>A universe of fighters. A story driven by sound.</p>
     <div className="hero-actions"><a href="/demo/" className="button primary"><Download size={19}/> {platform==='android'?'TRY THE ANDROID DEMO':platform==='mobile'?'EXPLORE THE DEMO':'PLAY THE WINDOWS DEMO'}</a><button className="button ghost" onClick={()=>setModal({type:'trailer'})}><Play size={17} fill="currentColor"/> WATCH GAMEPLAY</button></div>
     <p className="hero-meta"><Monitor size={15}/> MICROSOFT STORE · STEAM · ANDROID <span>FULL GAME TARGETING EARLY 2027</span></p>
    </div><div className="hero-footer"><span>ONE DREAM. EVERY FIGHT MATTERS.</span><a href="/fighters/">MEET THE FIGHTERS</a></div>
   </section>
   <div className="chapter-strip"><span>EXPLORE THE DREAM</span><b>STORY ADVENTURE</b><i/><b>1 VS 1 COMBAT</b><i/><b>CINEMATIC MUSIC VIDEOS</b></div>
      </>}
   {home && <section className="section hub-section"><p className="eyebrow">EXPLORE THE DEVPOOL UNIVERSE</p><h2>CHOOSE YOUR<br/><em>NEXT STOP.</em></h2><div className="hub-grid">{[
 {path:'/game/',image:'/worlds/nightfall.webp',title:'THE GAME',copy:'Enter the dream. Discover the story and the fight.'},
 {path:'/fighters/',image:'/characters/devpool.webp',title:'THE FIGHTERS',copy:'Meet all 16 faces of Sound of Combat.'},
 {path:'/worlds/',image:'/worlds/fractured-city.webp',title:'THE WORLDS',copy:'Nine settings. One impossible journey.'},
 {path:'/watch/',image:'/assets/gameplay-trailer-poster.jpg',title:'WATCH & LISTEN',copy:'Official gameplay, cinematics and the music album.'}
 ].map(item=><a className="hub-card" href={item.path} key={item.path}><img src={item.image} alt="" loading="lazy"/><div><h3>{item.title}</h3><p>{item.copy}</p></div></a>)}</div></section>}
   {home && <AlbumFeature compact/>}
   {page.id==='game' && <>
<section id="game" className="section introduction"><div><p className="eyebrow">WELCOME TO SOUND OF COMBAT</p><h2>THIS DREAM<br/>DOESN’T <em>PLAY NICE.</em></h2></div><div className="introduction-copy"><p className="lead">Step into the Sandman’s world.</p><p>Follow DEVPOOL through fractured cities, moonlit arenas and impossible stages. Explore in third person, face enemies along the way, then step into focused, one-on-one fights.</p><p>The story doesn’t stop at the edge of the arena. Cinematic music-video cutscenes carry the journey forward, turning each chapter into another part of the Sound of Combat universe.</p></div></section>
   <section className="experience-grid section" aria-label="The game experience"><article><img src="/worlds/nightfall.webp" alt="Nightfall’s moonlit fighting arena" loading="lazy" width="1600" height="900"/><div><Monitor/><h3>LIVE THE JOURNEY.</h3><p>Explore the levels, clear encounters and take on each chapter’s miniboss and main boss.</p></div></article><article><img src="/worlds/dev-studios.webp" alt="The industrial DEV Studios arena" loading="lazy" width="1600" height="900"/><div><Swords/><h3>MAKE IT PERSONAL.</h3><p>Single-lane arena combat, a full character roster and cinematic special-move cuts for DEVPOOL, DEV 404 and Aurelia.</p></div></article><article><img src="/assets/youtube-jphoDSUouZo.jpg" alt="The Null Director official cinematic" loading="lazy" width="480" height="360"/><div><Music2/><h3>FEEL THE STORY.</h3><p>Music and cinematics are part of the world. Watch the official videos and hear the dream for yourself.</p></div></article></section>
      </>}
   {page.id==='fighters' && <>
<section className="roster-section" id="fighters"><div className="section"><div className="section-heading"><div><p className="eyebrow">THE FIGHTERS OF SOUND OF COMBAT</p><h2>PICK A FACE.<br/><em>MEET THE DREAM.</em></h2></div><p>Every silhouette has a story.<br/>Explore the full 16-character lineup.</p></div>
    <div id="fighter-preview" className="fighter-stage" style={{'--fighter-accent':fighter.color}}><FighterVisual key={fighter.id} fighter={fighter} paused={paused} modalOpen={!!modal}/><div className="fighter-dossier" aria-live="polite"><p className="eyebrow">{fighter.role}</p><h3>{fighter.name}</h3><p className="fighter-realm">{fighter.realm}</p><p className="fighter-description">{fighter.description}</p><div className="fighter-actions"><button className="icon-button" aria-label="Previous fighter" onClick={()=>step(-1)}><ChevronLeft/></button><button className="icon-button" aria-label="Next fighter" onClick={()=>step(1)}><ChevronRight/></button><button className="motion-toggle" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>} {paused?'PLAY IDLE':'PAUSE IDLE'}</button></div><span className="dossier-note">Character showcase · Explore the roster below</span></div></div>
    <div className="roster-toolbar"><label htmlFor="fighter-search">FIND YOUR FIGHTER</label><input id="fighter-search" type="search" value={query} placeholder="Search by name or world" onChange={e=>setQuery(e.target.value)}/><span>{filtered.length} FIGHTERS</span></div>
    <div className="roster-grid" role="group" aria-label="Choose a character">{filtered.map(f=><button className={f.id===fighter.id?'roster-card selected':'roster-card'} key={f.id} aria-pressed={f.id===fighter.id} onClick={()=>selectFighter(fighters.findIndex(item=>item.id===f.id))}><img src={'/characters/'+f.id+'.webp'} alt="" width="160" height="200" loading="lazy"/><span>{f.name}</span></button>)}</div>{!filtered.length&&<p className="no-results" role="status">No fighters found. Try another name or world.</p>}
   </div></section>
      </>}
   {page.id==='watch' && <>
<section className="section media-section" id="watch"><div className="section-heading"><div><p className="eyebrow">THE OFFICIAL SCREENING ROOM</p><h2>WATCH THE FIGHT.<br/><em>HEAR THE DREAM.</em></h2></div><a className="text-link" href={channel} target="_blank" rel="noreferrer"><Youtube size={19}/> DEV STUDIOS ON YOUTUBE <ExternalLink size={15}/></a></div>
    <AlbumFeature onPlay={()=>setModal({type:'album'})}/>
    <button className="featured-trailer" onClick={()=>setModal({type:'trailer'})} aria-label="Watch the official DEVPOOL gameplay preview"><img src="/assets/gameplay-trailer-poster.jpg" alt="Actual DEVPOOL gameplay from the supplied preview" loading="lazy" width="1920" height="884"/><span className="trailer-shade"/><span className="play-circle"><Play fill="currentColor"/></span><span className="trailer-caption"><small>OFFICIAL GAMEPLAY PREVIEW</small><strong>THIS IS THE FIGHT.</strong><span>Actual game footage · 2 min 13 sec</span></span></button>
    <div className="film-grid">{films.map(f=><article className="film-card" key={f.id}><button className="film-image" onClick={()=>setModal({type:'youtube',film:f})} aria-label={'Watch '+f.title}><img src={'/assets/youtube-'+f.id+'.jpg'} alt={f.title+' official cinematic thumbnail'} width="480" height="360" loading="lazy"/><span className="play-circle small"><Play fill="currentColor"/></span></button><div className="film-copy"><p className="eyebrow">{f.label}</p><h3>{f.title}</h3><p>{f.description}</p><a href={'https://www.youtube.com/watch?v='+f.id} target="_blank" rel="noreferrer">WATCH ON YOUTUBE <ExternalLink size={14}/></a></div></article>)}</div>
   </section>
      </>}
   {page.id==='worlds' && <>
<section id="worlds" className="world-section"><div className="section"><div className="section-heading"><div><p className="eyebrow">THE UNIVERSE OF DEVPOOL</p><h2>A WORLD BEYOND<br/><em>YOUR NEXT FIGHT.</em></h2></div><p>One journey. Nine distinct settings.<br/>Explore the game’s arena backdrops.</p></div><div className="world-grid">{worlds.map((world,i)=><button key={world.id} className={'world-card '+(i===0?'world-featured':'')} onClick={()=>setModal({type:'world',world})} aria-label={'View '+world.name+' arena backdrop'}><img src={'/worlds/'+world.id+'.webp'} alt={world.name+' arena backdrop'} width="1600" height="900" loading="lazy"/><span className="world-gradient"/><span className="world-caption">{world.type&&<small>{world.type}</small>}<strong>{world.name}</strong><span>{world.caption}</span></span></button>)}</div></div></section>
      </>}
   {page.id==='demo' && <>
<section className="demo-section" id="demo"><img className="demo-background" src="/worlds/nightfall.webp" alt="" loading="lazy" width="1600" height="900"/><div className="demo-overlay"/><div className="section demo-content"><div><p className="eyebrow">YOUR FIRST FIGHT STARTS HERE</p><h2>STEP INTO<br/><em>NIGHTFALL.</em></h2><p className="lead">Play the complete first level.</p><p>Watch the opening film. Explore Nightfall. Face Knightmare and Sandman. Finish the chapter with its ending cinematic.</p><ul className="demo-features">{['Opening and ending story films','The full Nightfall level','Miniboss and main-boss fights','A separate install and saved progress'].map(item=><li key={item}><Check size={18}/>{item}</li>)}</ul></div><div className="download-panel"><span className="demo-badge"><Monitor size={18}/> {platform==='android'?'ANDROID TEST DEMO':'WINDOWS PC DEMO'}</span><h3>READY TO FIGHT?</h3><p>DEVPOOL: Sound of Combat<br/>Nightfall playable demo</p><DownloadButton platform={platform}/><div className="download-facts"><span>{platform==='android'?'Android 8+ · ARM64 · compatible GPU':'Windows 10 / 11 · 64-bit'}</span><span>Single-player demo</span><span>{platform==='android'?'One APK · Controller 19':'Install through Microsoft Store'}</span></div><p className="save-note"><ShieldCheck size={18}/> Your full-game installation and saves stay separate.</p><a className="checksum-link" href={platform==='android'?'/android-demo-checksums.txt':'/demo-checksums.txt'}>VIEW DOWNLOAD CHECKSUM</a></div></div></section>
<section className="section android-install" aria-labelledby="android-install-title"><p className="eyebrow">ANDROID PHONE TEST</p><h2 id="android-install-title">INSTALL THE <em>TEST BUILD.</em></h2><p>The Android demo is an early test build. Controller 19 adds 55% faster right-touch camera response, more forgiving invisible joystick touch areas, a pause-menu Controls guide and Bluetooth gamepad input support. Pair a compatible gamepad in Android settings, then return to the game. The Special Moves list and approved touch layout are retained. The approved texture detail is retained. The camera, balanced audio and full startup film are retained. Performance mode is selected automatically. Phone performance, video playback and compatibility are still being tested.</p><ol><li>On your Android phone, tap Download Android demo APK above. The download is about 889 MB; use Wi-Fi and allow space for installation.</li><li>Open the completed APK in Downloads and follow Android’s installation prompt. If prompted, allow this browser or Files app to install this APK, then turn that permission off afterward.</li><li>Already have the Android demo? Choose Update without uninstalling to keep your saved progress. Use SKIP VIDEO at the bottom right to jump past the story film.</li></ol><p><a className="checksum-link" href="/android-demo-compatibility.txt">VIEW COMPATIBILITY AND PROVISIONAL HARDWARE TARGETS</a></p><p>No iPhone or iPad version is available. Windows players can install the demo through Microsoft Store.</p></section>
      </>}
   {(home || page.id==='game') && <>
<section className="section studio-section"><p className="eyebrow">FROM DEV STUDIOS</p><h2>FIRST GAME.<br/><em>FULL VISION.</em></h2><div><p className="lead">A debut with its own voice.</p><p>DEVPOOL: Sound of Combat is the first game produced and created by DEV Studios, the digital entertainment side of Keystone Homeschool LLC.</p><p>Built around a distinctive cast, a world of dreamlike stages and a story carried through music, this is the beginning of the DEVPOOL game universe.</p><a className="text-link" href={channel} target="_blank" rel="noreferrer"><Youtube size={18}/> FOLLOW DEV STUDIOS</a><a className="text-link companion-link" href={companionGameUrl} target="_blank" rel="noreferrer">DEVPOOL ON DEV 404 <ExternalLink size={15}/></a></div></section>
      </>}
   {page.id==='demo' && <>
<section className="section faq-section"><div><p className="eyebrow">BEFORE YOU ENTER THE DREAM</p><h2>GOOD TO <em>KNOW.</em></h2></div><div className="faq-list"><details><summary>What can I play in the demo?</summary><p>The opening film, the complete Nightfall level, the Knightmare and Sandman fights, and the ending film. The other levels and Arcade modes belong to the full game.</p></details><details><summary>Can I download it on my phone?</summary><p>Yes, an Android test APK is available on Android phones and tablets. It is still being tested for performance and compatibility. Windows PCs use Microsoft Store. There is no iPhone or iPad version.</p></details><details><summary>Will the demo replace my full game?</summary><p>No. It has its own installation location and saved progress. Play Demo starts a fresh demo run.</p></details><details><summary>Where is the full game headed?</summary><p>The full game is targeting early 2027. The full game is coming to Microsoft Store and Steam for Windows PC, and to Android as a mobile app. Release dates and Android distribution details will be announced as testing progresses.</p></details></div></section>
      </>}
   {(page.id==='game' || page.id==='demo') && <SystemRequirements/>}
   {(home || page.id==='game') && <>
<section className="closing-section"><p className="eyebrow">THE DREAM IS JUST GETTING STARTED</p><h2>DON’T SLEEP<br/><em>ON DEVPOOL.</em></h2><div className="hero-actions"><a className="button primary" href="/demo/"><Download size={18}/> PLAY THE DEMO</a><a className="button ghost" href={channel} target="_blank" rel="noreferrer"><Youtube size={19}/> FOLLOW THE JOURNEY</a></div><div className="platform-list"><span>WINDOWS PC <b>DEMO AVAILABLE</b></span><span>MICROSOFT STORE</span><span>STEAM</span><span>ANDROID <b>MOBILE APP COMING</b></span></div><p className="platform-note"><a href="/game/#system-requirements">VIEW PC &amp; ANDROID REQUIREMENTS</a></p><p className="platform-note">Full game coming to Microsoft Store and Steam for PC, and to Android mobile · Release timing subject to confirmation</p></section>
     </>}
    {page.id==='privacy' && <PrivacyPage/>}
   {page.id==='support' && <SupportPage/>}
   {page.id==='not-found' && <section className="section not-found"><p className="eyebrow">PAGE NOT FOUND</p><h2>LOST IN<br/><em>THE DREAM?</em></h2><p>This page does not exist. Head back to the DEVPOOL hub to find your next fight.</p><a className="button primary" href="/">RETURN HOME</a></section>}
  </main>
  <footer className="site-footer"><a className="wordmark" href="/">DEVPOOL<span>SOUND OF COMBAT</span></a><div><p>DEV STUDIOS · KEYSTONE HOMESCHOOL LLC</p><small>© {new Date().getFullYear()} Keystone Homeschool LLC. All rights reserved.</small></div><nav aria-label="Footer"><a href={channel} target="_blank" rel="noreferrer">YOUTUBE</a><a href={companionGameUrl} target="_blank" rel="noreferrer">DEV 404 GAME PAGE</a><a href="/demo/">THE DEMO</a><a href="/game/#system-requirements">SYSTEM REQUIREMENTS</a><a href="/watch/#album">MUSIC</a><a href="/privacy/" aria-current={page.id==='privacy'?'page':undefined}>PRIVACY</a><a href="/support/" aria-current={page.id==='support'?'page':undefined}>SUPPORT</a></nav></footer>
  <dialog ref={dialog} className="media-dialog" aria-labelledby="dialog-title" onCancel={close} onClose={close} onClick={e=>{if(e.target===e.currentTarget)close();}}><div className="dialog-header"><h2 id="dialog-title">{modal?.type==='trailer'?'Official gameplay preview':modal?.type==='youtube'?modal.film.title:modal?.type==='world'?modal.world.name:modal?.type==='album'?album.title+' — Official Album':'Media viewer'}</h2><button className="icon-button" aria-label="Close viewer" onClick={close}><X/></button></div>
   {modal?.type==='trailer'&&<video className="trailer-video" controls playsInline autoPlay preload="metadata" poster="/assets/gameplay-trailer-poster.jpg"><source media="(max-width:700px)" src="/media/gameplay-mobile.mp4" type="video/mp4"/><source src="/media/official-gameplay-trailer.mp4" type="video/mp4"/>Your browser cannot play this video. <a href="/media/official-gameplay-trailer.mp4">Open gameplay video</a>.</video>}
   {modal?.type==='youtube'&&<><iframe className="youtube-player" src={'https://www.youtube-nocookie.com/embed/'+modal.film.id+'?autoplay=1&rel=0'} title={modal.film.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/><p className="dialog-note"><a href={'https://www.youtube.com/watch?v='+modal.film.id} target="_blank" rel="noreferrer">Watch on YouTube</a></p></>}
   {modal?.type==='album'&&<><iframe className="youtube-player" src={album.embedUrl} title={album.title+' official music album playlist'} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/><p className="dialog-note">If YouTube requires sign-in or playback is unavailable here, <a href={album.url} target="_blank" rel="noreferrer">listen to the album on YouTube</a>.</p></>}
   {modal?.type==='world'&&<><img className="world-full" src={'/worlds/'+modal.world.id+'.webp'} alt={modal.world.name+' arena backdrop'}/><p className="dialog-note">{modal.world.caption} · Arena backdrop artwork</p></>}

  </dialog>
 </>;
}
