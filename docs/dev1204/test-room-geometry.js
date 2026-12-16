/* Numeric regression: measured furniture and copies, exact existing save semantics. */
const assert=require('assert');const R=require('../../engine/dev901.js');const E=require('../../engine/dev752.js');
const sizes={"furn662-2":[38,42],"furn644-1":[32,24],"furn644-2":[24,32],"furn644-3":[22,32],"furn644-4":[30,26],"furn662-3":[32,39],"furn662-4":[27,39],"furn662-7":[39,40],"furn662-8":[32,32],bedrose:[44,38],bedaqua:[44,38],bedflare:[44,38],bedflora:[44,38],bedstella:[44,38],bedmoon:[28,28]};
const size=id=>sizes[R.original(id)],wall=()=>false,clamp=(x,l,r)=>Math.max(l,Math.min(r,x)),eps=1e-8;
function oldLimit(id){return R.original(id)==='bedmoon'?2.5:2}
// Saved x uses the original position; visible horizontal clamp belongs to display geometry.
function oldNormalized(v){let [w,h]=size(v.id),scale=Math.max(.5,Math.min(oldLimit(v.id),100/w,100/h,v.scale));let a=R.alpha(v.id),u=Math.min(w/a[0],h/a[1])*scale,top=(a[1]/2-a[3])*u,bottom=(a[5]-a[1]/2)*u;return {...v,scale,x:clamp(v.x,0,100),y:clamp(v.y,Math.max(top,57-bottom),100-bottom)}}
const norm=v=>{const q=R.fit(v,size,wall,x=>x);return {...q,x:clamp(v.x,0,100)}};
const near=(a,b)=>Math.abs(a-b)<eps;
let oldCases=0,boundsCases=0,copyCases=0,anchorCases=0;let maxima={};
for(const id of Object.keys(R.alpha932)){
 assert(sizes[id]);const oldMax=oldLimit(id),max=norm({id,x:50,y:70,scale:9}).scale;
 assert(max>oldMax,`${id} max ${max}`);maxima[id]=max;
 for(const suffix of ['', '-copy1012','-copy1012-3','-copy1012-4','-copy1012-5','-copy1012-6']){
  const key=id+suffix,g=R.largeGeometry1204(key,size);assert(g);assert.equal(R.maxScale946(key),R.maxScale946(id));if(suffix)copyCases++;
  for(const scale of [.5,1,1.25,1.75,2,oldMax])for(const x of [0,24,50,100])for(const y of [0,20,57,80,100]){
   const old=oldNormalized({id:key,x,y,scale});const next=norm(old);assert(near(old.x,next.x)&&near(old.y,next.y)&&near(old.scale,next.scale),JSON.stringify({old,next}));oldCases++;
  }
  for(const scale of [.5,1,2,2.5,3,9])for(const x of [0,24,50,100])for(const y of [0,20,57,80,100]){
   const q=norm({id:key,x,y,scale});for(const ratio of [16/9,2.5,3]){
    const left=g.left*q.scale*R.ratio**-1/ratio,right=g.right*q.scale*R.ratio**-1/ratio,cx=clamp(q.x,left,100-right),t=q.y-g.top*q.scale,b=q.y+g.bottom*q.scale;
    assert(cx-left>=-eps&&cx+right<=100+eps&&t>=-eps&&b<=100+eps&&b>=57-eps,JSON.stringify({key,q,ratio,cx,left,right,t,b}));boundsCases++;
   }
  }
  const start=norm({id:key,x:50,y:90,scale:1});const foot=start.y+R.visibleFoot932(key,size,start.scale);const next=E.resize([start],key,.25,norm,(a,b,fit)=>R.anchorResize935(a,b,size,wall,fit))[0];assert(near(foot,next.y+R.visibleFoot932(key,size,next.scale)),JSON.stringify({start,next,foot}));anchorCases++;
 }
}
console.log(JSON.stringify({oldCases,boundsCases,copyCases,anchorCases,maxima}));
