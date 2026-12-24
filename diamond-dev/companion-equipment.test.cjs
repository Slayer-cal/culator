const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const sandbox={window:{},localStorage:{getItem(){return null},setItem(){}}};
vm.createContext(sandbox);
for(const f of ['companion-equipment-data.js','companion-equipment.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),sandbox);
const api=sandbox.window.slggCompanionEquipment,C=sandbox.window.SLGG_COMPANION_EQUIPMENT_COSTS,plain=o=>JSON.parse(JSON.stringify(o));
assert.equal(C.length,450);
const eq=(x,w)=>assert.deepEqual(plain(x),w);
eq(api.calculate({level:0,aw:0,target:1,ta:0}),{cube:3674,stone:100,em:0,skill:0});
eq(api.calculate({level:50,aw:0,target:50,ta:1}),{cube:0,stone:10000,em:3000,skill:4});
eq(api.calculate({level:450,aw:5,target:450,ta:5}),{cube:0,stone:0,em:0,skill:0});
eq(api.normalize({level:900,aw:9,target:-1,ta:0}),{level:450,aw:5,target:450,ta:5});
const total=api.aggregate(Array.from({length:8},()=>({level:0,aw:0,target:450,ta:5})));
assert.equal(total.em,544000);eq(total.cs,[1230000,1230000,1230000,1230000]);assert.equal(total.cube,187972327740*8);eq(total.w,[4,4,4,4,4]);eq(total.c,[4,4,4,4,4]);
for(let a=0;a<6;a++)for(let l=a*50;l<200+a*50;l++){let v=api.calculate({level:l,aw:a,target:l+1,ta:a});assert.equal(v.cube,C[l][0]);assert.equal(v.stone,C[l][1]);assert.equal(v.em,0)}
console.log('PASS: all 1,200 valid level transitions; awakening, maximum, 8-item aggregation, invalid ranges');
