/* SLGG localization foundation. UI labels only; never mutate game data. */
(function(root){
  'use strict';
  const languages=['ko','en','ja'];
  const messages={
    ko:{brand:'슬키지지',language:'언어',settings:'환경설정',help:'도움말 다시보기',news:'새로운 기능',install:'앱 설치',title:'슬키지지 SLGG | 성장 플래너',preview:'다국어 지원 준비 중'},
    en:{brand:'SLGG',language:'Language',settings:'Settings',help:'View tutorial again',news:"What's new",install:'Install app',title:'SLGG | Slayer Legend Growth Planner',preview:'Localization in progress'},
    ja:{brand:'SLGG',language:'言語',settings:'設定',help:'チュートリアルをもう一度見る',news:'新機能',install:'アプリをインストール',title:'SLGG | 成長プランナー',preview:'多言語対応を準備中'}
  };
  const normalize=v=>languages.includes(v)?v:null;
  let saved=null;try{saved=localStorage.getItem('slgg.locale')}catch{}
  const requested=normalize(new URLSearchParams(location.search).get('lang'));
  let locale=requested||normalize(saved)||normalize(navigator.language.split('-')[0])||'en';
  const t=(key,vars={})=>(messages[locale][key]??messages.ko[key]??key).replace(/\{(\w+)\}/g,(m,k)=>Object.hasOwn(vars,k)?String(vars[k]):m);
  function render(){
    document.documentElement.lang=locale;
    document.querySelectorAll('[data-slgg-i18n]').forEach(el=>{el.textContent=t(el.dataset.slggI18n)});
    document.querySelectorAll('[data-slgg-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.slggLanguage===locale)));
    document.querySelectorAll('[data-slgg-i18n-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.slggI18nLabel)));
  }
  function setLocale(value){
    if(!normalize(value))return false;
    locale=value;try{localStorage.setItem('slgg.locale',value)}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',value);history.replaceState(history.state,'',url);
    render();root.dispatchEvent(new CustomEvent('slgg:localechange',{detail:{locale}}));return true;
  }
  root.SLGGI18n=Object.freeze({t,setLocale,get locale(){return locale},render});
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
    render();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(window);
