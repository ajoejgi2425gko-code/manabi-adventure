const HMLife=(()=>{
 const bondMax=100;
 const friends=['aqua','flare','flora','luna','stella'],places=['garden','library','room'],actions=['talk','gift','explore','rest','wait'];
 const num=(x,max=9999)=>Number.isFinite(x)?Math.max(0,Math.min(max,Math.floor(x))):0;
 const read=r=>({day:Math.max(1,num(r?.day)),slot:num(r?.slot,2),petals:num(r?.petals),stars:num(r?.stars),bonds:Object.fromEntries(friends.map(f=>[f,num(r?.bonds?.[f],bondMax)])),rescued:['c2e4','c3e4','c4e4','c5e4','c6e4','c7e4'].filter(id=>Array.isArray(r?.rescued)&&r.rescued.includes(id)),memories:Array.isArray(r?.memories)?r.memories.filter(x=>typeof x==='string').slice(-40):[]});
 const available=(n,f)=>friends.includes(f)&&n.completed.includes({aqua:'c1e3',flare:'c2e2',flora:'c3e2',luna:'c4e2',stella:'c5e2'}[f]);
 const advance=l=>{if(l.slot===2){l.day++;l.slot=0}else l.slot++};
 function act(n,action,target){const l=read(n.life);if(!actions.includes(action))return null;
 if(action==='talk'||action==='gift'){if(!available(n,target)||action==='gift'&&l.petals<1)return null;if(action==='gift')l.petals--;l.bonds[target]=Math.min(bondMax,l.bonds[target]+(action==='gift'?2:1));}
 if(action==='explore'){if(!places.includes(target))return null;l.petals++;l.stars++;}
 if(action==='rest'){l.day++;l.slot=0}else advance(l);
 l.memories.push(`${l.day}:${action}:${target||''}`);return read(l)}
 function rescue(n,id,steps){if(!['c2e4','c3e4','c4e4','c5e4','c6e4','c7e4'].includes(id)||!HMCore.unlocked(n,id)||!Array.isArray(steps)||steps.join(',')!=='listen,light,join')return null;const l=read(n.life);if(!l.rescued.includes(id)){l.rescued.push(id);l.stars+=3;l.memories.push(`${l.day}:rescue:${id}`)}return read(l)}
 return Object.freeze({bondMax,read,available,act,rescue});
})();
