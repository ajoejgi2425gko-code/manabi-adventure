const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const {poses,paint}=require('../../engine/floral1244.js');
const c=vm.createContext({window:{},s:{hmDressActive644:1,hmDressOwned644:[1]},HMDress644:{read:v=>v},outfit240:()=>1,learningPortrait292:()=>'-'});
for(const v of [984,987,989])vm.runInContext(fs.readFileSync('game/engine/dev'+v+'.js','utf8'),c);
const [t,w,j]=Object.keys(poses);
for(const [mode,path] of Object.entries({ready:t,hint:t,retry:w,success:j})){
 assert.equal(c.learningPortrait292(1,mode),path);assert.equal(c.learningPortrait292(3,mode),'-');
 c.s.hmCloset866={active:true};assert.equal(c.learningPortrait292(1,mode),'-');c.s.hmCloset866=null;
}
for(const [src,[width,height]] of Object.entries(poses)){
 const raw=execFileSync('convert',['game/'+src,'-depth','8','rgba:-'],{maxBuffer:8000000});
 const scale=Math.min(300/width,450/height);
 for(const k of ['original','sky','lilac','mint']){
  const b=Buffer.from(raw),n=paint(b,k,src);let count=0;
  for(let i=0;i<b.length;i+=4){
   assert.equal(raw[i+3],b[i+3]);if(raw[i]===b[i])continue;
   const x=150+((i/4)%width-width/2)*scale,y=225+(Math.floor(i/4/width)-height/2)*scale;
   assert(y>=154&&y<=276&&raw[i+3]>=245);
   assert(!(Math.abs(x-161)<9&&y>190&&y<211&&src!==j));
   assert(!(Math.abs(x-159)<9&&y>202&&y<220&&src===j));
   count++;
  }
  assert.equal(n,count);if(k==='original')assert.deepEqual(raw,b);else assert(n>5000);
  if(k==='sky'&&process.env.PREVIEW)fs.writeFileSync('/tmp/'+src.split('/')[1]+'.rgba',b);
  console.log(src,k,n);
 }
 assert.equal(paint(raw,'sky','unknown'),0);
}
