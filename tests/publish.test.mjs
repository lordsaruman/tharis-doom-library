import assert from 'node:assert/strict';
import {preparePublication} from '../src/publish.mjs';
const v={format:'tharis-forge-card',version:1,id:'draft',data:{libraryCardId:'card-1',image:'data:image/webp;base64,AA',fieldSource:'original'}};
const p=preparePublication(v);
assert.equal(p.path,'cartas/card-1.tharis.json');
assert.deepEqual(JSON.parse(p.content),v);
assert.throws(()=>preparePublication({...v,data:{libraryCardId:'../bad'}}));
assert.throws(()=>preparePublication({...v,version:2}));
