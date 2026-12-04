import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {pages,pageForPath,siteOrigin} from '../src/pages.js';
for(const page of pages) test(`${page.label} is a real standalone page with its own SEO`,()=>{
 const html=readFileSync(page.id==='home'?'dist/index.html':`dist/${page.id}/index.html`,'utf8');
 assert.ok(html.includes(`href="${siteOrigin+page.path}"`));
 assert.ok(html.includes(page.title.replaceAll('&','&amp;')));
 assert.equal((html.match(/<h1/g)||[]).length,1);
 assert.match(html,/aria-current="page"/);
 assert.equal(pageForPath(page.path).id,page.id);
 if(page.id!=='home')assert.equal(pageForPath('/'+page.id).id,page.id);
 for(const item of pages)assert.ok(html.includes(`href="${item.path}"`));
 assert.ok(readFileSync('dist/sitemap.xml','utf8').includes(siteOrigin+page.path));
});
test('Each feature lives on its dedicated page',()=>{
 const read=id=>readFileSync(id==='home'?'dist/index.html':`dist/${id}/index.html`,'utf8');
 for(const id of ['game','fighters','worlds','watch','demo']){
  assert.ok(read(id).includes(`id="${id}"`));
  assert.ok(!read('home').includes(`id="${id}"`));
 }
 assert.match(read('fighters'),/KNIGHTMARE/);assert.match(read('fighters'),/SOUND SYSTEM/);
 assert.ok(!read('watch').includes('id="fighter-preview"'));
});
test('Unknown paths have a useful noindex 404 page',()=>{
 assert.equal(pageForPath('/missing/').id,'not-found');
 assert.ok(existsSync('dist/404.html'));assert.match(readFileSync('dist/404.html','utf8'),/noindex,follow/);
});
