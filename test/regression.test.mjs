import test from 'node:test';import assert from 'node:assert/strict';import {renderEmail} from '../src/index.mjs';
const base={brand:'Demo',heading:'Example',paragraphs:['Hello']};
test('sparse content rejected',()=>assert.throws(()=>renderEmail({...base,paragraphs:Array(1)})));
test('rejects credentials embedded in HTTPS CTA',()=>assert.throws(()=>renderEmail({...base,cta:{label:'Go',url:'https://name:password@example.com/'}})));
test('HTML escapes content and query attribute separators',()=>{const r=renderEmail({...base,brand:'<b>',cta:{label:'<click>',url:'https://example.com/?a=1&b=2'}});assert.ok(r.html.includes('&lt;b&gt;'));assert.ok(r.html.includes('&amp;b=2'));assert.ok(r.html.includes('&lt;click&gt;'));assert.ok(r.text.includes('<click>'))});
test('RTL metadata is explicit',()=>assert.match(renderEmail({...base,lang:'ar'}).html,/lang="ar" dir="rtl"/));
