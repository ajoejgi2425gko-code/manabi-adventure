/* Shared top navigation on destination and nested headers; preserve contextual back. */
(()=>{
 const label='⌂ トップへ';
 function top(){stopStoryVoice611();friendShop556=null;home()}
 function adapt(){
  const p=app.firstElementChild;if(!p)return;
  if(p.matches('.sceneHome714')){if(!p.querySelector('.version804')){const mark=document.createElement('small');mark.className='version804';mark.textContent=(document.title.match(/(?:v|dev)\d+[a-z]*$/)||[''])[0];mark.setAttribute('aria-label','ゲームバージョン '+mark.textContent);(p.querySelector('.top231')||p).append(mark)}return}
  // Preserve the study-specific partial-progress and audio cleanup handler.
  for(const nav of p.querySelectorAll('.studyNav630')){
   const b=[...nav.querySelectorAll('button')].find(x=>/トップ|ホーム/.test(x.textContent));
   if(!b)continue;
   if(b.textContent!==label)b.textContent=label;
   if(nav.firstElementChild!==b)nav.prepend(b);
  }
  if(p.matches('.academy718'))return;
  const h=p.querySelector(':scope > .top734,:scope > .head783,:scope > .roomTop755,:scope > .sceneTop715,:scope > .friendTop740');
  if(!h)return;
  if(h.querySelector('.top797'))return;
  const existing=[...h.querySelectorAll('button')].find(b=>/トップ|ホーム/.test(b.textContent));
  if(existing){if(existing.textContent!==label)existing.textContent=label;existing.classList.add('top797');existing.removeAttribute('onclick');existing.onclick=top;if(h.firstElementChild!==existing)h.prepend(existing);return}
  const b=h.querySelector('button');
  if(b&&p.matches('.heartFriends766,.heartStory766,.heartLife766')&&!p.dataset.shop783){b.textContent=label;b.classList.add('top797');b.removeAttribute('onclick');b.onclick=top;return}
  const t=document.createElement('button');t.type='button';t.textContent=label;t.className='top797';t.onclick=top;h.prepend(t);
 }
 new MutationObserver(adapt).observe(app,{childList:true,subtree:true});
})();
