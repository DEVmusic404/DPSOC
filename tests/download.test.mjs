import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultDemoDownloadUrl,androidDemoDownloadUrl,isExternalDownload} from '../src/download.js';
test('Public demo uses the official Microsoft Store listing',()=>{
 const url=new URL(defaultDemoDownloadUrl);
 assert.equal(url.hostname,'apps.microsoft.com');
 assert.equal(url.pathname,'/detail/9P47RS347K3R');
 assert.equal(url.searchParams.get('hl'),'en-us');
 assert.equal(isExternalDownload(defaultDemoDownloadUrl),true);
 assert.equal(isExternalDownload('/downloads/demo.exe'),false);
});

test('Android download uses the published Controller 19 APK release',()=>{const url=new URL(androidDemoDownloadUrl);assert.equal(url.hostname,'github.com');assert.ok(url.pathname.endsWith('/android-demo-controller19/DEVPOOL-Demo-Android-Controller19.apk'));});
