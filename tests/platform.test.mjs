import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyPlatform, downloadState } from '../src/platform.js';
const devices = [
 ['Windows 11 Chrome',{userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0',platform:'Win32'},'windows'],
 ['Windows touchscreen PC',{userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',platform:'Win32',maxTouchPoints:10},'windows'],
 ['iPhone',{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile',platform:'iPhone'},'mobile'],
 ['Android phone',{userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 9) Mobile',platform:'Linux armv8l'},'android'],
 ['Android tablet',{userAgent:'Mozilla/5.0 (Linux; Android 14; Tablet)',platform:'Linux armv8l'},'android'],
 ['iPad desktop browser mode',{userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) Safari',platform:'MacIntel',maxTouchPoints:5},'mobile'],
 ['Windows Phone',{userAgent:'Mozilla/5.0 (Windows Phone 10.0; Android 6.0; Microsoft; Mobile)'},'mobile'],
 ['macOS desktop',{userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)',platform:'MacIntel'},'other'],
 ['Linux desktop',{userAgent:'Mozilla/5.0 (X11; Linux x86_64)',platform:'Linux x86_64'},'other'],
 ['Client-hints mobile override',{userAgent:'Windows NT 10.0',platform:'Win32',mobile:true},'mobile'],
 ['Unidentified browser',{},'other']
];
for (const [name,input,expected] of devices) test(name,()=>{
 const result=classifyPlatform(input);assert.equal(result,expected);
 assert.equal(downloadState(result,true).enabled,['windows','android'].includes(expected));
});
test('Unknown initial device cannot download',()=>assert.equal(downloadState(null,true).enabled,false));
test('Unpublished download does not become a broken link',()=>assert.equal(downloadState('windows',false).enabled,false));
test('Available Windows build enables the demo',()=>assert.equal(downloadState('windows',true).enabled,true));

test('Android test download is available independently of Windows configuration',()=>assert.equal(downloadState('android',false).enabled,true));
