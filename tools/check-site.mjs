import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const home=read('index.html');
const context=vm.createContext({});
vm.runInContext(read('assets/copy.js')+';this.copy=SITE_COPY;',context);
const copy=context.copy;
assert.equal(Object.keys(copy).length,8);
const bindings=[...home.matchAll(/data-i18n="([^"]+)"/g)].map(m=>m[1]);
for(const [lang,d] of Object.entries(copy)){
 for(const key of bindings){let v=d;for(const part of key.split('.'))v=v?.[part];assert.equal(typeof v,'string',`${lang}: ${key}`);assert.ok(v.length);}
 for(const stage of ['compose','detail','search'])assert.ok(fs.existsSync(path.join(root,`assets/screenshots/${lang}-${stage}.webp`)),`${lang}-${stage}`);
 assert.ok(d.storeApple&&d.storeGoogle);
}
for(const file of ['index.html','faq/index.html','privacy/index.html','contact/index.html']){
 for(const m of read(file).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
  const src=m[1].match(/src="([^"]+)"/);
  if(src){if(!src[1].startsWith('https:'))new vm.Script(read(src[1]),{filename:src[1]});}
  else new vm.Script(m[2],{filename:file});
 }
}
assert.equal((home.match(/https:\/\/apps.apple.com\/app\/humandrive\/id6826988562/g)||[]).length,2);
assert.equal((home.match(/https:\/\/play.google.com\/store\/apps\/details\?id=com.winterbirds.humandrive/g)||[]).length,2);
for(const m of home.matchAll(/<img\b[^>]*data-screen[^>]*>/g)){
 assert.ok(/width="720" height="1404"/.test(m[0]));
 assert.ok(/loading="(eager|lazy)"/.test(m[0]));
 assert.ok(!/src=/.test(m[0]),'Only the selected language should be loaded');
}
for(const target of ['faq/index.html','contact/index.html','privacy/index.html'])assert.ok(fs.existsSync(path.join(root,target)));
console.log(`PASS: four-page JavaScript syntax, ${bindings.length} bindings × 8 languages, 24 captures, 4 direct store links, image dimensions/loading.`);
// Exercise initialization and language changes without browser storage, including URL priority.
for (const scenario of [
  {query:'',saved:null,expected:'en'},
  {query:'ko',saved:'de',expected:'ko'},
  {query:'zh-CN',saved:null,expected:'zh-Hans'},
  {query:'pt',saved:null,expected:'pt-BR'},
  {query:'unknown',saved:'ko',expected:'en'},
  {query:'constructor',saved:null,expected:'en'},
  {query:'fr',saved:null,expected:'fr',blocked:true},
  {query:'',saved:'ja',expected:'ja'},
]) {
  const language={value:'',addEventListener(){}};
  const meta={content:''};
  const texts=bindings.map(key=>({dataset:{i18n:key},textContent:''}));
  const screens=['compose','detail','search'].map(stage=>({dataset:{screen:stage}}));
  const links=['faq/','privacy/','contact/'].map(p=>({href:'http://localhost/'+p}));
  const stores=['apple','google'].map(store=>({dataset:{store},setAttribute(k,v){this[k]=v;}}));
  const document={documentElement:{lang:''},getElementById(){return language;},querySelector(){return meta;},querySelectorAll(selector){return {'[data-i18n]':texts,'[data-screen]':screens,'[data-screen-link]':[],'[data-local-link]':links,'[data-store]':stores}[selector];}};
  const context=vm.createContext({document,URL,location:{href:'http://localhost/?'+(scenario.query?'lang='+scenario.query:'')},history:{replaceState(){}},localStorage:{getItem(){if(scenario.blocked)throw Error('blocked');return scenario.saved;},setItem(){if(scenario.blocked)throw Error('blocked');}}});
  vm.runInContext(read('assets/copy.js')+'\n'+read('assets/home.js'),context);
  assert.equal(document.documentElement.lang,scenario.expected);
  for(const lang of Object.keys(copy)){
    vm.runInContext(`applyLang(${JSON.stringify(lang)})`,context);
    assert.equal(document.documentElement.lang,lang);
    assert.ok(texts.every(x=>x.textContent.length>0));
    assert.ok(screens.every(x=>x.src.startsWith('assets/screenshots/'+lang+'-')&&x.alt));
    assert.ok(links.every(x=>new URL(x.href).searchParams.get('lang')===lang));
    assert.ok(stores.every(x=>x['aria-label'].includes('HumanDrive')));
  }
}
console.log('PASS: URL/storage/default priority, aliases, unknown-language fallback, blocked storage, all-language images/links/accessible names.');


