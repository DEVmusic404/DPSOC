import {siteOrigin} from './pages.js';
import {album,films,channel,companionGameUrl} from './content.js';
import {supportEmail} from './contact.js';

export function structuredDataForPage(page) {
 const studioId=siteOrigin+'/#studio',gameId=siteOrigin+'/#game',websiteId=siteOrigin+'/#website';
 const pageUrl=siteOrigin+page.path;
 const filmUrl=film=>'https://www.youtube.com/watch?v='+film.id;
 const albumId=album.url;
 const graph=[
  {'@type':'Organization','@id':studioId,name:'DEV Studios',legalName:'Keystone Homeschool LLC',url:siteOrigin+'/',sameAs:[channel],contactPoint:{'@type':'ContactPoint',contactType:'customer support',email:supportEmail,url:siteOrigin+'/support/'}},
  {'@type':'WebSite','@id':websiteId,name:'DEVPOOL: Sound of Combat',url:siteOrigin+'/',publisher:{'@id':studioId}},
  {'@type':'VideoGame','@id':gameId,name:'DEVPOOL: Sound of Combat',url:siteOrigin+'/',description:'A cinematic action adventure and arena fighter from DEV Studios. Explore the characters, watch official gameplay and cinematics, and try the Nightfall demo. The full game is planned for Microsoft Store and Steam on PC, and for Android mobile.',image:siteOrigin+'/assets/social-cover.jpg',genre:['Action adventure','Fighting'],gamePlatform:['Windows PC','Android'],operatingSystem:['Windows','Android'],author:{'@id':studioId},sameAs:[companionGameUrl],subjectOf:[...films.map(film=>({'@id':filmUrl(film)})),{'@id':albumId}]},
  {'@type':'WebPage','@id':pageUrl+'#page',url:pageUrl,name:page.title,description:page.description,isPartOf:{'@id':websiteId},about:{'@id':['privacy','support'].includes(page.id)?studioId:gameId},relatedLink:[companionGameUrl,channel],breadcrumb:{'@id':pageUrl+'#breadcrumb'}},
  {'@type':'BreadcrumbList','@id':pageUrl+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteOrigin+'/'},...(page.id==='home'?[]:[{'@type':'ListItem',position:2,name:page.label || page.heading,item:pageUrl}])]},
 ];
 if(page.id==='watch') {
  const videos=films.map(film=>({'@type':'VideoObject','@id':filmUrl(film),url:filmUrl(film),name:film.title,description:film.description,thumbnailUrl:[siteOrigin+'/assets/youtube-'+film.id+'.jpg'],uploadDate:film.uploadDate,embedUrl:'https://www.youtube-nocookie.com/embed/'+film.id,publisher:{'@id':studioId},about:{'@id':gameId},isPartOf:{'@id':pageUrl+'#page'}}));
  const music={'@type':'MusicAlbum','@id':albumId,name:album.title,description:'The official DEVPOOL: Sound of Combat original game soundtrack.',url:album.url,image:siteOrigin+album.cover,about:{'@id':gameId},mainEntityOfPage:siteOrigin+'/watch/#album'};
  graph.push(...videos,music,{'@type':'ItemList','@id':pageUrl+'#media',name:'Official DEVPOOL cinematics and music album',itemListElement:[...videos,music].map((item,index)=>({'@type':'ListItem',position:index+1,item:{'@id':item['@id']}}))});
  graph.find(item=>item['@type']==='WebPage').mainEntity={'@id':pageUrl+'#media'};
 }
 return {'@context':'https://schema.org','@graph':graph};
}
