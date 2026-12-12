/* dev911: use existing Mity portraits in melody feedback, preserving play state. */
(()=>{
 const render=mityRender334,watch=melodyWatch335;
 function portrait(p,key){
  const im=p?.querySelector('.hmScene img[alt="ミティ"]');const art=HMArt254[key];
  if(!im||!art)return;
  im.src=art[0];im.alt=art[1];im.dataset.mityReaction911='1';
 }
 mityRender334=function(msg=''){
  const ret=render.apply(this,arguments),p=app.querySelector('.melody335');
  if(p)portrait(p.closest('.hmPanel'),msg==='だいじょうぶ！'?'mityWink':msg==='いいね！'?'mityHappy':'mity');
  return ret;
 };
 melodyWatch335=function(){
  const r=mityRun334,p=app.querySelector('.melody335');
  if(!r||!p||r.watch)return;
  const ret=watch.apply(this,arguments);
  if(r.watch){
   const panel=p.closest('.hmPanel'),im=panel?.querySelector('.hmScene img');
   if(im){const old=[im.getAttribute('src'),im.alt],token=melodyToken335;
    im.src=HMArt254.mityMagic[0];im.alt=HMArt254.mityMagic[1];
    setTimeout(()=>{if(im.isConnected&&r===mityRun334&&token===melodyToken335){im.src=old[0];im.alt=old[1]}},r.seq.length*650+30);
   }
  }
  return ret;
 };
})();
