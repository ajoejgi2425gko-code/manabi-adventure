const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),read=n=>fs.readFileSync('game/engine/'+n+'.js','utf8');
const c=vm.createContext({s:{},HMCoord706:require('../../engine/dev706.js'),HMDress314:{price:99,owned:v=>v===true},HMCloset866:{slots:[],read:x=>x},hmWallet295:()=>({jewels:100}),hmPage:(t,h)=>c.html=h,wardrobe284Descriptions:[],HMJewelryPositions313:[],outfit240:()=>1});
vm.runInContext(read('part-20').split('\n').filter(l=>/^const (sprites240|names240)=/.test(l)).join('\n')+'\n'+read('ui314').split('const choose314')[0]+read('parts626').split('\n').find(l=>l.startsWith('const HMDress644='))+"\nconst art=k=>'assets/art729-'+k+'.webp';"+read('dev729').split('\n').find(l=>l.includes('HMDress644.items.push'))+'\n'+read('ui355').split('\n').slice(0,3).join('\n')+'\n'+read('ui376').split('const closet376')[0],c);
let tests=0;
for(let bits=0;bits<256;bits++)for(const mode of ['basic','special','parts','coord']){
 const list=Array.from({length:7},(_,i)=>i+1).filter(i=>bits&(1<<i));
 c.s={hmDress314:!!(bits&1),hmDressOwned644:[...list,...list,-1,99],outfit240:4};
 if(mode==='special')c.s.hmDressActive644=7;
 if(mode==='parts')c.s.hmCloset866={active:true,parts:{}};
 if(mode==='coord')c.s.hmRoomCoord638='pbl';
 const before=JSON.stringify(c.s);vm.runInContext('dressCollection376()',c);const h=c.html;
 assert.equal(before,JSON.stringify(c.s));assert(h.includes('max="12" value="'+(4+list.length+(bits&1))+'"'));
 assert.equal([...h.matchAll(/<img src="([^"]+)"/g)].filter(m=>fs.existsSync('game/'+m[1])).length,12);
 assert.equal((h.match(/きている/g)||[]).length,['parts','coord'].includes(mode)?0:1);
 assert.equal((h.match(/プレゼント/g)||[]).length,list.includes(7)?0:1);
 assert.equal((h.match(/onclick="dressRoom644/g)||[]).length,7);
 assert.equal((h.match(/onclick="dressPreview346/g)||[]).length,5);tests++;
}
console.log('PASS',tests,'catalog renders: 256 ownership sets x 4 outfit modes; count, paths, preview routes, free item, no state changes');
