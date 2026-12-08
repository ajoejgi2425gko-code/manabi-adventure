/* Reference wardrobe: direct illustrated category access; existing save logic is untouched. */
(()=>{
 const original=playRoom;
 playRoom=function(...args){
  const result=original.apply(this,args),scene=app.querySelector('.wardrobe774[data-wardrobe774="ribbon"]');
  const rail=scene?.querySelector('.closetTabs761'),entry=scene?.querySelector('[data-coord705]');
  if(!rail||!entry||rail.querySelector('[data-coord854]'))return result;
  // Move the existing button, including its owner and navigation checks, not a copy of its handler.
  const oldRow=entry.parentElement;
  entry.dataset.coord854='';entry.classList.add('coordEntry854');entry.removeAttribute('aria-pressed');entry.setAttribute('aria-label','ふくの いろを くみあわせる');
  const image=document.createElement('img');image.className='wardrobeIcon770';image.src='assets/coord719-0-p.webp';image.alt='';
  const label=document.createElement('span');label.textContent='いろコーデ';entry.replaceChildren(image,label);
  rail.querySelector('[data-tab761="dress"]')?.after(entry);
  if(oldRow?.classList.contains('wardrobeTabs705'))oldRow.hidden=true;
  scene.classList.add('closet854');return result;
 };
 const render=roomCoordRender638;
 roomCoordRender638=function(...args){
  const result=render.apply(this,args),scene=app.querySelector('.coord806'),tabs=scene?.querySelector('.partTabs719');
  if(!scene||!tabs)return result;
  scene.classList.add('coord854');
  const names=['トップス','スカート','くつ'],colors={p:'ピンク',b:'みずいろ',l:'むらさき'};
  const refresh=()=>{
   const key=HMCoord704.decode(roomDraft638);if(!key||!scene.isConnected)return;
   [...tabs.children].forEach((b,i)=>{
    const img=b.querySelector('img');if(!img||!names[i])return;
    const src=`assets/coord719-${i}-${key[i]}.webp`;if(img.getAttribute('src')!==src)img.src=src;
    b.setAttribute('aria-label',`${names[i]}：${colors[key[i]]}`);
   });
  };
  const preview=scene.querySelector('.coordPreview638');
  if(preview)new MutationObserver(refresh).observe(preview,{attributes:true,attributeFilter:['src']});
  scene.addEventListener('click',refresh);refresh();return result;
 };
})();
