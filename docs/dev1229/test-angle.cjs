const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=process.argv[2]||'.',src=fs.readFileSync(path.join(root,'engine/dev998.js'),'utf8');
const base=vm.createContext({window:{},gradeMenu45(){},next(){},elapsed(){}});
vm.runInContext(src,base);
const renderer=src.split('\n').find(l=>l.startsWith("if(k==='protractor993'||k==='drawAngle994')"));
assert(renderer);
class Node {
 constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.style={};this.namespaceURI='http://www.w3.org/2000/svg'}
 setAttribute(k,v){this.attrs[k]=String(v)}
 append(e){this.children.push(e)}
}
const angles={};let total=0;
const a=base.window.HMAssessment998;
for(const k of ['protractor993','drawAngle994']){
 for(const q of [...a.questions(k,true),...a.questions(k,false)]){
  const panel=new Node('section');
  vm.runInNewContext(renderer,{k,qs:[q],i:0,panel,document:{createElementNS:(_,t)=>new Node(t)},E:t=>new Node(t)});
  const svg=panel.children[0];assert.equal(svg.tag,'svg');
  const rays=svg.children.filter(n=>n.tag==='line'&&n.attrs['stroke-width']==='3');
  const ang=n=>Math.atan2(155-Number(n.attrs.y2),Number(n.attrs.x2)-160)*180/Math.PI;
  assert(Math.abs(ang(rays[0]))<1e-8);
  const tick=svg.children.filter(n=>n.tag==='text'&&n.attrs['font-size']==='10');
  assert.equal(tick.length,19);
  for(let i=0;i<tick.length;i++){
   assert.equal(+tick[i].textContent,i*10);
   const theta=Math.atan2(155-Number(tick[i].attrs.y),Number(tick[i].attrs.x)-160)*180/Math.PI;
   assert(Math.abs(theta-i*10)<1e-8);
  }
  if(k==='protractor993'){
   assert.equal(rays.length,2);assert.equal(Math.round(ang(rays[1])),Number(q.c));
   assert.equal(q.opts.filter(o=>Number(o)===Math.round(ang(rays[1]))).length,1);
  }else{
   assert.equal(rays.length,4);
   const desired=Number(q.prompt.match(/\d+/)[0]);
   const actual=rays.slice(1).map(ang);
   assert(actual.every(x=>x>=-1e-8&&x<=180+1e-8));
   assert.equal(new Set(actual.map(Math.round)).size,3);
   const labels=svg.children.filter(n=>n.tag==='text'&&n.attrs['font-size']==='12');
   assert.equal(labels.length,3);
   const match=labels.filter((l,j)=>{
    assert.equal(l.attrs.fill,rays[j+1].attrs.stroke);
    const la=Math.atan2(155-Number(l.attrs.y),Number(l.attrs.x)-160)*180/Math.PI;
    assert(Math.abs(la-actual[j])<1e-8);
    return Math.round(actual[j])===desired;
   });
   assert.equal(match.length,1);assert.equal(match[0].textContent,q.c);
  }
  total++;
 }
}
console.log('Angle diagrams: '+total+' / 20; ray geometry, scale labels, candidate uniqueness, answer color: PASS (mock SVG DOM)');
