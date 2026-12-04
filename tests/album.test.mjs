import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {album} from '../src/content.js';
test('Album links use the exact supplied playlist and privacy-enhanced embed',()=>{
 const url=new URL(album.url),embed=new URL(album.embedUrl);
 assert.equal(url.searchParams.get('list'),'OLAK5uy_lqnkgUyGcXayOaoijr_nG6g6W0iuTOqu0');
 assert.equal(embed.hostname,'www.youtube-nocookie.com');
 assert.equal(embed.pathname,'/embed/videoseries');
 assert.equal(embed.searchParams.get('list'),url.searchParams.get('list'));
 assert.ok(existsSync('public'+album.cover));
});
test('Album is discoverable from Home, Watch and the footer without loading a player',()=>{
 const home=readFileSync('dist/index.html','utf8'),watch=readFileSync('dist/watch/index.html','utf8');
 assert.ok(home.includes('EXPLORE THE ALBUM'));assert.ok(home.includes('href="/watch/#album"'));
 assert.ok(watch.includes('id="album"'));assert.ok(watch.includes('LISTEN TO THE ALBUM'));
 assert.ok(watch.includes(album.url.replaceAll('&','&amp;')));
 assert.ok(!home.includes('<iframe'));assert.ok(!watch.includes('<iframe'));
 assert.ok(readFileSync('dist/privacy/index.html','utf8').includes('official album playlist'));
});
