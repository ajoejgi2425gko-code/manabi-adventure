/* dev924: storybook layout, preserve actual event controls and records. */
(()=>{
 const render=hmFriendStoryRender;
 hmFriendStoryRender=function(...args){
  const ret=render.apply(this,args),r=hmFriendRun;
  if(!r||r.owner!==s)return ret;
  const bubble=app.querySelector('.friendBubble620'),panel=bubble?.parentElement;
  const art=panel?.querySelector(':scope > .hmScene,:scope > .hmCG259');
  if(!panel||!art||panel.querySelector('.outing924'))return ret;
  const frame=document.createElement('section');frame.className='outing924';
  const visual=document.createElement('div');visual.className='outingArt924';
  const content=document.createElement('div');content.className='outingContent924';
  const nav=document.createElement('div');nav.className='outingNav924';
  const progress=[...panel.children].find(e=>e.tagName==='P'&&/^おはなし \d+ \/ \d+$/.test(e.textContent.trim()));
  const replay=panel.querySelector(':scope > .replay914');
  const actions=[...panel.querySelectorAll(':scope > button')];
  art.before(frame);visual.append(art);if(progress){progress.classList.add('outingProgress924');content.append(progress)}
  if(replay)content.append(replay);content.append(bubble);
  nav.append(...actions);content.append(nav);frame.append(visual,content);window.scrollTo(0,0);
  return ret;
 };
})();
