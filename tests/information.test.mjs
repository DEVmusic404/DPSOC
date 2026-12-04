import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supportEmail,supportEmailHref} from '../src/contact.js';
test('Privacy and support publish the owner-approved contact',()=>{
 assert.equal(supportEmail,'DEVMUSIC404@GMAIL.COM');
 for(const route of ['privacy','support']){
  const html=readFileSync(`dist/${route}/index.html`,'utf8');
  assert.ok(html.includes(`href="${supportEmailHref}"`));
  assert.ok(html.includes('Keystone Homeschool LLC'));
  assert.ok(html.includes('href="/privacy/"'));
  assert.ok(html.includes('href="/support/"'));
  assert.ok(!html.includes('<form'));
 }
});
test('Privacy policy covers the demo and its actual external services',()=>{
 const html=readFileSync('dist/privacy/index.html','utf8');
 for(const text of ['local saves','Google Drive','Microsoft Store','YouTube','Gmail','Retention','December 3, 2026'])assert.ok(html.includes(text),text);
});
