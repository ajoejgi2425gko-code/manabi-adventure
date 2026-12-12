/* dev925: keep the selected friend when returning to the roster; profile-local transient state. */
(()=>{
 const club=hmFriendClub,selected=new WeakMap();
 hmFriendClub=function(...args){
  const owner=s,ret=club.apply(this,args),roster=app.querySelector('.roster734');
  if(!roster)return ret;
  const cards=[...roster.querySelectorAll('[data-friend734]')];
  const previous=selected.get(owner);
  for(const card of cards)card.addEventListener('click',()=>{if(owner===s&&card.isConnected)selected.set(owner,card.dataset.friend734)});
  const wanted=cards.find(b=>b.dataset.friend734===previous);
  if(wanted&&wanted.getAttribute('aria-pressed')!=='true')wanted.click();
  return ret;
 };
})();
