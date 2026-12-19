import {readFile} from 'node:fs/promises';
const langs=['ko','en','ja'];
const dictionaries=Object.fromEntries(await Promise.all(langs.map(async lang=>[lang,JSON.parse(await readFile(new URL('../diamond-dev/locales/'+lang+'.json',import.meta.url),'utf8'))])));
const keys=Object.keys(dictionaries.ko);
let errors=0;
for(const lang of langs){
 const data=dictionaries[lang];
 const missing=keys.filter(k=>!Object.hasOwn(data,k));
 const extra=Object.keys(data).filter(k=>!Object.hasOwn(dictionaries.ko,k));
 const invalid=Object.keys(data).filter(k=>typeof data[k]!=='string'||!data[k].trim());
 const placeholders=s=>[...s.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort().join(',');
 const mismatched=keys.filter(k=>typeof data[k]==='string'&&placeholders(dictionaries.ko[k])!==placeholders(data[k]));
 const unchanged=lang==='ko'?[]:keys.filter(k=>/[가-힣]/.test(k)&&data[k]===dictionaries.ko[k]);
 errors+=missing.length+extra.length+invalid.length+mismatched.length;
 console.log(JSON.stringify({lang,count:Object.keys(data).length,missing,extra,invalid,mismatched,unchanged},null,2));
}
if(errors)process.exitCode=1;
else console.log('Locale dictionary integrity passed. This does not establish full UI coverage or translation accuracy.');
