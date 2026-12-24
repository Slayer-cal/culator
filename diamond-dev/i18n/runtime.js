/* SLGG V1.6 DEV — presentation dictionary. Korean remains the canonical data language.
   Sources and verification status: i18n/README.md. */
(function(root){
'use strict';
const messages=Object.freeze({
  "슬키지지": "SLGG",
  "성장 플래너 · V1.5 DEV": "Growth Planner · V1.6 DEV",
  "성장 플래너 · V1.6 DEV": "Growth Planner · V1.6 DEV",
  "성장 플래너": "Growth Planner",
  "홈": "Home",
  "성장 도우미": "Growth Tools",
  "스테이지": "Stage",
  "숙제 관리": "Daily & Weekly Tasks",
  "세팅 가이드": "Setup Guide",
  "추천 덱": "Recommended Builds",
  "초보자/통합 가이드": "Beginner & General Guides",
  "초보자 가이드": "Beginner's Guide",
  "통합 가이드": "General Guide",
  "초보자 가이드 / 통합 가이드": "Beginner & General Guides",
  "승급 공략": "Promotion Guides",
  "버프 이벤트": "Buff Events",
  "길드 모집": "Guild Recruitment",
  "나의 성장 관리": "My Progress",
  "나의 수급 현황": "My Income",
  "다이아 모으기": "Diamond Savings",
  "성장 목표": "Growth Goal",
  "전체 메뉴": "All Menu Items",
  "환경설정": "Settings",
  "화면 설정": "Display Settings",
  "화면 테마": "Theme",
  "다크모드": "Dark",
  "라이트모드": "Light",
  "다크모드 테마": "Dark Theme",
  "라이트모드 테마": "Light Theme",
  "서비스 정보": "Service Information",
  "도움말 다시보기": "Show Help Again",
  "도움말 센터": "Help Center",
  "앱 설치": "Install App",
  "새로운 기능": "What's New",
  "업데이트 노트": "Release Notes",
  "새로고침": "Refresh",
  "피드백 게시판": "Feedback",
  "건의사항 게시판": "Feedback",
  "건의사항 및 오류 제보": "Suggestions & Bug Reports",
  "계산식 및 기준": "Formulas & Assumptions",
  "계산식 안내": "Calculation Guide",
  "슬키지지에 처음 오셨나요?": "New to SLGG?",
  "오늘도 강해져볼까요?": "Ready to grow stronger today?",
  "오늘도 강해져 볼까요?": "Ready to grow stronger today?",
  "오늘도 한 걸음 더": "One step further today",
  "강해져 볼까요?": "Ready to grow stronger?",
  "슬레이어님의 성장을 응원해요!": "We're cheering for your progress!",
  "개발자 전용 테스트 환경": "Developer Test Environment",
  "개발자 전용 사이트": "Developer Site",
  "계산기를 이용하려면 접근 암호를 입력해 주세요.": "Enter the access password to use the calculators.",
  "접근 암호": "Access Password",
  "입장하기": "Enter",
  "전체": "All",
  "계산기": "Calculator",
  "공략": "Guide",
  "이벤트": "Event",
  "메뉴": "Menu",
  "가이드": "Guide",
  "검색": "Search",
  "통합 검색": "Global Search",
  "통합 검색 영역": "Global Search",
  "SLGG 통합 검색": "SLGG Search",
  "검색 닫기": "Close Search",
  "검색어": "Search",
  "검색어를 입력해 보세요": "Search skills, calculators, guides…",
  "정령, 팔브, 버프… 무엇이 궁금하세요?": "Search spirits, gear, buffs…",
  "무엇이 궁금하세요?": "What are you looking for?",
  "Enter 이동 · ESC 닫기": "Enter to open · Esc to close",
  "최근 검색어": "Recent Searches",
  "추천 검색어": "Suggested Searches",
  "전체 삭제": "Clear All",
  "최근 검색 기록이 없어요.": "No recent searches.",
  "검색 결과가 없어요. 다른 검색어로 검색해 보세요.": "No results. Try another search.",
  "추천 덱 불러오는 중…": "Loading builds…",
  "추천 덱을 불러오지 못했어요.": "Could not load builds.",
  "닫기": "Close",
  "닫기 ×": "Close ×",
  "확인": "OK",
  "취소": "Cancel",
  "적용": "Apply",
  "설정": "Settings",
  "설정 완료": "Done",
  "초기화": "Reset",
  "현재 탭 초기화": "Reset Current Tab",
  "기록 초기화": "Reset History",
  "삭제": "Delete",
  "완료": "Done",
  "저장": "Save",
  "저장하기": "Save",
  "자동 저장": "Autosave",
  "다음": "Next",
  "이전": "Previous",
  "다음 단계": "Next Step",
  "선택": "Select",
  "선택하기": "Select",
  "선택 해제": "Deselect",
  "펼쳐보기": "Expand",
  "접기": "Collapse",
  "결과 복사": "Copy Result",
  "저장하기 (이미지 파일)": "Save as Image",
  "계산": "Calculate",
  "계산하기": "Calculate",
  "결과": "Results",
  "계산 결과": "Calculation Results",
  "예상 필요 다이아": "Estimated Diamonds Required",
  "총 필요 다이아": "Total Diamonds Required",
  "필요 다이아": "Diamonds Required",
  "남은 필요 다이아": "Remaining Diamonds Required",
  "부족한 다이아": "Diamond Shortfall",
  "앞으로 모아야 할 다이아": "Diamonds Still Needed",
  "보유 다이아": "Owned Diamonds",
  "현재 보유 다이아": "Current Diamonds",
  "다이아 수급": "Diamond Income",
  "하루 평균": "Daily Average",
  "기본 수급": "Base Income",
  "일일 수급량": "Daily Income",
  "일일 수급": "Daily Income",
  "예상 기간": "Estimated Time",
  "예상 소요일": "Estimated Days",
  "예상 달성일": "Estimated Completion Date",
  "목표 완성까지": "Until Goal Completion",
  "목표 달성 기간 비교": "Time to Goal Comparison",
  "목표": "Goal",
  "현재": "Current",
  "현재 단계": "Current Tier",
  "목표 단계": "Target Tier",
  "현재 레벨": "Current Level",
  "목표 레벨": "Target Level",
  "현재 포인트": "Current Points",
  "목표 포인트": "Target Points",
  "필요 포인트": "Required Points",
  "보유 재료": "Owned Materials",
  "필요 재료": "Required Materials",
  "일괄 설정": "Batch Settings",
  "일괄 선택": "Select All",
  "미보유": "Not Owned",
  "없음": "None",
  "일반": "Normal",
  "패키지": "Package",
  "패키지 미구매": "No Package",
  "정가": "Guaranteed",
  "기댓값": "Expected Value",
  "간편 계산": "Quick Estimate",
  "한눈에 입력": "Quick Entry",
  "시뮬레이션": "Simulation",
  "일괄 융합": "Batch Fusion",
  "융합 대상 선택": "Select Fusion Target",
  "성공 확률": "Success Rate",
  "발생 확률": "Probability",
  "확률 계산식 및 시뮬레이션 로그": "Probability Formula & Simulation Log",
  "수급량 확인 필요": "Income Required",
  "목표 성장": "Growth Goal",
  "강화 비용": "Upgrade Cost",
  "누적 비용": "Total Cost",
  "최대 강화": "Max Upgrade",
  "효과/보상": "Effect / Reward",
  "선행": "Prerequisite",
  "공격력": "ATK",
  "체력": "HP",
  "경험치": "EXP",
  "골드": "Gold",
  "다이아": "Diamonds",
  "큐브": "Cubes",
  "강화큐브": "Enhance Cubes",
  "강화 큐브": "Enhance Cubes",
  "속성석": "Attribute Stones",
  "에메랄드": "Emeralds",
  "마나 결정": "Mana Crystals",
  "마력의 결정": "Mana Crystals",
  "소울": "Souls",
  "빛의 조각": "Light Shards",
  "등급": "Grade",
  "각성": "Awakening",
  "강화": "Enhance",
  "융합": "Fusion",
  "합성": "Combine",
  "소환": "Summon",
  "천장": "Pity",
  "천장 포인트": "Pity Points",
  "융합 포인트": "Fusion Points",
  "전설": "Legendary",
  "신화": "Mythic",
  "불멸": "Immortal",
  "고대": "Ancient",
  "영웅": "Epic",
  "희귀": "Rare",
  "불": "Fire",
  "물": "Water",
  "바람": "Wind",
  "땅": "Earth",
  "속성": "Element",
  "빛": "Light",
  "중립": "Neutral",
  "어둠": "Dark",
  "일": "days",
  "시간": "hours",
  "회": "times",
  "분": "min",
  "초": "sec",
  "크기": "Size",
  "소형": "Small",
  "중형": "Medium",
  "대형": "Large",
  "에너지": "Energy",
  "증가량": "Increase",
  "효과": "Effect",
  "구분": "Category",
  "자동사냥": "Farming",
  "자동 사냥": "Farming",
  "자사": "Farming",
  "등반": "Stage Pushing",
  "등반(스테이지)": "Stage Pushing",
  "순숲": "FoC",
  "순환의 숲": "Forest of Circulation",
  "순환의숲": "Forest of Circulation",
  "시공": "Dimensional Rift",
  "시공의 균열": "Dimensional Rift",
  "차원의 틈": "Dimensional Rift",
  "승급": "Promotion",
  "정령": "Spirit",
  "사역마": "Familiar",
  "사역마 시뮬레이터": "Familiar Simulator",
  "정령 계산기": "Spirit Calculator",
  "무기": "Weapon",
  "악세": "Accessory",
  "악세서리": "Accessory",
  "장신구": "Accessory",
  "클래스": "Class",
  "스킬 숙련도": "Skill Proficiency",
  "스킬 마스터리": "Skill Mastery",
  "스킬 연마": "Skill Refinement",
  "스킬 스톤": "Skill Stone",
  "동료": "Companion",
  "동료 성장": "Companion Growth",
  "동료 장비": "Companion Equipment",
  "장비 강화/각성": "Equipment Enhance / Awakening",
  "스킬 재화 계산기": "Skill Resource Calculator",
  "기억의 나무": "Memory Tree",
  "빛의 별자리": "Constellation of Light",
  "계승": "Legacy",
  "소울웨폰": "Soul Weapon",
  "깃털 성장": "Feather Growth",
  "강화 성장 예측": "Enhance Growth Forecast",
  "블랙오브 효율 계산기 (BETA)": "Black Orb Efficiency (BETA)",
  "블랙오브 효율 계산기": "Black Orb Efficiency Calculator",
  "블랙오브": "Black Orb",
  "카르마": "Karma",
  "소환 레벨 계산기": "Summon Level Calculator",
  "소환 레벨 계산 결과": "Summon Level Results",
  "골드 강화": "Gold Enhance",
  "골드 강화 퀘스트": "Gold Enhance Quests",
  "성장 지식": "Growing Knowledge",
  "잠재력": "Latent Power",
  "회심의 일격": "Death Strike",
  "치명타 확률": "Crit Chance",
  "치명타 데미지": "Crit Damage",
  "회심의 일격 확률": "Death Strike Chance",
  "보스 체력": "Boss HP",
  "보스 공격력": "Boss ATK",
  "일반 몬스터 체력": "Normal Monster HP",
  "스테이지 종합 정보": "Stage Information",
  "전투 정보": "Combat Information",
  "온라인 수급량 (시간당)": "Online Income (Hourly)",
  "오프라인 수급량 및 방치 효율": "Offline Income & Efficiency",
  "시간당 오프라인 수급량": "Offline Income per Hour",
  "정령 활용 가이드": "Spirit Setup Guide",
  "자주 묻는 질문": "Frequently Asked Questions",
  "신규 슬레이어 필독": "Essential for New Slayers",
  "쿠폰": "Coupons",
  "지금 뜨는 덱": "Trending Builds",
  "살라": "Sala",
  "뭄": "Mum",
  "보": "Bo",
  "토드": "Todd",
  "루가": "Luga",
  "아크": "Ark",
  "제피": "Zappy",
  "카트": "Kart",
  "헤르": "Her",
  "노아": "Noah",
  "로어": "Loar",
  "라돈": "Radon",
  "베일": "Veil",
  "레오": "Leo",
  "엘리": "Ellie",
  "지크": "Zeke",
  "미호": "Miho",
  "루나": "Luna",
  "화염 베기": "Flame Slash",
  "연옥 화염 베기": "Hellfire Slash",
  "파도 베기": "Water Slash",
  "강철의 의지": "Iron Will",
  "흐르는 칼날": "Flowing Blade",
  "바람의 검": "Wind Sword",
  "불의 검": "Fire Sword",
  "기가 스트라이크": "Giga Strike",
  "가속의 검": "Speed Sword",
  "땅의 의지": "Earth's Will",
  "굽이치는 칼날": "Curved Blade",
  "메디테이션": "Meditation",
  "분노": "Rage",
  "격류": "Strong Current",
  "타오르는 검": "Burning Sword",
  "레이브": "Rave",
  "괴력난신": "Wrath of Gods",
  "마수 사냥": "Demon Hunt",
  "워리어번": "Warrior Burn",
  "고속이동": "Agile",
  "전광석화": "Fulgurous",
  "신속": "Supersonic",
  "수라 번개 베기": "Thunderbolt Slash",
  "화염 파동": "Flame Wave",
  "적뢰": "Red Lightning",
  "블리자드": "Blizzard",
  "파워 스트라이크": "Power Strike",
  "뇌격": "Lightning Stroke",
  "기가 임팩트": "Giga Impact",
  "뇌신": "SLGG Thunder God",
  "화염베기": "Flame Slash",
  "연옥화염베기": "Hellfire Slash",
  "파도베기": "Water Slash",
  "강철의의지": "Iron Will",
  "흐르는칼날": "Flowing Blade",
  "바람의검": "Wind Sword",
  "불의검": "Fire Sword",
  "기가스트라이크": "Giga Strike",
  "가속의검": "Speed Sword",
  "땅의의지": "Earth's Will",
  "굽이치는칼날": "Curved Blade",
  "타오르는검": "Burning Sword",
  "마수사냥": "Demon Hunt",
  "수라번개베기": "Thunderbolt Slash",
  "화염파동": "Flame Wave",
  "파워스트라이크": "Power Strike",
  "기가임팩트": "Giga Impact",
  "실버": "Silver",
  "미스릴": "Mithril",
  "오리하르콘": "Orichalcum",
  "아케이나이트": "Arcanite",
  "아다만타이트": "Adamant",
  "에테르": "Ether",
  "블랙미스릴": "Black Mythril",
  "데몬메탈": "Demon Metal",
  "드라고노스": "Dragonos",
  "라그나블러드": "Ragnablood",
  "워프로스트": "Warfrost",
  "다크녹스": "Dark Nox",
  "블루어비스": "Blue Abyss",
  "인피너트": "Infinaut",
  "사이클로스": "Cyclos",
  "에이션트케나인": "Ancient Canine",
  "기가로크": "Gigarock",
  "아이젠하르트": "Eisenhart",
  "다이아더스트": "Diadust",
  "엘든우드": "Eldenwood",
  "블리츠골드": "Blitz Gold",
  "오로라이트": "Aurorite",
  "크림슨나이트": "Crimson Knight"
});
const aliases=Object.freeze({
'foc':'순환의숲','forest of circulation':'순환의숲','fountain of circulation':'순환의샘',
'farm':'자사','farming':'자사','push':'등반','stage pushing':'등반','promo':'승급','promotion':'승급',
'build':'덱','builds':'덱','decks':'덱','deck':'덱','spirit':'정령','spirits':'정령','familiar':'사역마','familiars':'사역마',
'sw':'소울웨폰','immo':'불멸','sm':'스킬 마스터리','ds':'회심의 일격','rl':'적뢰','ls':'뇌격',
'hfs':'연옥화염베기','fs':'화염베기','ps':'파워스트라이크','gs':'기가스트라이크',
'dimensional rift':'시공','dimension rift':'시공','rift':'시공','black orb':'블랙오브',
'accessories':'악세','weapon':'무기','weapons':'무기','class':'클래스','classes':'클래스',
'gold':'골드','diamonds':'다이아','calculator':'계산기','calculators':'계산기','guides':'공략','guide':'공략'
});
const normalize=s=>String(s??'').toLowerCase().replace(/\s+/g,'');
const reverse=new Map();
for(const [ko,en] of Object.entries(messages))if(!reverse.has(en.toLowerCase()))reverse.set(en.toLowerCase(),ko);
for(const [en,ko] of Object.entries(aliases))reverse.set(en,ko);
const escaped=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const aliasPattern=new RegExp('(^|[^a-z0-9])('+[...reverse.keys()].filter(s=>/^[a-z][a-z0-9 &'’/-]*$/i.test(s)).sort((a,b)=>b.length-a.length).map(escaped).join('|')+')(?=$|[^a-z0-9])','gi');
function queryToKo(q){return String(q??'').replace(aliasPattern,(_,space,key)=>space+reverse.get(key.toLowerCase()));}
function searchMatches(haystack,query){const canonicalize=s=>normalize(s).replace(/순환의숲|순숲/g,'순환의숲').replace(/자동사냥|자사/g,'자사').replace(/시공의균열|차원의틈|시공/g,'시공');const hay=canonicalize(haystack),q=canonicalize(query),canonical=canonicalize(queryToKo(query));return hay.includes(q)||(canonical!==q&&hay.includes(canonical));}
function translateKo(s){
 const str=String(s??''),key=str.trim();
 if(!key)return str;
 let en=Object.hasOwn(messages,key)?messages[key]:null;
 if(!en&&key.includes(' · ')){const parts=key.split(' · ');if(parts.every(p=>Object.hasOwn(messages,p)))en=parts.map(p=>messages[p]).join(' · ');}
 if(!en){
  const m=key.match(/^(.*?)\s*(계산기|가이드|공략|승급)$/);
  if(m&&Object.hasOwn(messages,m[1].trim()))en=messages[m[1].trim()]+' '+({계산기:'Calculator',가이드:'Guide',공략:'Guide',승급:'Promotion'})[m[2]];
 }
 if(!en){
  const m=key.match(/^(?:‘(.*?)’ )?검색 결과 ([\d,]+)개 · 관련도순$/);
  if(m)en=(m[1]?'“'+m[1]+'” · ':'')+m[2]+' results · Relevance';
 }
 if(!en){
  const m=key.match(/^(\d[\d,.]*)\s*(일|시간|분|초|회|개|단계|포인트|다이아)$/);
  if(m)en=m[1]+' '+({일:'days',시간:'hours',분:'min',초:'sec',회:'times',개:'items',단계:'steps',포인트:'points',다이아:'diamonds'})[m[2]];
 }
 return en?str.replace(key,en):str;
}
const api={messages,aliases,queryToKo,searchMatches,translateKo};
if(typeof module==='object'&&module.exports)module.exports=api;
if(!root||!root.document)return;
const doc=root.document,key='slgg-language';
let lang='ko';
try{lang=localStorage.getItem(key)||(/^ko(?:-|$)/i.test(navigator.language)?'ko':'en');}catch{}
if(lang!=='en')lang='ko';
const scope='body>header, #slggSearchBand, #slggPlatformNav, #slggMobileMenu, #slggSettingsDialog, #slggEntryGreeting, #slggPlatformWelcome, #slggHomeGuideGroup, #slggCHighlights, #slggHomeFAQ, #calculatorWorkspace, #lobbyGrowth, #growthManagement, #masterExplorer, #sgResult, #tabs, #form, #result, #resultContent, #spiritResultDialog, #slggSkillMastery, .slgg-recent-calcs, #calculatorMain .main-category-tabs, #calculatorMain .chooser-heading, #calculatorMain .c-workspace-head';
const excluded='script,style,textarea,input,option,select,svg,canvas,[contenteditable], [data-slgg-no-translate], .ss-suggestion, .ss-recent-item, .ss-filters, .ss-result, .faq-answer, .faq-question, #slggPlatformCommunity';
const attributes=['placeholder','title','aria-label'];
const textState=new WeakMap(),attrState=new WeakMap();
const translatedNodes=new Set(),translatedElements=new Set();
let observer,scheduled=false,roots=new Set();
const t=s=>lang==='en'?translateKo(s):String(s??'');
function translateText(n){
 const parent=n.parentElement;
 if(!parent||!parent.closest(scope)||parent.closest(excluded))return;
 const current=n.nodeValue,prev=textState.get(n);
 const original=prev&&prev.rendered===current?prev.original:current;
 const rendered=t(original);
 if(rendered!==current)n.nodeValue=rendered;
 if(rendered!==original){textState.set(n,{original,rendered});translatedNodes.add(n);}
 else {textState.delete(n);translatedNodes.delete(n);}
}
function translateAttributes(el){
 if(!el.closest(scope)||el.closest('script,style,svg,[contenteditable],[data-slgg-no-translate],#slggPlatformCommunity'))return;
 let state=attrState.get(el)||{};
 for(const attr of attributes){
  const current=el.getAttribute(attr);if(current===null)continue;
  const prev=state[attr],original=prev&&prev.rendered===current?prev.original:current,rendered=t(original);
  if(current!==rendered)el.setAttribute(attr,rendered);
  if(rendered!==original)state[attr]={original,rendered};else delete state[attr];
 }
 if(Object.keys(state).length){attrState.set(el,state);translatedElements.add(el);}else{attrState.delete(el);translatedElements.delete(el);}
}
function scan(node){
 if(node.nodeType===3){translateText(node);return;}
 if(node.nodeType!==1)return;
 if(node.matches('script,style,svg,canvas,textarea,[contenteditable],[data-slgg-no-translate]'))return;
 translateAttributes(node);
 const walk=doc.createTreeWalker(node,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(n){return n.nodeType===1&&n.matches('script,style,svg,canvas,textarea,[contenteditable],[data-slgg-no-translate]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
 while(walk.nextNode()){const n=walk.currentNode;if(n.nodeType===3)translateText(n);else translateAttributes(n);}
}
function restore(){
 for(const n of translatedNodes){const p=textState.get(n);if(n.isConnected&&p&&n.nodeValue===p.rendered)n.nodeValue=p.original;}
 for(const el of translatedElements){const state=attrState.get(el);if(!el.isConnected||!state)continue;for(const [a,p] of Object.entries(state))if(el.getAttribute(a)===p.rendered)el.setAttribute(a,p.original);}
 translatedNodes.clear();translatedElements.clear();
}
function sweep(){for(const n of translatedNodes)if(!n.isConnected)translatedNodes.delete(n);for(const n of translatedElements)if(!n.isConnected)translatedElements.delete(n);}
function flush(){scheduled=false;const next=[...roots];roots.clear();if(lang!=='en')return;for(const node of next)if(node.isConnected)scan(node);sweep();}
function schedule(node){roots.add(node);if(!scheduled){scheduled=true;root.requestAnimationFrame(flush);}}
function startObserver(){if(observer)return;observer=new MutationObserver(records=>{if(lang!=='en')return;for(const r of records){if(r.type==='characterData')schedule(r.target);else if(r.type==='attributes')schedule(r.target);else for(const n of r.addedNodes)schedule(n);}});observer.observe(doc.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});}
const titleKo=doc.title;
function setLanguage(next){
 if(next!=='ko'&&next!=='en')return;
 lang=next;
 try{localStorage.setItem(key,lang);}catch{}
 doc.documentElement.lang=lang;
 doc.documentElement.dataset.slggLanguage=lang;
 doc.title=lang==='en'?'SLGG | Slayer Legend Growth Planner · V1.6 DEV':titleKo.replace('V1.5','V1.6');
 if(lang==='ko')restore();else for(const el of doc.querySelectorAll(scope))if(!el.parentElement?.closest(scope))scan(el);
 const group=doc.getElementById('slggLanguageToggle');
 if(group){group.setAttribute('aria-label',lang==='en'?'Language':'언어');for(const b of group.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===lang));}
 root.dispatchEvent(new CustomEvent('slgg:languagechange',{detail:{language:lang}}));
}
function mount(){
 const host=doc.querySelector('header .header-actions');if(!host)return;
 if(!doc.getElementById('slggLanguageToggle')){
  const group=doc.createElement('div');group.id='slggLanguageToggle';group.setAttribute('role','group');group.setAttribute('data-slgg-no-translate','');
  for(const l of ['ko','en']){const b=doc.createElement('button');b.type='button';b.dataset.lang=l;b.textContent=l.toUpperCase();b.setAttribute('aria-label',l==='ko'?'한국어':'English (beta)');b.addEventListener('click',()=>setLanguage(l));group.append(b);}
  const settings=host.querySelector('#slggSettingsOpen');host.insertBefore(group,settings||null);
 }
 startObserver();setLanguage(lang);
}
root.SLGGI18n=Object.assign(api,{t,setLanguage});Object.defineProperty(api,"language",{get:()=>lang});
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})(typeof window==='undefined'?null:window);
