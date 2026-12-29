(()=>{
 const garden=garden242;garden242=function(...a){const r=garden.apply(this,a);const p=app.querySelector('.activity242 .list1047');if(p&&!p.querySelector('[onclick="companion247()"]')){const b=document.createElement('button');b.setAttribute('onclick','companion247()');b.textContent='ミティと おはなし';p.append(b)}return r};
 let active=null;
 const companion=companion247;companion247=function(i=-1){active=null;const r=companion(i);const p=app.querySelector(':scope > .companion247');if(p){const done=Companion247.read(s.companion247);const reply=p.querySelector('#companionReply247');if(reply)active={owner:s,i,reply};if(reply&&done[i]!==null&&done[i]!==undefined){reply.textContent=Companion247.scenes[i].replies[done[i]];p.querySelector('.stage240 img').src=i===1?'assets/mity-wink.webp':'assets/mity-happy.webp'}p.classList.add('hmPanel');HMShell1047('ミティと おはなし','ribbon-room.webp',i===-1?()=>garden242():()=>companion247(),i===-1?'‹ あそびへ':'‹ おはなしへ')}return r};
 companionChoose247=function(i,j){
  const reply=document.getElementById('companionReply247');
  if(!reply||active?.owner!==s||active.i!==i||active.reply!==reply)return;
  const next=Companion247.choose(s.companion247,i,j);
  if(!next)return;
  if(!commitFields1399({companion247:next})){
   reply.textContent='ほぞん できなかったよ。もういちど ためしてね。';
   return;
  }
  app.querySelector('.companion247 .stage240 img').src=i===1?'assets/mity-wink.webp':'assets/mity-happy.webp';
  reply.textContent=Companion247.scenes[i].replies[j];
 };
})();
