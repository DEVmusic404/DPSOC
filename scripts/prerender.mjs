import fs from 'node:fs/promises';
import path from 'node:path';
import { render } from '../.ssr/entry-server.js';
import { pages, notFoundPage, siteOrigin } from '../src/pages.js';
const template=await fs.readFile('dist/index.html','utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('Prerender root marker missing');
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for (const page of [...pages,notFoundPage]) {
 const url=siteOrigin+page.path;
 let html=template.replace(/<title>.*?<\/title>/,`<title>${escape(page.title)}</title>`);
 html=html.replace(/(<meta name="description" content=")[^"]*/,`$1${escape(page.description)}`)
  .replace(/(<link rel="canonical" href=")[^"]*/,`$1${url}`)
  .replace(/(<meta property="og:url" content=")[^"]*/,`$1${url}`);
 for (const attr of ['property="og:title"','name="twitter:title"']) html=html.replace(new RegExp(`(<meta ${attr} content=")[^"]*`),`$1${escape(page.title)}`);
 for (const attr of ['property="og:description"','name="twitter:description"']) html=html.replace(new RegExp(`(<meta ${attr} content=")[^"]*`),`$1${escape(page.description)}`);
 html=html.replace(/(<script type="application\/ld\+json">)(.*?)(<\/script>)/,(_,open,json,close)=>{
  const graph=JSON.parse(json);
  graph['@graph'].push({'@type':'WebPage','@id':url+'#page',url,name:page.title,description:page.description,isPartOf:{'@id':siteOrigin+'/#website'}});
  return open+JSON.stringify(graph)+close;
 });
 if(page.id==='not-found') html=html.replace('index,follow,max-image-preview:large','noindex,follow');
 html=html.replace('<div id="root"></div>','<div id="root">'+render(page.path)+'</div>');
 const target=page.id==='home'?'dist/index.html':page.id==='not-found'?'dist/404.html':path.join('dist',page.id,'index.html');
 await fs.mkdir(path.dirname(target),{recursive:true});
 await fs.writeFile(target,html);
}
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(page=>'<url><loc>'+siteOrigin+page.path+'</loc></url>').join('')+'</urlset>\n';
await fs.writeFile('dist/sitemap.xml',sitemap);
console.log('Prerendered six standalone pages, route SEO, sitemap and a 404 page.');
