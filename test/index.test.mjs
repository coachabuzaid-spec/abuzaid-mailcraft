import test from 'node:test';import assert from 'node:assert/strict';
import {renderEmail,escapeHtml} from '../src/index.mjs';
const base={brand:'Example',heading:'Hello',paragraphs:['A message']};
test('HTML escapes injection',()=>assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;'));
test('render escaped content',()=>assert.ok(renderEmail({...base,paragraphs:['<img src=x>']}).html.includes('&lt;img src=x&gt;')));
test('RTL and plain text',()=>{const r=renderEmail({...base,lang:'ar'});assert.ok(r.html.includes('dir="rtl"'));assert.ok(r.text.includes('A message'))});
test('HTTPS CTA',()=>{const r=renderEmail({...base,cta:{label:'Open',url:'https://example.com/?x=1&y=2'}});assert.ok(r.html.includes('&amp;y=2'));assert.ok(r.text.includes('https://example.com/'))});
test('dangerous links rejected',()=>{for(const url of ['javascript:alert(1)','http://example.com','https://user:secret@example.com'])assert.throws(()=>renderEmail({...base,cta:{label:'Open',url}}))});
test('bad inputs rejected',()=>assert.throws(()=>renderEmail({...base,paragraphs:[{}]})));
