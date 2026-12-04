import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fighters, films, worlds } from '../src/content.js';
test('Full roster uses unique identities and corrected miniboss names',()=>{
 assert.equal(fighters.length,16);assert.equal(new Set(fighters.map(f=>f.id)).size,16);
 assert.ok(fighters.some(f=>f.name==='KNIGHTMARE'));assert.ok(fighters.some(f=>f.name==='SOUND SYSTEM'));
 assert.ok(!fighters.some(f=>f.name==='EMERALD WARDEN'));
});
test('Every fighter has a real portrait and prepared video',()=>{
 for(const f of fighters){assert.ok(existsSync('public/characters/'+f.id+'.webp'),f.name);assert.ok(existsSync('public/media/characters/'+f.id+'.mp4'),f.name);}
});
test('Official cinematics match the supplied video IDs',()=>assert.deepEqual(films.map(f=>f.id),['jphoDSUouZo','BrD7vTBC25Q']));
test('Every world has its game backdrop',()=>{assert.equal(worlds.length,9);for(const w of worlds)assert.ok(existsSync('public/worlds/'+w.id+'.webp'));});
test('Production SEO contains real pre-rendered content',()=>{
 const html=readFileSync('dist/index.html','utf8');assert.match(html,/rel="canonical" href="https:\/\/www\.devpoolsoundofcombat\.com\/"/);
 assert.match(html,/application\/ld\+json/);assert.match(html,/KNIGHTMARE/);assert.match(html,/SOUND SYSTEM/);assert.match(html,/FIRST GAME/);
 assert.equal((html.match(/<h1/g)||[]).length,1);assert.match(readFileSync('public/robots.txt','utf8'),/sitemap\.xml/);
});
test('No source media file exceeds GitHub’s normal file limit',()=>{
 for(const f of fighters)assert.ok(statSync('public/media/characters/'+f.id+'.mp4').size<100*1024*1024);
 assert.ok(statSync('public/media/official-gameplay-trailer.mp4').size<100*1024*1024);
});
