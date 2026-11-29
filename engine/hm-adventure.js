const HMAdventure=(()=>{
 const find=id=>HMAdventureData.find(x=>x.id===id);
 const read=r=>({cleared:HMAdventureData.filter(x=>Array.isArray(r?.cleared)&&r.cleared.includes(x.id)).map(x=>x.id)});
 const available=(n,id)=>{const d=find(id);return !!d&&n.completed.includes(d.unlock)};
 const start=(n,id)=>available(n,id)?{id,phase:'transform',step:0}:null;
 const transform=(n,r)=>r?.phase==='transform'&&available(n,r.id)?{...r,phase:'choose'}:null;
 const choose=(n,r,f)=>r?.phase==='choose'&&available(n,r.id)&&f===find(r.id).friend&&HMLife.available(n,f)?{...r,friend:f,phase:'cast'}:null;
 const cast=(n,r,spell)=>{if(r?.phase!=='cast'||!available(n,r.id)||r.friend!==find(r.id).friend)return null;const d=find(r.id),x=d.steps[r.step];if(!x)return null;if(spell!==x[1])return {run:r,message:'だいじょうぶ。ヒントを みて もういちど！',correct:false};const step=r.step+1;return {run:{...r,step,phase:step===d.steps.length?'done':'cast'},message:x[2],correct:true}};
 const finish=(raw,r)=>{const n=HMCore.read(raw),d=find(r?.id);if(!d||!available(n,d.id)||r.phase!=='done'||r.step!==d.steps.length||r.friend!==d.friend)return null;const a=read(n.adventure);const first=!a.cleared.includes(d.id);if(first){a.cleared.push(d.id);n.life.stars=Math.min(9999,n.life.stars+d.reward);n.life.bonds[d.friend]=Math.min(20,n.life.bonds[d.friend]+2);n.life.memories.push(`${n.life.day}:adventure:${d.id}`)}n.adventure=a;return {state:n,first}};
 return {read,available,start,transform,choose,cast,finish,find};
})();
