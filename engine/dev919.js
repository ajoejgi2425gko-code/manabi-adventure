/* dev919: grown Mity accompanies existing adventures; no changes to battle rewards or rules. */
(()=>{
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){
  const ret=render.apply(this,args),a=hmAdventureRun;
  if(a?.owner!==s||a.run.phase!=='cast'||HMMityGrowth913.stage(careRead512(s.care512))!==2)return ret;
  const art=app.querySelector('.battle338art'),battle=app.querySelector('.battle338'),run=a.simple338;
  if(!art||!battle||battle.hidden||!run||art.querySelector('.fairy919'))return ret;
  const figure=document.createElement('figure');figure.className='fairy919';
  const im=document.createElement('img');im.src='assets/mity913-fairy.webp';im.alt='ようせいの ミティ';
  figure.append(im);art.append(figure);
  const note=document.createElement('p');note.className='fairyHelp919';
  note.textContent=run.used?'ミティ：ふふん！ あとは リボンの ばんね！':careLevel518()>=3?'ミティ：さいしょの せいかいで おてつだい するよ！':'ミティ：リボン、がんばって！';
  const replay=document.createElement('button');replay.type='button';replay.textContent='🔊 ミティの こえ';replay.onclick=()=>speak(note.textContent.replace(/^ミティ：/,''),'ミティ');
  battle.querySelector('.battleGuide568')?.after(note,replay);
  return ret;
 };
})();

/* dev920: show the actual next successful-answer jewel credit, not a fixed promise. */
(()=>{
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){
  const ret=render.apply(this,args),a=hmAdventureRun,z=a?.simple338,b=app.querySelector('.battle338');
  if(a?.owner!==s||a.run.phase!=='cast'||!z||!b||b.hidden)return ret;
  const guide=b.querySelector('.battleGuide568');if(!guide)return ret;
  const pet=!z.used&&careLevel518()>=3?1:0;
  const after=HMBattle338.hit(z.hp,z.q,String(z.q.answer),pet);
  const reward=HMBattleReward732.jewels(z.hp,after,z.q.damage,pet);
  if(!Number.isInteger(reward)||reward<=0)return ret;
  guide.textContent=guide.textContent.replace(/\s*せいかいで\s*ジュエル\s*10\s*こ[。！]?/g,'');
  let note=b.querySelector('.battleReward920');
  if(!note){note=document.createElement('p');note.className='battleReward920';guide.after(note)}
  note.textContent='つぎの せいかいで ジュエル '+reward+'こ';
  return ret;
 };
})();
