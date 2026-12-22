/* dev731: learned magic affects actual combat; keep checkpoint question damage and per-answer rewards. */
const HMGrowth731={bonus(xp){return xp>=500?2:xp>=200?1:0},power(hard,xp){return (hard?3:1)+this.bonus(xp)},remaining(hp,hard,xp,pet=false){return Math.max(0,Math.ceil((hp-Number(pet))/this.power(hard,xp)))||Number(hp>0)},question(g,hard,seed){const n=Math.abs(Math.trunc(seed))%90;let a,b,op;if(g==='3'&&!hard){a=120+n*3;b=35+n%27;op=n%2?'−':'＋'}else if(g==='5'||g==='6'){if(hard){b=11+n%12;const q=12+n%23;a=g==='6'?b*q:q;op=g==='6'?'÷':'×'}else{a=340+n*4;b=102+n%53;op=n%2?'−':'＋'}}else return null;return {text:`${a} ${op} ${b} = ?`,answer:String(op==='＋'?a+b:op==='−'?a-b:op==='×'?a*b:a/b),damage:hard?3:1}}};
if(typeof module!=='undefined')module.exports=HMGrowth731;
if(typeof app!=='undefined')(()=>{
 const cap=(hp,after)=>typeof hmAdventureRun!=='undefined'&&hmAdventureRun?.run?.id==='pond'?Math.max(hp-2,after):after;
 const hit=HMBattle338.hit;HMBattle338.hit=function(hp,q,v,bonus=0){const after=hit(hp,q,v,bonus+HMGrowth731.bonus(magicXP339()));
  return cap(hp,after)};
 const question=HMBattle338.question;HMBattle338.question=function(hard,seed){let q=HMGrowth731.question(String(s.grade),hard,seed);if(!q)return question(hard,seed);if(q.text===hmAdventureRun?.simple338?.q?.text)q=HMGrowth731.question(String(s.grade),hard,seed+1);return q};
 // Preview the same hit as answer338, including one-use help and the pond cap.
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){
  const result=render(...args);
  const a=hmAdventureRun,z=a?.simple338,p=app.querySelector('.battle338');
  if(!z||a.owner!==s||!p||p.hidden)return result;
  const xp=magicXP339(),pet=!z.used&&careLevel518()>=3?1:0;
  const preview=(hp,hard,help)=>cap(hp,Math.max(0,hp-HMGrowth731.power(hard,xp)-help));
  const modes=p.querySelectorAll('.battle338modes button');
  for(const [i,b] of [...modes].entries()){
   const amount=z.hp-preview(z.hp,!!i,pet);
   b.replaceChildren(document.createTextNode(i?'チャレンジ':'やさしい'),document.createElement('br'),document.createTextNode('光を '+amount+'つ とどける'));
  }
  const guide=p.querySelector('.battleGuide568');
  if(guide){
   let hp=z.hp,count=0;
   while(hp>0&&count<6){hp=preview(hp,z.hard,count===0?pet:0);count++}
   guide.textContent='あと '+count+' もん（めやす）';
  }
  const chip=app.querySelector('.spell722 small');
  if(chip)chip.textContent='まほうの ちから ＋'+HMGrowth731.bonus(xp)+'　'+chip.textContent;
  return result;
 };
 const lesson=renderQ;renderQ=function(...args){lesson(...args);const badge=app.querySelector('.lessonBadge722');if(!badge)return;badge.title='200 EXPで攻撃力＋1、500 EXPで攻撃力＋2';};
})();
