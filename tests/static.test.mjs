import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
test('inline script parses',()=>{assert.ok(script);assert.doesNotThrow(()=>new Function(script));});
test('existing interface markers remain',()=>{for(const id of ["sidebar","recent","menu","panel","result","question","runButton","modelSize","localModel","newChat","canvas","pptTitle","pptSlides"])assert.ok(html.includes('id="'+id+'"'),id);});
test('core functions remain',()=>{for(const name of ["run","toggleTools","openMode","startConversation","renderChat","exportPpt","quizGrade","readFile","clearHistory"])assert.match(script,new RegExp('function\\s+'+name+'\\('));});
test('named inline click handlers resolve',()=>{for(const m of html.matchAll(/onclick="(\w+)\(/g))assert.match(script,new RegExp('function\\s+'+m[1]+'\\('));});
