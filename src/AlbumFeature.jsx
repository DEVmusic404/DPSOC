import React from 'react';
import {Play,Music2,ExternalLink} from 'lucide-react';
import {album} from './content';

export default function AlbumFeature({onPlay,compact=false}) {
 if(compact) return <section className="section album-teaser" aria-label="Official DEVPOOL music album">
  <img src={album.cover} alt="DEVPOOL: Sound of Combat official original game soundtrack cover" width="1200" height="1200" loading="lazy"/>
  <div><p className="eyebrow">THE OFFICIAL MUSIC ALBUM</p><h3>THE SOUND BEHIND THE FIGHT.</h3><p>Take the dream with you. Listen to the official DEVPOOL: Sound of Combat album.</p><a className="button primary" href="/watch/#album"><Music2 size={19}/> EXPLORE THE ALBUM</a></div>
 </section>;
 return <section className="official-album" id="album" aria-labelledby="album-title">
  <button className="album-cover" onClick={onPlay} aria-label="Play the official DEVPOOL music album">
   <img src={album.cover} alt="DEVPOOL: Sound of Combat original game soundtrack album cover" width="1200" height="1200" loading="lazy"/>
   <span className="play-circle"><Play fill="currentColor"/></span>
  </button>
  <div className="album-copy"><p className="eyebrow">THE OFFICIAL MUSIC ALBUM</p><h3 id="album-title">DEVPOOL:<br/><em>SOUND OF COMBAT.</em></h3>
   <p className="lead">The sound behind the fight.</p><p>Listen to the official game album through the complete YouTube playlist. Bring the music of the DEVPOOL universe into your next session.</p>
   <div className="hero-actions"><button className="button primary" onClick={onPlay}><Music2 size={19}/> LISTEN TO THE ALBUM</button><a className="text-link" href={album.url} target="_blank" rel="noreferrer">OPEN ON YOUTUBE <ExternalLink size={16}/></a></div>
   <p className="album-note">The YouTube player loads only when you press play. Use the player’s controls to move between tracks.</p>
  </div>
 </section>;
}
