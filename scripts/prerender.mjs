import fs from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';
const html=await fs.readFile('dist/index.html','utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('Prerender root marker missing');
await fs.writeFile('dist/index.html',html.replace('<div id="root"></div>','<div id="root">'+render()+'</div>'));
console.log('Prerendered official game hub for search engines and fast first paint.');
