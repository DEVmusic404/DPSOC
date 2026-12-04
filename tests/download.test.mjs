import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultDemoDownloadUrl,isExternalDownload} from '../src/download.js';
test('Public demo uses the supplied Drive file',()=>{
 const url=new URL(defaultDemoDownloadUrl);
 assert.equal(url.hostname,'drive.usercontent.google.com');
 assert.equal(url.searchParams.get('id'),'1m8eJZmYamqRksJtXQfyRFQTlXwhFtAIX');
 assert.equal(url.searchParams.get('export'),'download');
 assert.equal(isExternalDownload(defaultDemoDownloadUrl),true);
 assert.equal(isExternalDownload('/downloads/demo.exe'),false);
});
