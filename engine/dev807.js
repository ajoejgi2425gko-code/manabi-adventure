/* One shared top action for narrative and album views; keep original contextual back. */
(()=>{
 const top=()=>{stopStoryVoice611();friendShop556=null;home()};
 function adapt(){
  const p=app.firstElementChild;if(!p)return;
  if(!p.matches('.story285,.storyClear775,.branch780,.album759,.intro740'))return;
  const bar=p.querySelector('.missionTop740,.albumHead759,.branchHead780');
  const current=p.querySelector('.top807');
  if(current){if(bar&&current.parentElement!==bar){current.classList.remove('topStandalone807');bar.prepend(current)}return;}
  const existing=p.querySelector('.storyHome707');
  if(p.matches('.storyClear775')){const old=[...p.querySelectorAll('.clearActions775 button')].find(x=>x.textContent==='ホームへ');if(old){old.textContent='⌂ トップへ';old.classList.add('top807','topStandalone807');old.onclick=top;p.prepend(old);return}}
  if(existing){existing.classList.add('top807');existing.textContent='⌂ トップへ';existing.onclick=top;existing.parentElement.prepend(existing);return}
  const b=document.createElement('button');b.type='button';b.className='top807 topStandalone807';b.textContent='⌂ トップへ';b.onclick=top;
  if(bar){b.classList.remove('topStandalone807');bar.prepend(b)}else p.prepend(b);
 }
 new MutationObserver(adapt).observe(app,{childList:true,subtree:true});
})();
