/* SLGG localization foundation. UI labels only; never mutate game data. */
(function(root){
  'use strict';
  const languages=['ko','en','ja'];
  const messages={
    ko:{brand:'슬키지지',language:'언어',settings:'환경설정',help:'도움말 다시보기',news:'새로운 기능',install:'앱 설치',title:'슬키지지 SLGG | 성장 플래너',preview:'다국어 지원 준비 중'},
    en:{brand:'SLGG',language:'Language',settings:'Settings',help:'View tutorial again',news:"What's new",install:'Install app',title:'SLGG | Slayer Legend Growth Planner',preview:'Localization in progress'},
    ja:{brand:'SLGG',language:'言語',settings:'設定',help:'チュートリアルをもう一度見る',news:'新機能',install:'アプリをインストール',title:'SLGG | 成長プランナー',preview:'多言語対応を準備中'}
  };
  const localeBase=new URL('./locales/',document.currentScript.src);
  const dictionaries=new Map([['ko',{}]]);
  const pending=new Map();
  let uiLabels={};
  function loadDictionary(lang){
    if(dictionaries.has(lang))return Promise.resolve(dictionaries.get(lang));
    if(!pending.has(lang))pending.set(lang,fetch(new URL(lang+'.json',localeBase)).then(res=>{
      if(!res.ok)throw new Error('Locale HTTP '+res.status);
      return res.json();
    }).then(data=>{
      if(!data||Array.isArray(data)||typeof data!=='object'||Object.values(data).some(v=>typeof v!=='string'))throw new Error('Invalid locale dictionary');
      dictionaries.set(lang,data);return data;
    }).finally(()=>pending.delete(lang)));
    return pending.get(lang);
  }
  const normalize=v=>languages.includes(v)?v:null;
  let saved=null;try{saved=localStorage.getItem('slgg.locale')}catch{}
  const requested=normalize(new URLSearchParams(location.search).get('lang'));
  let locale=requested||normalize(saved)||normalize(navigator.language.split('-')[0])||'en';
  const label=key=>locale==='ko'?key:(Object.hasOwn(uiLabels,key)?uiLabels[key]:key);
  const t=(key,vars={})=>(messages[locale][key]??messages.ko[key]??label(key)).replace(/\{(\w+)\}/g,(m,k)=>Object.hasOwn(vars,k)?String(vars[k]):m);
  const localeTag=()=>({ko:'ko-KR',en:'en-US',ja:'ja-JP'}[locale]);
  const number=(value,options={})=>new Intl.NumberFormat(localeTag(),options).format(value);
  const unit=(value,name,options={})=>new Intl.NumberFormat(localeTag(),{style:'unit',unit:name,unitDisplay:'long',...options}).format(value);
  function duration(parts){
    return ['day','hour','minute','second'].filter(k=>Number.isFinite(parts[k])&&parts[k]>0).map(k=>unit(parts[k],k)).join(locale==='ja'?'':' ')||unit(0,'second');
  }
  const originalText=new WeakMap();
  function translateLabels(){
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
    while((n=walker.nextNode())){
      const p=n.parentElement;if(!p||p.closest('script,style,textarea,input,select,option,[contenteditable],[data-slgg-i18n],#slggLocaleSwitch'))continue;
      const previous=originalText.get(n);const raw=previous&&n.nodeValue===previous.rendered?previous.raw:n.nodeValue;
      const key=raw.trim();const translated=label(key);
      const rendered=typeof translated==='string'?raw.replace(key,()=>translated):raw;
      originalText.set(n,{raw,rendered});if(n.nodeValue!==rendered)n.nodeValue=rendered;
    }
  }
  function render(){
    translateLabels();
    document.documentElement.lang=locale;
    document.title=t('title');
    document.querySelectorAll('[data-slgg-i18n]').forEach(el=>{el.textContent=t(el.dataset.slggI18n)});
    document.querySelectorAll('[data-slgg-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.slggLanguage===locale)));
    document.querySelectorAll('[data-slgg-i18n-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.slggI18nLabel)));
  }
  let requestId=0;
  async function setLocale(value){
    if(!normalize(value))return false;
    const id=++requestId;
    let dictionary;
    try{dictionary=await loadDictionary(value)}catch(error){
      if(id===requestId)console.error('SLGG locale load failed',error);
      return false;
    }
    if(id!==requestId)return false;
    uiLabels=dictionary;
    locale=value;try{localStorage.setItem('slgg.locale',value)}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',value);history.replaceState(history.state,'',url);
    render();root.dispatchEvent(new CustomEvent('slgg:localechange',{detail:{locale}}));return true;
  }
  root.SLGGI18n=Object.freeze({t,label,number,unit,duration,setLocale,get locale(){return locale},render});
  function init(){
    const host=document.querySelector('body > header .wrap.top');
    if(!host)return;
    const group=document.createElement('div');group.id='slggLocaleSwitch';group.setAttribute('role','group');group.dataset.slggI18nLabel='language';
    for(const [value,label] of [['ko','KOR'],['en','ENG'],['ja','JPN']]){
      const b=document.createElement('button');b.type='button';b.dataset.slggLanguage=value;b.textContent=label;b.addEventListener('click',()=>setLocale(value));group.append(b);
    }
    const note=document.createElement('small');note.dataset.slggI18n='preview';group.append(note);
    host.append(group);
    const style=document.createElement('style');style.textContent='#slggLocaleSwitch{display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px;max-width:100%}#slggLocaleSwitch button{padding:5px 8px;font-size:12px;min-height:32px;color:var(--ink);background:var(--paper);border:1px solid var(--line)}#slggLocaleSwitch button[aria-pressed=true]{border-color:#bda16b;color:var(--ink);font-weight:800}#slggLocaleSwitch small{flex-basis:100%;font-size:10px;color:var(--muted)}';document.head.append(style);
    const initial=locale;
    locale='ko';
    render();
    setLocale(initial);
    const faqObserver=new MutationObserver(records=>{
      if(locale==='ko')return;
      if(records.some(record=>record.target.parentElement?.closest('#slggHomeFAQ')||record.target.nodeType===1&&record.target.closest('#slggHomeFAQ')||Array.from(record.addedNodes).some(n=>n.nodeType===1&&(n.id==='slggHomeFAQ'||n.querySelector('#slggHomeFAQ')))))translateLabels();
    });
    faqObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(window);
