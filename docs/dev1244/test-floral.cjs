const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm'),crypto=require('crypto'),{execFileSync}=require('child_process');
const shader=require('../../engine/floral1244.js'),art='game/'+shader.source;
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(art)).digest('hex'),'2d51c42bdcb72dd97e83129b3d8d092cdefe9f7f2a719b5caa41c9923952cafd');
const raw=execFileSync('convert',[art,'-depth','8','rgba:-'],{maxBuffer:8000000});
for(const key of ['original','sky','lilac','mint','bad']){
 const b=Buffer.from(raw),painted=shader.paint(b,key);let changed=0;
 for(let i=0;i<b.length;i+=4){
  assert.equal(b[i+3],raw[i+3]);
  if(b.readUInt32LE(i)===raw.readUInt32LE(i))continue;
  const x=i/4%1024-100,y=Math.floor(i/4096)-455;
  assert(y>=49&&y<=502&&x>=108&&x<=742);
  if(y<240)assert(x>=285&&x<597);
  if(y<185)assert(x<=414||x>=490);
  if(y>=185&&y<=241)assert(x<345||x>552||y<194);
  for(const [a,c,r] of [[110,425,30],[270,456,30],[448,462,32],[610,460,30],[733,427,30],[450,222,34],[450,64,30]])assert((x-a)**2+(y-c)**2>r*r);
  changed++;
 }
 if(['original','bad'].includes(key))assert.equal(changed,0);else assert(changed>45000);
 console.log(key,changed,'changed pixels /',painted,'eligible, alpha and protected samples intact');
}
const src=fs.readFileSync('game/engine/floral1244.js','utf8'),wardrobe=fs.readFileSync('game/engine/parts626.js','utf8');
const ctx=vm.createContext({s:{hmDressOwned644:[1],stars:55},HMDress644:{read:v=>v||[]},save:()=>true,app:{querySelector:()=>null}});
vm.runInContext(src+'\n'+wardrobe.slice(wardrobe.indexOf('function wardrobeCommit815'),wardrobe.indexOf('\n}',wardrobe.indexOf('function wardrobeCommit815'))+2),ctx);
ctx.document={getElementById:()=>null};let api=vm.runInContext('HMFloral1244',ctx);
const old=ctx.s;
assert(api.commit(old,'sky'));ctx.s=JSON.parse(JSON.stringify(old));assert.equal(api.selection(),'sky');assert(!api.commit(old,'mint'));
ctx.save=()=>false;assert(!api.commit(ctx.s,'mint'));assert.equal(api.selection(),'sky');ctx.save=()=>true;assert(!api.commit(ctx.s,'bad'));
assert(api.commit(ctx.s,'original'));assert(!Object.hasOwn(ctx.s,'floral1244'));assert.equal(ctx.s.stars,55);
ctx.s={};assert(!api.commit(ctx.s,'sky'));assert.equal(api.selection(),'original');console.log('PASS save, reload, stale profile, rollback, invalid value, reset, ownership');
