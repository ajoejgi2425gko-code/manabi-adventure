const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {parts}=require('../../engine/ruby332.js');
const line='池は からっぽ。なのに、黒い バラの そばだけ 花が 咲いている。花びらの 光を となりの つぼみに 分けてみよう。花の魔法の 文字が 読めた。花の光が 4こ。あと 3こ 集めると、全部で 何こ？';
assert.equal(parts(line).map(([base,r])=>r||base).join('').match(/[一-龯]/g),null);
assert.equal(parts('何こ')[0][1],'なんこ');
const s={},a={owner:s,run:{id:'pond',phase:'cast'},simple338:{hp:2}};
let shown=0,closed=0,voice=[];
const dialog={setAttribute(){},querySelector(){return {}},showModal(){shown++},remove(){closed++}};
const panel={querySelector(){return null},append(){}};
const c={s,hmAdventureRender(){},hmAdventureRun:a,hmAdventureFriendKey(){},addEventListener(){},setTimeout(){},clearTimeout(){},
 document:{createElement:()=>dialog,addEventListener(){}},app:{querySelector:k=>k==='.victory708'?panel:null},
 speak:t=>voice.push(t),answer338(){if(a.simple338.hp>0&&!--a.simple338.hp)a.run.phase='done'}};
vm.runInNewContext(fs.readFileSync('engine/dev888.js','utf8'),c);
c.answer338();assert.equal(shown,0);
c.answer338();assert.equal(shown,1);assert.equal(voice.at(-1),'レインボー・ハート！');
dialog.oncancel();assert.equal(closed,1);c.answer338();assert.equal(shown,1);
console.log('PASS mission readings and final-hit cut-in');
