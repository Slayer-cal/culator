import fs from 'node:fs';
import assert from 'node:assert/strict';
const live=fs.readFileSync(new URL('../diamond/index.html',import.meta.url),'utf8');
const dev=fs.readFileSync(new URL('../diamond-dev/index.html',import.meta.url),'utf8');
const extract=(html,pattern)=>{const value=html.match(pattern)?.[0];assert(value);return value};
const rates=extract(live,/const famRates[^;]+/),trial=extract(live,/function familiarSixTrial[^\n]+/);
assert.equal(rates,extract(dev,/const famRates[^;]+/));assert.equal(trial,extract(dev,/function familiarSixTrial[^\n]+/));
for(const html of [live,dev]){const calc=extract(html,/function calculateFamiliar[^\n]+/);new Function(calc);for(const label of ['미완성 목표 종류 8성 추가 융합 제작','잔여 융합 포인트','잔여 소환 천장 포인트'])assert(calc.includes(label))}
const familiarSixTrial=new Function(rates+';'+trial+';return familiarSixTrial')();
function reference(seed,m,target=8,initialP=0,initialG=0,fixed=false){
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed+.5)/4294967296};
 const species=[2,4,6,8,9,10],bins=Array.from({length:9},()=>new Int32Array(12)),cum=famRates.map((_,i)=>famRates.slice(0,i+1).reduce((a,b)=>a+b));
 bins[8][target]=1;
 let p=initialP,g=initialG,batches=0,claims=0,pities=0,crafted=0,natural=0,used=0,fail8=0,fail9=0,success8=0,earned=0;
 const addGauge=v=>{g+=v;earned+=v};
 const need9=fixed?4:m;
 function consume(k,s,n){bins[s][k]-=n;let success=rand()<n/4;if(success){bins[s][k]--;if(s===7){bins[8][k]++;success8++;if(k===target)crafted++;addGauge(516)}else{addGauge(900);return true}}else if(s===7){fail8++;addGauge(48*n)}else{fail9++;addGauge(172*n)}return false}
 function process(){for(let k=0;k<12;k++)for(let s=0;s<7;s++){let n=s===0?2:3,q=Math.floor(bins[s][k]/n);bins[s][k]%=n;bins[s+1][k]+=q}
 while(true){if(bins[8][target]>need9){used+=need9;if(consume(target,8,need9))return true;continue}
 if(bins[7][target]>m){consume(target,7,m);continue}
 if(g>=300){g-=300;claims++;bins[7][target]++;continue}
 let k=bins[7].findIndex((v,k)=>k!==target&&v>m);if(k===-1)return false;consume(k,7,m)}}
 while(!process()){batches++;if(batches>200000)throw Error('limit');for(let j=0;j<11;j++){let k=Math.floor(rand()*12),u=rand()*100,s=cum.findIndex(v=>v>u);if(s<0)s=8;bins[s][k]++;if(k===target&&s===8)natural++;if(j===10)continue;if(++p>=300){p-=300;pities++;let a=Math.floor(rand()*12),b=Math.floor(rand()*11);if(b>=a)b++;const score=k=>(k===target?100:0)+bins[6][k]%3+3*(bins[7][k]%(m+1));bins[6][score(a)>=score(b)?a:b]++}}}
 return {cost:batches*5000,pity:p,gauge:g,rewards:claims,pity6:pities,target8Crafted:crafted,target8Summoned:natural,target8Consumed:used,allFail8:fail8,allFail9:fail9,allSuccess8:success8,earnedGauge:earned};
}
// 53→54: identical-species fusion, separate reference stock ledger, same event seed.
let m=Number(process.argv[2]||1),n=Number(process.argv[3]||10000), species=[2,4,6,8,9,10],target=8,x={goal:9,current:species.map(i=>i===target?8:9),species,targetCount:6,mat:m,fixed:false,pity:0,gauge:0}, sums={},keys=['cost','pity','gauge','rewards','pity6','target8Crafted','target8Summoned','target8Consumed','allFail8','allFail9','allSuccess8','earnedGauge'];let base=0;
for(let i=0;i<n;i++){let seed=Math.imul(i+1,2654435761)>>>0,a=familiarSixTrial(x,seed),b=reference(seed,m,target);if(!a.ok||a.count!==6||a.allSuccess9!==1||a.gauge!==a.earnedGauge-300*a.rewards||a.pity!==a.draws/11*10-300*a.pity6||a.target8Consumed!==m*(a.allFail9+1))throw Error(JSON.stringify({i,a}));for(let k of keys){if(Math.abs(a[k]-b[k])>1e-6)throw Error(JSON.stringify({i,k,a:a[k],b:b[k]}));sums[k]=(sums[k]||0)+a[k]}if((i+1)%2500===0)console.log('progress',m,i+1)}
console.log(JSON.stringify({m,n,mean:Object.fromEntries(keys.map(k=>[k,sums[k]/n])),rounded:Math.ceil(sums.cost/n/5000)*5000}));
const pre={...x,mat:4,pity:290,gauge:15000};let a=familiarSixTrial(pre,42,0);assert(a.ok);assert.equal(a.cost,0);assert.equal(a.target8Consumed,4);assert.equal(a.target8Crafted,4);assert.equal(a.pity,290);assert.equal(a.gauge,pre.gauge+a.earnedGauge-a.rewards*300);assert(a.gauge>=300);const z=familiarSixTrial({...pre,current:[9,9,9,9,9,9]},42);assert.equal(z.cost,0);assert.equal(z.rewards,0);assert.equal(z.gauge,15000);for(const mat of [1,2]){const t=familiarSixTrial({...pre,mat,fixed:true},42,0);assert(t.ok);assert.equal(t.allFail9,0);assert.equal(t.target8Consumed,4)}
const p=familiarSixTrial({...pre,goal:7,current:[7,7,7,6,7,7],gauge:600},42,0);assert(p.ok);assert.equal(p.rewards,1);assert.equal(p.gauge,300);console.log('Boundary and fixed-price tests passed');
