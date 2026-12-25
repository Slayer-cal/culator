const assert=require('node:assert/strict');const m=require('./runtime.js');
const inputs={'FoC':'순환의숲','Forest of Circulation':'순환의숲','Fountain of Circulation':'순환의샘','Skill Mastery':'스킬 마스터리','Rave':'레이브','Dark Nox':'다크녹스','RL':'적뢰','PROMO':'승급','farming':'자사','블랙오브':'블랙오브'};
for(const [a,b] of Object.entries(inputs))assert.equal(m.queryToKo(a),b,a);
assert(m.searchMatches('순환의 숲 추천 덱','FoC'));
assert(m.searchMatches('스킬 마스터리','Skill Mastery'));
assert(m.searchMatches('정령 계산기','Spirit Calculator'));
assert.equal(m.translateKo('현재 보유 다이아'),'Current Diamonds');
assert.equal(m.translateKo('31일'),'31 days');
assert.equal(m.translateKo('‘FoC’ 검색 결과 4개 · 관련도순'),'“FoC” · 4 results · Relevance');
assert.equal(m.translateKo('미확인 문구'),'미확인 문구');
assert.equal(m.translateKo('  닫기  '),'  Close  ');
const g=m.gameGlossary;
assert.equal(Object.keys(g.skills).length,46);
assert.equal(Object.keys(g.passives).length,36);
assert.equal(Object.keys(g.spirits).length,14);
assert.equal(Object.keys(g.familiars).length,12);
assert.equal(Object.keys(g.soulWeapons).length,91);
for(const group of [g.skills,g.passives,g.spirits,g.content])for(const [ko,en] of Object.entries(group))assert.equal(m.translateKo(ko),en,ko);
for(const [ko,en] of Object.entries(g.familiars)){assert.equal(m.familiarName(ko),en);assert.equal(m.familiarName(ko,'ko'),ko);}
assert.equal(m.translateKo('나'),'나');
assert.equal(m.translateKo('뇌신'),'Lightning Body');
assert.equal(m.translateKo('헤르'),'Herh');
assert.equal(m.translateKo('제피'),'Zappy');
assert.equal(m.translateKo('투지'),'Fortitude');
assert.equal(m.soulWeaponName(540),'Grit');
assert.equal(m.soulWeaponName(540,'ko'),'투지');
assert.equal(m.soulWeaponName(99999),null);
assert.equal(m.queryToKo('AFS'),'화염베기');
assert.equal(m.queryToKo('AHFS'),'연옥화염베기');
assert.equal(m.queryToKo('Attribute Stones'),'속성석');
assert(m.searchMatches('순숲 추천 덱','FoC'));
assert(!m.searchMatches('순환의 숲','Fountain of Circulation'));
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../soul-weapon.html'),'utf8');
const data=JSON.parse(html.match(/<script[^>]*id=["']weaponData["'][^>]*>([\s\S]*?)<\/script>/)[1]);
assert.equal(data.length,91);
for(const w of data){const term=g.soulWeapons[w.stage];assert.equal(term.ko,w.name);assert.equal(term.color,w.color);assert.equal(m.soulWeaponName(w.stage),term.en);}
console.log('i18n: existing assertions, 118 glossary labels, 12 familiar IDs, 91 weapon stage/color records and alias/collision assertions passed');

// Expansion: labels, full FAQ text, exact numeric templates, search and unknown-string fallback.
for(const [ko,en] of [
 ['19개 카테고리 · 66개 질문','19 categories · 66 questions'],
 ['전체 66개 질문 보기 ›','View all 66 questions ›'],
 ['3일 5시간','3d 5h'],
 ['7성','7★'],
 ['125,000원','₩125,000'],
 ['현재 보유 사역마를 입력해 주세요.','Enter your currently owned Familiars.'],
 ['소울웨폰 순서가 어떻게 되나요?','Which Soul Weapons should I make in order?'],
 ['18자사','18-Mob Farming'],
 ['4자사','4-Mob Farming'],
 ['암호가 올바르지 않습니다.','Incorrect password.'],
 ['수집되지 않은 사용자 문장','수집되지 않은 사용자 문장']
])assert.equal(m.translateKo(ko),en,ko);
assert(m.searchMatches('골드 강화 순서가 어떻게 되나요?','upgrade gold stats'));
assert(m.searchMatches('순환의 숲 추천 덱','FoC'));
assert(!m.searchMatches('순환의 숲','Fountain of Circulation'));
assert.equal(m.translateKo('나'),'나');
assert.equal(m.soulWeaponName(540),'Grit');
assert.equal(m.translateKo('투지'),'Fortitude');
console.log('Expanded UI tests passed:',Object.keys(m.messages).length,'translation keys.');
