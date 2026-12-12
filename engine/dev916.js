/* dev916: grown Mity in daily care; retain action-specific original illustrations until fairy variants exist. */
(()=>{
 const life=hmMityLife;
 hmMityLife=function(...args){
  const ret=life.apply(this,args),p=app.querySelector('.mityScene715'),box=p?.querySelector('.mityGrowth913'),controls=p?.querySelector('.sceneControls715');
  if(!p||!box||!controls)return ret;
  controls.append(box);
  if(HMMityGrowth913.stage(careRead512(s.care512))!==2)return ret;
  const im=p.querySelector('.mity287Stage .hmScene img');
  if(!im)return ret;
  const old=im.getAttribute('src');
  im.src='assets/mity913-fairy.webp';im.alt='ようせいの ミティ';im.classList.add('mityFlight916');
  im.addEventListener('error',()=>{im.classList.remove('mityFlight916');if(old)im.src=old},{once:true});
  box.querySelector('.mityFairy915 img')?.remove();
  const caption=box.querySelector('.mityFairy915 figcaption');if(caption)caption.textContent='ようせいの すがたに なったよ！';
  const title=box.querySelector('h3');if(title)title.textContent='ミティの せいちょう・かんりょう';
  p.dataset.mityGrown916='true';
  return ret;
 };
})();
