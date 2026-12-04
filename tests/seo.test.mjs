import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pages,siteOrigin} from '../src/pages.js';
import {album,channel,companionGameUrl,films} from '../src/content.js';
import {structuredDataForPage} from '../src/seo.js';
test('Game and studio identities link to the right external representations',()=>{
 const graph=structuredDataForPage(pages[0])['@graph'];
 assert.deepEqual(graph.find(item=>item['@type']==='VideoGame').sameAs,[companionGameUrl]);
 assert.deepEqual(graph.find(item=>item['@type']==='Organization').sameAs,[channel]);
 assert.ok(!graph.find(item=>item['@type']==='VideoGame').sameAs.includes(album.url));
});
test('Watch page marks up verified films and the official album',()=>{
 const graph=structuredDataForPage(pages.find(p=>p.id==='watch'))['@graph'];
 const videos=graph.filter(item=>item['@type']==='VideoObject');assert.equal(videos.length,2);
 for(const film of films){
  const video=videos.find(v=>v.url.endsWith(film.id));
  assert.equal(video.uploadDate,film.uploadDate);assert.ok(!Number.isNaN(Date.parse(video.uploadDate)));
  assert.ok(video.embedUrl.endsWith(film.id));assert.ok(video.thumbnailUrl[0].startsWith(siteOrigin));
 }
 assert.equal(graph.find(item=>item['@type']==='MusicAlbum').url,album.url);
 assert.ok(!graph.find(item=>item['@type']==='MusicAlbum').numTracks);
});
test('Every built page has valid structured data, visible cross-links and its own canonical',()=>{
 for(const page of pages){
  const html=readFileSync(page.id==='home'?'dist/index.html':`dist/${page.id}/index.html`,'utf8');
  const match=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);assert.ok(match);
  const graph=JSON.parse(match[1]);assert.equal(graph['@context'],'https://schema.org');
  assert.ok(html.includes(`href="${companionGameUrl}"`));assert.ok(html.includes(`href="${channel}"`));
  assert.ok(html.includes(`rel="canonical" href="${siteOrigin+page.path}"`));
  if(page.id!=='watch')assert.ok(!graph['@graph'].some(item=>item['@type']==='VideoObject'));
 }
});
