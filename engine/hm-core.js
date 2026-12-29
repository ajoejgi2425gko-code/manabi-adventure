const HMCore=(()=>{
 const episodes=HMData.chapters.flatMap(c=>c.episodes), ids=episodes.map(e=>e.id), traits=['courage','wisdom','kindness'];
 // Register the complete book after the authored chapter scripts have loaded.
 // Keep the same arrays so existing references see the full sequence.
 function installStory(book){
  const chapterOf=new Map(HMData.chapters.flatMap((c,i)=>c.episodes.map(e=>[e.id,i])));
  const chapters=HMData.chapters.map(()=>[]);
  const order=book.map(e=>e.id);
  if(new Set(order).size!==book.length||ids.some(id=>!order.includes(id)))throw Error('Invalid story order');
  let chapter=chapters.length-1;
  for(const e of [...book].reverse()){
   if(chapterOf.has(e.id))chapter=chapterOf.get(e.id);
   if(!e.lines?.length)throw Error('Missing dialogue '+e.id);
   chapters[chapter].unshift(e);
  }
  HMData.chapters.forEach((c,i)=>c.episodes.splice(0,c.episodes.length,...chapters[i]));
  episodes.splice(0,episodes.length,...book);
  ids.splice(0,ids.length,...order);
 }
 const read=raw=>({schema:3,friendship510:typeof friendshipRead510==="function"?friendshipRead510(raw?.friendship510):raw?.friendship510,mityLife:typeof HMMityLife!=="undefined"?HMMityLife.read(raw?.mityLife):raw?.mityLife,roomGuests:typeof HMRoomGuests!=="undefined"?HMRoomGuests.read(raw?.roomGuests):raw?.roomGuests,displayKeepsakes:typeof HMDisplay!=="undefined"?HMDisplay.read(raw?.displayKeepsakes,raw?.keepsakes):raw?.displayKeepsakes,keepsakes:typeof HMKeepsakes!=="undefined"?HMKeepsakes.read(raw?.keepsakes):raw?.keepsakes,letters:typeof HMLetters!=="undefined"?HMLetters.read(raw?.letters):raw?.letters,visits:typeof HMVisits!=="undefined"?HMVisits.read(raw?.visits):raw?.visits,adventure:typeof HMAdventure!=="undefined"?HMAdventure.read(raw?.adventure):raw?.adventure,home:typeof HMHome!=="undefined"?HMHome.read(raw?.home):raw?.home,kingdom:typeof HMKingdom!=="undefined"?HMKingdom.read(raw?.kingdom):raw?.kingdom,life:HMLife.read(raw?.life),completed:ids.filter(id=>Array.isArray(raw?.completed)&&raw.completed.includes(id)),choices:Object.fromEntries(ids.filter(id=>[0,1].includes(raw?.choices?.[id])).map(id=>[id,raw.choices[id]])),battle:raw?.battle===true,garden:raw?.garden===true,practice:traits.filter(t=>Array.isArray(raw?.practice)&&raw.practice.includes(t))});
 const unlocked=(raw,id)=>{const i=ids.indexOf(id);return i>=0&&(i===0||read(raw).completed.includes(ids[i-1]))};
 const complete=(raw,id,choice,answered=false)=>{const n=read(raw),e=episodes.find(x=>x.id===id);if(!e||(e.quiz&&!answered)||!unlocked(n,id)||![0,1].includes(choice)||(e.quest==='battle'&&!n.battle)||(e.quest==='garden'&&!n.garden)||(e.quest==='expedition'&&!n.life.rescued.includes(id)))return null;if(!n.completed.includes(id)){n.completed.push(id);n.choices[id]=choice}return n};
 const growth=raw=>{const n=read(raw);return Object.fromEntries(traits.map(t=>[t,episodes.filter(e=>n.completed.includes(e.id)&&e.reward===t).length+Number(n.practice.includes(t))]))};
 const friendship=raw=>episodes.filter(e=>e.friend==='aqua'&&read(raw).completed.includes(e.id)).length;
 const spell=(raw,id)=>id==='heart'||(id==='water'&&read(raw).completed.includes('c1e3'))||(id==='flower'&&read(raw).garden);
 const battleStep=(raw,used,id)=>!spell(raw,id)||used.includes(id)?used:[...used,id];
 return Object.freeze({read,unlocked,complete,growth,friendship,spell,battleStep,episodes,installStory});
})();
