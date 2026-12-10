import test from 'node:test';import assert from 'node:assert/strict';import {renderVerifiedEmail} from '../src/index.mjs';
const m={brand:'Demo',heading:'Review',paragraphs:['Ready'],cta:{label:'View',url:'https://example.invalid/review'}};
const p={allowedOrigins:['https://example.invalid']};
test('explicit matching origin',()=>assert.match(renderVerifiedEmail(m,p).html,/example.invalid/));
test('lookalike host and alternate port rejected',()=>{for(const url of ['https://example.invalid.evil.invalid/','https://example.invalid:444/','https://evil.invalid/'])assert.throws(()=>renderVerifiedEmail({...m,cta:{...m.cta,url}},p),RangeError);});
test('missing policy and path allowlist rejected',()=>{assert.throws(()=>renderVerifiedEmail(m),TypeError);assert.throws(()=>renderVerifiedEmail(m,{allowedOrigins:['https://example.invalid/path']}),RangeError);});
test('bounded content and sparse array',()=>{assert.throws(()=>renderVerifiedEmail({...m,heading:'x'.repeat(201)},p),TypeError);assert.throws(()=>renderVerifiedEmail({...m,paragraphs:Array(1)},p),TypeError);});
test('RTL still escaped',()=>{const r=renderVerifiedEmail({...m,lang:'ar',paragraphs:['<script>']},p);assert.match(r.html,/dir="rtl"/);assert.match(r.html,/&lt;script&gt;/);});