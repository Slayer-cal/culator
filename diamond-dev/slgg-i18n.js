/* SLGG localization foundation. UI labels only; never mutate game data. */
(function(root){
  'use strict';
  const languages=['ko','en','ja'];
  const messages={
    ko:{brand:'슬키지지',language:'언어',settings:'환경설정',help:'도움말 다시보기',news:'새로운 기능',install:'앱 설치',title:'슬키지지 SLGG | 성장 플래너',preview:'다국어 지원 준비 중'},
    en:{brand:'SLGG',language:'Language',settings:'Settings',help:'View tutorial again',news:"What's new",install:'Install app',title:'SLGG | Slayer Legend Growth Planner',preview:'Localization in progress'},
    ja:{brand:'SLGG',language:'言語',settings:'設定',help:'チュートリアルをもう一度見る',news:'新機能',install:'アプリをインストール',title:'SLGG | 成長プランナー',preview:'多言語対応を準備中'}
  };
  const uiLabels={"성장 도우미":{"en":"Growth Tools","ja":"成長ツール"},"스테이지":{"en":"Stage","ja":"ステージ"},"숙제 관리":{"en":"Daily Tasks","ja":"日課管理"},"초보자 가이드":{"en":"Beginner Guide","ja":"初心者ガイド"},"추천 덱":{"en":"Recommended Builds","ja":"おすすめ編成"},"길드 모집 게시판":{"en":"Guild Recruitment","ja":"ギルド募集掲示板"},"세팅 가이드":{"en":"Build Guide","ja":"編成ガイド"},"성장 플래너":{"en":"Growth Planner","ja":"成長プランナー"},"전체 메뉴":{"en":"All Menus","ja":"全メニュー"},"나의 성장 관리":{"en":"My Progress","ja":"成長管理"},"정령":{"en":"Spirit","ja":"精霊"},"사역마":{"en":"Familiar","ja":"使い魔"},"클래스":{"en":"Class","ja":"クラス"},"스킬 숙련도":{"en":"Skill Mastery","ja":"スキル熟練度"},"기억의 나무":{"en":"Tree of Memory","ja":"記憶の木"},"빛의 별자리":{"en":"Constellation of Light","ja":"光の星座"},"소울웨폰":{"en":"Soul Weapon","ja":"ソウルウェポン"},"다이아 모으기":{"en":"Diamond Savings","ja":"ダイヤ貯蓄"},"계산하기":{"en":"Calculate","ja":"計算する"},"결과":{"en":"Results","ja":"結果"},"닫기":{"en":"Close","ja":"閉じる"},"확인":{"en":"Confirm","ja":"確認"},"취소":{"en":"Cancel","ja":"キャンセル"},"삭제":{"en":"Delete","ja":"削除"},"설정":{"en":"Settings","ja":"設定"},"목표":{"en":"Goal","ja":"目標"},"현재 단계":{"en":"Current Stage","ja":"現在の段階"},"목표 단계":{"en":"Target Stage","ja":"目標段階"},"예상 기간":{"en":"Estimated Time","ja":"予想期間"},"예상 필요 다이아":{"en":"Estimated Diamonds Required","ja":"必要ダイヤ予測"},"보유 다이아":{"en":"Owned Diamonds","ja":"所持ダイヤ"},"일일 수급량":{"en":"Daily Income","ja":"1日の獲得量"},"성장 목표":{"en":"Growth Goals","ja":"成長目標"},"다크모드":{"en":"Dark Mode","ja":"ダークモード"},"라이트모드":{"en":"Light Mode","ja":"ライトモード"},"화면 설정":{"en":"Display Settings","ja":"画面設定"},"서비스 정보":{"en":"Service Information","ja":"サービス情報"},"업데이트 노트":{"en":"Patch Notes","ja":"更新履歴"},"도움말 센터":{"en":"Help Center","ja":"ヘルプセンター"},"건의사항 게시판":{"en":"Feedback Board","ja":"意見・要望掲示板"},"실시간 접속":{"en":"Users Online","ja":"オンライン人数"},"오늘 방문":{"en":"Visits Today","ja":"本日の訪問数"},"상세 보기":{"en":"View Details","ja":"詳細を見る"},"계산 기준":{"en":"Calculation Method","ja":"計算基準"},"보유량":{"en":"Owned","ja":"所持数"},"소환":{"en":"Summon","ja":"召喚"},"성공":{"en":"Success","ja":"成功"},"실패":{"en":"Failure","ja":"失敗"},"경험치":{"en":"EXP","ja":"経験値"},"다이아":{"en":"Diamonds","ja":"ダイヤ"},"큐브":{"en":"Cubes","ja":"キューブ"},"속성석":{"en":"Elemental Stones","ja":"属性石"},"소울":{"en":"Souls","ja":"ソウル"},"보스 체력":{"en":"Boss HP","ja":"ボスHP"},"보스 공격력":{"en":"Boss ATK","ja":"ボス攻撃力"},"자동사냥":{"en":"Auto Farming","ja":"自動狩り"},"이벤트":{"en":"Events","ja":"イベント"},"일일 다이아 수급 설정":{"en":"Daily Diamond Income Settings","ja":"1日のダイヤ獲得設定"},"현재 탭 초기화":{"en":"Reset Current Tab","ja":"現在のタブをリセット"},"결과 복사":{"en":"Copy Results","ja":"結果をコピー"},"현재 레벨":{"en":"Current Level","ja":"現在のレベル"},"목표 수정":{"en":"Edit Goal","ja":"目標を編集"},"정가":{"en":"Guaranteed Cost","ja":"確定費用"},"기댓값":{"en":"Expected Cost","ja":"期待費用"},"소환 확률":{"en":"Summon Rates","ja":"召喚確率"},"성장 기간":{"en":"Growth Duration","ja":"成長期間"},"기본 계정":{"en":"Default Profile","ja":"既定のプロフィール"},"프로필 설정 ›":{"en":"Profile Settings ›","ja":"プロフィール設定 ›"},"오늘도 한 걸음 더":{"en":"One more step today","ja":"今日も一歩ずつ"},"강해져 볼까요?":{"en":"Let's grow stronger!","ja":"強くなりましょう！"},"슬레이어님의 성장을 응원해요!":{"en":"We're here to support your progress!","ja":"あなたの成長を応援します！"},"슬키지지에 처음 오셨나요?":{"en":"New to SLGG?","ja":"SLGGは初めてですか？"}};
  const normalize=v=>languages.includes(v)?v:null;
  let saved=null;try{saved=localStorage.getItem('slgg.locale')}catch{}
  const requested=normalize(new URLSearchParams(location.search).get('lang'));
  let locale=requested||normalize(saved)||normalize(navigator.language.split('-')[0])||'en';
  const t=(key,vars={})=>(messages[locale][key]??messages.ko[key]??key).replace(/\{(\w+)\}/g,(m,k)=>Object.hasOwn(vars,k)?String(vars[k]):m);
  const originalText=new WeakMap();
  function translateLabels(){
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
    while((n=walker.nextNode())){
      const p=n.parentElement;if(!p||p.closest('script,style,textarea,input,select,option,[contenteditable],[data-slgg-i18n],#slggLocaleSwitch'))continue;
      const previous=originalText.get(n);const raw=previous&&n.nodeValue===previous.rendered?previous.raw:n.nodeValue;
      const key=raw.trim();if(!Object.hasOwn(uiLabels,key))continue;
      const rendered=locale==='ko'?raw:raw.replace(key,uiLabels[key][locale]);
      originalText.set(n,{raw,rendered});if(n.nodeValue!==rendered)n.nodeValue=rendered;
    }
  }
  function render(){
    translateLabels();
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
