/* dev895: try on existing full-body outfits without saving. Existing purchase and commit handlers remain authoritative. */
(()=>{
 'use strict';
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const live=(p,owner)=>p.isConnected&&s===owner&&app.firstElementChild===p;
 function plainName(b){const n=b.querySelector('span')?.cloneNode(true);n?.querySelectorAll('rt,rp').forEach(x=>x.remove());return n?.textContent?.trim()||'この ふく'}
 function decorate(){
  const p=app.querySelector('.wardrobe774'),stage=p?.querySelector('.dressStage284'),grid=p?.querySelector('.dressGrid284');
  if(!stage||!grid||p.dataset.preview895)return;
  p.dataset.preview895='yes';const owner=s;
  const cards=[...grid.querySelectorAll('button[data-outfit774],button[onclick^="choose240("]')].filter(b=>!b.disabled&&(b.getAttribute('onclick')!=='choose240(4)'||dressOwned314()));
  if(!cards.length)return;for(const b of grid.querySelectorAll('button')){const name=plainName(b);const status=b.querySelector('small')?.textContent?.trim();if(name&&status)b.setAttribute('aria-label',name+'、'+status);}
  let selected=null,serial=0,committing=false;
  const head=make('div','tryHeader895'),label=make('strong','','ドレス・ふだんぎ'),help=make('small','','ふくと かざりを しちゃく。');
  head.append(label,help);grid.before(head);
  const frame=make('div','tryFrame895');frame.hidden=true;
  const area=make('div','tryArea898'),art=make('div','tryArt898');area.append(art);const im=make('img','tryPortrait895');art.append(im);im.alt='';im.draggable=false;
  const actions=make('div','tryActions895'),status=make('p','tryStatus895');status.setAttribute('role','status');
  const wear=make('button','tryWear895','この ふくを きる'),cancel=make('button','secondary','やめる');wear.type=cancel.type='button';wear.disabled=true;
  actions.append(status,wear,cancel);frame.append(area,actions);stage.append(frame);
  function resetArt(){art.querySelectorAll('.tryJewel898').forEach(x=>x.remove());art.style.width='0px';art.style.height='0px';}
  function fit(){if(!im.naturalWidth||!im.naturalHeight||!stage.classList.contains('trying895'))return;const k=Math.min(area.clientWidth/im.naturalWidth,area.clientHeight/im.naturalHeight);art.style.width=im.naturalWidth*k+'px';art.style.height=im.naturalHeight*k+'px'}
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(!live(p,owner)){ro.disconnect();return}fit()}):null;ro?.observe(area);const cleanup=new MutationObserver(()=>{if(!live(p,owner)){ro?.disconnect();cleanup.disconnect();++serial}});cleanup.observe(app,{childList:true});
  im.addEventListener('load',fit);
  function clear(focus=false){
   ++serial;const previous=selected;selected=null;frame.hidden=true;stage.classList.remove('trying895');wear.disabled=true;resetArt();im.removeAttribute('src');
   for(const b of cards){b.removeAttribute('data-try895');b.removeAttribute('aria-current')}
   if(focus&&previous?.isConnected)previous.focus({preventScroll:true});
  }
  function preview(b){
   if(!live(p,owner)||!b.isConnected||b.disabled)return;
   const path=b.querySelector('img')?.getAttribute('src');if(!path)return;
   const name=plainName(b),request=++serial;
   selected=b;for(const x of cards){x.toggleAttribute('data-try895',x===b);if(x===b)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')}
   frame.hidden=false;stage.classList.remove('trying895');wear.disabled=true;resetArt();im.removeAttribute('src');
   im.alt=name+'の しちゃく';status.textContent='しちゃく：'+name+'（よみこみちゅう）';
   const loaded=new Image();
   loaded.onload=()=>{if(!live(p,owner)||request!==serial||selected!==b)return;im.src=path;stage.classList.add('trying895');const f=p.dataset.wardrobe774,i=f==='ribbon'?Number(b.getAttribute('onclick')?.match(/choose240\((\d+)\)/)?.[1]):Number(b.dataset.outfit774);
    window.HMWardrobe774?.preview(art,f,i);fit();status.textContent='しちゃく：'+name+'（まだ ほぞんしていないよ）';wear.disabled=false};
   loaded.onerror=()=>{if(!live(p,owner)||request!==serial)return;stage.classList.remove('trying895');status.textContent='よみこめなかったよ。いつもの ふくだよ。';wear.disabled=true};
   loaded.src=path;
  }
  for(const b of cards){
   b.addEventListener('click',e=>{if(committing)return;e.preventDefault();e.stopImmediatePropagation();preview(b)},true);
   const small=b.querySelector('small');if(small&&b.getAttribute('aria-pressed')!=='true'){small.textContent='しちゃく';const name=plainName(b);if(name)b.setAttribute('aria-label',name+'、しちゃく')}
  }
  im.addEventListener('error',()=>{if(!selected||!im.getAttribute('src'))return;wear.disabled=true;stage.classList.remove('trying895');resetArt();im.removeAttribute('src');status.textContent='よみこめなかったよ。いつもの ふくだよ。'});
  art.addEventListener('error',e=>{if(e.target!==im&&selected&&stage.classList.contains('trying895')){e.target.closest('.tryJewel898')?.remove();status.textContent='かざりの いちぶを よみこめなかったよ。'}},true);
  cancel.onclick=()=>clear(true);
  wear.onclick=()=>{
   if(!selected||wear.disabled||!live(p,owner))return;
   const b=selected;committing=true;
   try{b.click()}finally{committing=false}
   if(live(p,owner)){status.textContent='きがえを ほぞん できなかったよ。もういちど ためしてね。';wear.focus({preventScroll:true})}
  };
  p.addEventListener('click',e=>{if(selected&&e.target.closest('.closetTabs761 button'))clear()},true);
  p.addEventListener('keydown',e=>{if(e.key==='Escape'&&selected){e.preventDefault();clear(true)}});
 }
 const r=playRoom;playRoom=function(...a){const ret=r.apply(this,a);decorate();return ret};
 const f=friendDress552;friendDress552=function(...a){const ret=f.apply(this,a);decorate();return ret};
})();
