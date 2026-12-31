// Keep numeric input, damage and save format shared by all adventure stages.
const HMAdventureGrade1435=(()=>{
 function make(grade,hard,seed,previous){
  const g=String(grade);
  if(!['1','2','3'].includes(g))return null;
  for(let j=0;j<90;j++){
   const n=(Math.abs(Math.trunc(seed))+j)%90;
   let a,b,op=n%2?'−':'＋';
   if(g==='1'){
    if(hard){
     a=op==='＋'?5+n%5:11+n%8;
     b=op==='＋'?11-a+Math.floor(n/5)%(a-1):a-9+Math.floor(n/8)%(19-a);
    }else{
     a=1+n%9;b=1+Math.floor(n/9)%(10-a);
     if(op==='−'&&a<b)[a,b]=[b,a];
    }
   }else if(hard){
    a=2+n%8;b=2+Math.floor(n/8)%8;
    if(g==='2')op='×';
    else{op='÷';a*=b}
   }else{
    a=g==='2'?33+n%39:135+n*3;
    b=g==='2'?11+Math.floor(n/3)%16:36+n%57;
   }
   const text=a+' '+op+' '+b+' = ?';
   if(previous===text)continue;
   const value=op==='＋'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;
   return {text,answer:String(value),damage:hard?3:1,grade1435:g};
  }
 }
 function guide(q){
  const m=q?.text?.match(/^(\d+) ([＋−×÷]) (\d+) = \?$/);
  if(!m)return null;
  const a=+m[1],op=m[2],b=+m[3],v=+q.answer;
  const prompt=a+({'＋':' たす ','−':' ひく ','×':' かける ','÷':' わる '})[op]+b+' は いくつ？';
  let hint,why;
  if(op==='×'){
   hint=a+'を '+b+'かい たすよ。ひとつ まえの だんの こたえに '+b+'を たそう。';
   why=(a-1)+'×'+b+'＝'+(v-b)+'。あと '+b+'を たして '+v+'。';
  }else if(op==='÷'){
   hint=b+'の だんで '+a+'に なる ところを さがそう。';
   why=b+'×'+v+'＝'+a+'だから、'+a+'÷'+b+'＝'+v+'。';
  }else{
   const add=op==='＋',verb=add?'たそう':'ひこう';
   const first=b>=10?Math.floor(b/10)*10:add?10-a:a-10;
   if(first>0&&first<b){
    const mid=add?a+first:a-first;
    hint=b+'を '+first+'と '+(b-first)+'に わけて、じゅんに '+verb+'。';
    why=a+op+first+'＝'+mid+'。'+mid+op+(b-first)+'＝'+v+'。';
   }else{
    const direction=add?'すすむ':'もどる';
    hint=a+'から '+b+'つ '+direction+'よ。';
    why=a+'から '+b+'つ '+direction+'と '+v+'。';
   }
  }
  return {prompt,hint,why};
 }
 function choices(q,seed){
  const v=+q.answer,d=v>=20?10:1;
  const list=[v+d,v>=d?v-d:v+2*d];
  list.splice(seed%3,0,v);
  return list;
 }
 function say(t){
  if(s.voiceEnabled1107!==false&&typeof speak==='function')speak(HMGrade1434.voice(t),'ミティ');
 }
 return {make,guide,choices,say};
})();
