/* dev770: icons on the existing three wardrobe destinations; handlers and tab state are untouched. */
(()=>{
 const icons={dress:'ch-ribbon-magic.webp',accessory:'accessory-star.webp',looks:'accessory-dream.webp'};
 const previous=playRoom;
 playRoom=function(...args){
  const result=previous.apply(this,args);
  const pane=app.querySelector('.closet761');
  if(!pane)return result;
  for(const button of pane.querySelectorAll('.closetTabs761 [data-tab761]')){
   if(button.querySelector('.wardrobeIcon770'))continue;
   const label=button.textContent;
   const icon=document.createElement('img');icon.className='wardrobeIcon770';icon.src='assets/'+icons[button.dataset.tab761];icon.alt='';icon.setAttribute('aria-hidden','true');icon.draggable=false;
   const text=document.createElement('span');text.textContent=label;button.replaceChildren(icon,text);
  }
  const tabs=pane.querySelector('.closetTabs761');
  // Each actual selection keeps its original handler; reset the new independent scroll pane.
  tabs?.addEventListener('click',()=>{const active=pane.querySelector('.closetPage761:not([hidden])');if(active)active.scrollTop=0});
  return result;
 };
})();
