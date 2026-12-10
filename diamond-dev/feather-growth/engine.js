/* SLGG feather growth / calculation core. No network access. */
(function(root){
'use strict';
function amount(v){
  const s=String(v).trim().replace(/,/g,'').toUpperCase(),m=s.match(/^(\d+)(?:\.(\d+))?([A-Z]*)$/);
  if(!m)throw Error('재화 수량을 숫자 또는 12.3D 형식으로 입력하세요.');
  let k=0;for(const ch of m[3])k=k*26+ch.charCodeAt(0)-64;
  if(k>40)throw Error('재화 단위 범위를 확인하세요.');
  const f=m[2]||'',n=BigInt(m[1]+f)*1000n**BigInt(k),d=10n**BigInt(f.length);
  if(n%d)throw Error('재화는 정수 단위로 입력하세요.');
  return n/d;
}
function integer(v,max=100000000){if(!/^\d+$/.test(String(v).trim())||Number(v)>max)throw Error('정수 입력 범위를 확인하세요.');return Number(v);}
function short(n){
  n=BigInt(n);if(n<1000n)return n.toString();
  let k=0,d=1n;while(n>=d*1000n){d*=1000n;k++}
  let a='';for(let j=k;j>0;){j--;a=String.fromCharCode(65+j%26)+a;j=Math.floor(j/26)}
  let t=(n*1000n+d/2n)/d;
  if(t>=1000000n){t=1000n;k++;a='';for(let j=k;j>0;){j--;a=String.fromCharCode(65+j%26)+a;j=Math.floor(j/26)}}
  return (t/1000n).toString()+'.'+(t%1000n).toString().padStart(3,'0')+a;
}
const raw=n=>BigInt(n).toLocaleString('en-US');
function validate(d){
  if(!d||d.version!==1||!d.mana||!d.spirit||!d.equip)throw Error('SLGG 원본 데이터 형식이 아닙니다.');
  if(Object.keys(d.mana).length>1001||Object.keys(d.spirit).length>1001||Object.keys(d.equip).length>1701)throw Error('원본 데이터 범위를 초과했습니다.');
  for(const [l,v] of Object.entries(d.mana)){if(!/^\d+$/.test(l)||+l>1000||typeof v!=='string'||!/^\d+$/.test(v)||BigInt(v)<=0n)throw Error('마나 결정 데이터 오류');}
  for(const [l,v] of Object.entries(d.spirit)){if(!/^\d+$/.test(l)||+l>1000||!Number.isFinite(v)||v<=0)throw Error('정령 계수 데이터 오류');}
  for(const [l,v] of Object.entries(d.equip)){if(!/^\d+$/.test(l)||+l>1700||!Array.isArray(v)||!Number.isFinite(v[0])||v[0]<=0||typeof v[1]!=='string'||!/^\d+$/.test(v[1]))throw Error('장비 데이터 오류');}
  if(d.mana[610]!=='193711000000000'||d.mana[611]!=='196268000000000'||d.spirit[610]!==947999.53||d.equip[1251]?.[1]!=='7719150122')throw Error('원본 기준값 불일치');
  return d;
}
function factor(d,item,l){return item.type==='spirit'?d.spirit[l]:d.equip[l]?.[0]}
// User-provided spirit cost recurrence; l is the current level, not the next level.
// Python round uses ties-to-even. Preserve the unrounded recurrence between levels.
function roundEven(x){const f=Math.floor(x),r=x-f;return r===0.5?f+(f%2):Math.round(x);}
const spiritMana=(()=>{let cost=300;const a=[300n];for(let l=1;l<=1000;l++){cost*=l%10===9?(l<100?1.78:1.242):(l<100?1.05:1.0132);const digits=BigInt(Math.trunc(cost)).toString().length;const scale=l>500&&digits>6?10**(digits-6):1;a.push(BigInt(roundEven(cost/scale))*BigInt(scale));}return a;})();
function step(d,item,l){
  const f0=factor(d,item,l),f1=factor(d,item,l+1);
  if(!Number.isFinite(f0)||!Number.isFinite(f1)||f0<=0||f1<=f0)return null;
  if(l>=item.cap)return null;
  if(item.type==='spirit'){
    if(d.mana[l]===undefined)return null;
    return {m:spiritMana[l],c:30n*BigInt(l+1)**3n};
  }
  const p=d.equip[l+1]?.[1];if(p===undefined)return null;
  // Rational cost factor, rounded down per workbook class formula.
  const cost=BigInt(p)*BigInt(item.costMilli)/1000n;
  return cost>0n?{m:0n,c:cost}:null;
}
function stats(d,items,levels){
  const g={spirit:[0,0],weapon:[0,0],accessory:[0,0],class:[0,0]};
  items.forEach((it,i)=>{
    if(levels[i]===it.level)return;
    const base=factor(d,it,it.level),end=factor(d,it,levels[i]);
    if(!(base>0&&end>0))throw Error(it.name+'의 능력치 데이터 부족');
    const change=end/base-1;
    g[it.type][0]+=change*it.a/100;g[it.type][1]+=change*it.h/100;
  });
  return {a:(1+g.spirit[0])*(1+g.weapon[0])*(1+g.class[0]),h:(1+g.spirit[1])*(1+g.accessory[1])*(1+g.class[1])};
}
function score(s,goal){return goal==='attack'?Math.log(s.a):goal==='health'?Math.log(s.h):Math.log(s.a)+Math.log(s.h)}
function allocate(d,items,budget,goal,mode){
  validate(d);
  const levels=items.map(it=>it.level),used=items.map(()=>({m:0n,c:0n}));let m=budget.m,c=budget.c;
  if(m<0n||c<0n)throw Error('재화 입력을 확인하세요.');
  for(const it of items){if(!Number.isInteger(it.level)||it.level<0||!Number.isInteger(it.cap)||it.cap<it.level||it.cap>1700||!Number.isFinite(it.a)||!Number.isFinite(it.h)||it.a<0||it.h<0||it.a>100||it.h>100||!Number.isInteger(it.costMilli)||it.costMilli<1||it.costMilli>100000000)throw Error(it.name+' 설정을 확인하세요.');
    if(it.enabled&&!factor(d,it,it.level))throw Error(it.name+' 현재 레벨의 원본 데이터가 없습니다. 전체 원본 파일을 불러오세요.');
    if(it.type==='spirit'&&it.cap>1000)throw Error('정령 원본 테이블 범위는 1000 이하입니다.');
  }
  for(const type of ['spirit','weapon','accessory','class'])for(const k of ['a','h'])if(items.filter(it=>it.type===type).reduce((sum,it)=>sum+it[k],0)>100.000001)throw Error(type+' 계열의 배율 기여도 합계는 100% 이하여야 합니다.');
  const spend=(i,v)=>{m-=v.m;c-=v.c;used[i].m+=v.m;used[i].c+=v.c;levels[i]++};
  const maxSteps=items.reduce((n,it)=>n+Math.max(0,it.cap-it.level),0);
  let steps=0;
  if(mode==='manual'){
    for(let i=0;i<items.length;i++){
      const it=items[i];if(!it.enabled)continue;
      while(levels[i]<it.cap){
        let v=step(d,it,levels[i]);
        if(!v||v.m>m||v.c>c)break;
        spend(i,v);steps++;
      }
    }
  }else{
    for(let turn=0;turn<maxSteps;turn++){
      const before=score(stats(d,items,levels),goal);let best=null;
      for(let i=0;i<items.length;i++){
        const it=items[i];if(!it.enabled)continue;
        const v=step(d,it,levels[i]);if(!v||v.m>m||v.c>c)continue;
        levels[i]++;const gain=score(stats(d,items,levels),goal)-before;levels[i]--;
        if(gain<=0)continue;
        const resource=(v.m>0n?Number(v.m)/Number(budget.m):0)+(v.c>0n?Number(v.c)/Number(budget.c):0);
        const eff=gain/resource;
        if(!best||eff>best.eff)best={i,v,eff};
      }
      if(!best)break;
      spend(best.i,best.v);steps++;
    }
  }
  const reasons=items.map((it,i)=>{
    if(!it.enabled)return '제외';
    if(levels[i]>=it.cap)return '설정 상한 도달';
    const v=step(d,it,levels[i]);
    if(!v)return '원본 데이터 범위 종료';
    if(v.m>m&&v.c>c)return '마나 결정·강화 큐브 부족';
    if(v.m>m)return '마나 결정 부족';
    if(v.c>c)return '강화 큐브 부족';
    return '선택 성장 목표상 추가 추천 없음';
  });
  if(m<0n||c<0n||used.reduce((t,v)=>t+v.m,0n)+m!==budget.m||used.reduce((t,v)=>t+v.c,0n)+c!==budget.c||levels.reduce((t,l,i)=>t+l-items[i].level,0)!==steps)throw Error('재화 정산 검증 실패: 결과를 표시하지 않습니다.');
  return {levels,used,m,c,steps,stats:stats(d,items,levels),reasons};
}
// Fail closed if an update changes the unit convention, level indexing or cost scale.
function verifyCosts(d){
  validate(d);
  const checks=[
    ['weapon',500,1000,95417966n],['weapon',502,1000,95990338n],
    ['accessory',223,1000,28575633n],['accessory',249,1000,33681738n],
    ['class',457,700,58388547n],['class',460,700,58962578n],
    ['weapon',1250,1000,7719150122n],['accessory',1000,1000,2193060822n],
    ['class',1200,700,4301937841n],['spirit',610,1000,6842973930n],['spirit',611,1000,6876627840n]
  ];
  if(amount('1A')!==1000n||amount('1B')!==1000000n||amount('1C')!==1000000000n||amount('1D')!==1000000000000n||amount('95.4B')!==95400000n)throw Error('게임 재화 단위 검증 실패');
  for(const [type,l,costMilli,expected] of checks){
    const v=step(d,{type,cap:1700,costMilli},l);
    if(!v||v.c!==expected)throw Error('강화 비용 검증 실패: '+type+' +'+l);
  }
  let m=0n,c=0n;
  for(let l=610;l<680;l++){const v=step(d,{type:'spirit',cap:1000},l);m+=v.m;c+=v.c}
  if(m!==49858676000000000n||c!==566477567250n)throw Error('정령 누적 비용 검증 실패');
  return true;
}
root.SLGGFeatherEngine={amount,integer,short,raw,validate,factor,step,stats,allocate,verifyCosts};
})(typeof globalThis!=='undefined'?globalThis:this);
