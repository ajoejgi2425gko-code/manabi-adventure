const HMCore=(()=>{
 const episodes=HMData.chapters.flatMap(c=>c.episodes), ids=episodes.map(e=>e.id), traits=['courage','wisdom','kindness'];
 const read=raw=>({schema:3,adventure:typeof HMAdventure!=="undefined"?HMAdventure.read(raw?.adventure):raw?.adventure,home:typeof HMHome!=="undefined"?HMHome.read(raw?.home):raw?.home,kingdom:typeof HMKingdom!=="undefined"?HMKingdom.read(raw?.kingdom):raw?.kingdom,life:HMLife.read(raw?.life),completed:ids.filter(id=>Array.isArray(raw?.completed)&&raw.completed.includes(id)),choices:Object.fromEntries(ids.filter(id=>[0,1].includes(raw?.choices?.[id])).map(id=>[id,raw.choices[id]])),battle:raw?.battle===true,garden:raw?.garden===true,practice:traits.filter(t=>Array.isArray(raw?.practice)&&raw.practice.includes(t))});
 const unlocked=(raw,id)=>{const i=ids.indexOf(id);return i>=0&&(i===0||read(raw).completed.includes(ids[i-1]))};
 const complete=(raw,id,choice)=>{const n=read(raw),e=episodes.find(x=>x.id===id);if(!e||!unlocked(n,id)||![0,1].includes(choice)||(e.quest==='battle'&&!n.battle)||(e.quest==='garden'&&!n.garden)||(e.quest==='expedition'&&!n.life.rescued.includes(id)))return null;if(!n.completed.includes(id)){n.completed.push(id);n.choices[id]=choice}return n};
 const growth=raw=>{const n=read(raw);return Object.fromEntries(traits.map(t=>[t,episodes.filter(e=>n.completed.includes(e.id)&&e.reward===t).length+Number(n.practice.includes(t))]))};
 const friendship=raw=>episodes.filter(e=>e.friend==='aqua'&&read(raw).completed.includes(e.id)).length;
 const spell=(raw,id)=>id==='heart'||(id==='water'&&read(raw).completed.includes('c1e3'))||(id==='flower'&&read(raw).garden);
 const battleStep=(raw,used,id)=>!spell(raw,id)||used.includes(id)?used:[...used,id];
 return Object.freeze({read,unlocked,complete,growth,friendship,spell,battleStep,episodes});
})();
