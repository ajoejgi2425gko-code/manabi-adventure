/* dev886: Stella fixed-art everyday poses, no bone transforms, static poses saved per profile. */
(()=>{'use strict';
 const assets={"bow":{"path":"assets/sprite886/bow.webp","limit":520,"label":"おじぎ","sha256":"f9c4e64eaba18af5ebe5b37de0753bc49c3e53981c813b33c287627e57675932","source_size":[495,854],"placement":[99,32,890,1536]},"read":{"path":"assets/sprite886/read.webp","limit":520,"label":"ほんを よむ","sha256":"ed82a9c5458a20ee58e0a8ed311bc7249aca3e107f2804b6d247c2197e805d92","source_size":[493,853],"placement":[100,32,888,1536]},"gift":{"path":"assets/sprite886/gift.webp","limit":520,"label":"プレゼント","sha256":"a15effd83d1d34eb29246741efa4ebde352036c5b82a666cd37d88a691cb0fe7","source_size":[501,858],"placement":[95,32,897,1536]},"cheer":{"path":"assets/sprite886/cheer.webp","limit":600,"label":"おうえん","sha256":"9e93ff59736f644db33a77e1212cf16b7f27b800748e93d22c044cdfd9ca2f4b","source_size":[865,1416],"placement":[75,32,938,1536]}};
 Object.assign(assets,{"joy": {"path": "assets/art730-stella-joy.webp", "label": "にっこり", "limit": 880}, "shy": {"path": "assets/art741-stella-shy.webp", "label": "てれる", "limit": 880}});
 const base='assets/ch-stella-casual.webp';
 const resident='stella';
 const panelSel='.roomVisit756[data-room-visit756="stella"]';
 const imgSel='[data-room-resident755="stella"][data-role755="resident"] .roomFigureArt755 > img:first-child';
 const paths=new Set(Object.values(assets).map(a=>a.path));
 const jobs=new WeakMap(); const preloads=new Map(); let active=null;
 const owner=()=>typeof s!=='undefined'?s:null;
 const hasParts=()=>false;
 const getSrc=im=>im.getAttribute('src');
 const jewel=im=>im.parentElement.children.length!==1||!!im.parentElement.querySelector('.roomJewel755,.roomCanvas866,[data-room-jewel],.partsWorn866');
 function height(im){const r=im.getBoundingClientRect();return Math.min(r.height,r.width*(1600/1088))*1550/1600}
 function eligible(im,p){return !!(im?.isConnected&&p?.isConnected&&p.contains(im)&&!hasParts()&&!jewel(im)&&!im.parentElement.classList.contains('partsWorn866')&&im.getAttribute('src')&&(getSrc(im)===base||paths.has(getSrc(im))&&jobs.has(im)))}
 function preload(path){if(preloads.has(path))return preloads.get(path);
  const promise=new Promise((resolve,reject)=>{const im=new Image();let timer=setTimeout(()=>reject(Error('timeout')),8000);im.onload=()=>{clearTimeout(timer);const [w,h]=({"assets/art730-stella-joy.webp": [1024, 1536], "assets/art741-stella-shy.webp": [720, 1040]})[path]||[1088,1600];im.naturalWidth===w&&im.naturalHeight===h?resolve():reject(Error('size'))};im.onerror=()=>{clearTimeout(timer);reject(Error('image'))};im.src=path});preloads.set(path,promise);promise.catch(()=>preloads.delete(path));return promise}
 function reset(job){if(!job)return;clearTimeout(job.timer);clearInterval(job.walk);job.cancelled=true;if(jobs.get(job.im)===job){jobs.delete(job.im);if(paths.has(getSrc(job.im)))job.im.src=base}if(active===job){active=null;if(job.status?.isConnected)job.status.textContent='';}}
 function valid(j){return !document.hidden&&!j.cancelled&&j.owner===owner()&&jobs.get(j.im)===j&&eligible(j.im,j.panel)}
 function set(j,key){if(!valid(j)||height(j.im)<=0||height(j.im)>assets[key].limit){reset(j);return false}j.im.src=assets[key].path;return true}
 async function play(im,p,key,status,restore=false){
  if(active)reset(active);
  if(document.hidden||!eligible(im,p)||getSrc(im)!==base||height(im)<=0||height(im)>assets[key].limit){status.textContent='この ふくや おおきさでは いつもの えを つかうよ。';return false}
  const j={im,panel:p,owner:owner(),status,key,cancelled:false};jobs.set(im,j);active=j;status.textContent='よみこみちゅう…';
  const walk=false;
  try{await Promise.all([key].map(k=>preload(assets[k].path)));
   if(!valid(j)){reset(j);return false}if(!set(j,key))return false;
   if(!walk&&!restore&&!HMPoses1242.commit(j.owner,resident,key,assets)){
    reset(j);status.textContent='ほぞん できなかったよ。もういちど ためしてね。';return false;
   }
   status.textContent=assets[key].label+'！';
   if(walk)j.timer=setTimeout(()=>{reset(j);schedule()},2720);
   return true;
  }catch(_){const current=active===j;reset(j);if(current&&status.isConnected)status.textContent='よみこめなかったよ。もういちど ためしてね。';return false}
 }
 let observedImage=null,observedNav=null;
 const geometry=new ResizeObserver(schedule);
 function refresh(){const p=app.querySelector(panelSel),im=p?.querySelector(imgSel),nav=p?.querySelector('.roomVisitActions762');
  if(active&&(!valid(active)||!p||active.panel!==p||im!==active.im||!paths.has(getSrc(active.im))&&getSrc(active.im)!==base)){reset(active)}
  if(observedImage!==im||observedNav!==nav){geometry.disconnect();observedImage=im;observedNav=nav;if(im)geometry.observe(im);if(nav)geometry.observe(nav);}
  if(!p||!nav||!im)return;
  if(active&&paths.has(getSrc(im))&&(height(im)<=0||height(im)>assets[active.key].limit))reset(active);
  let ui=nav.querySelector('[data-sprite886]');
  if(!eligible(im,p)){if(ui)ui.remove();return}
  if(ui&&(ui._spriteImage!==im||ui._owner1242!==owner())){ui.remove();ui=null}if(!ui){ui=document.createElement('details');ui.dataset.sprite886='';ui._spriteImage=im;ui._owner1242=owner();ui.className='sprite886';const summary=document.createElement('summary');summary.textContent='しぐさ';ui.append(summary);const body=document.createElement('div');body.className='spriteChoices886';const status=document.createElement('span');status.setAttribute('role','status');status.className='spriteStatus886';
   for(const key of ['joy','shy','cheer','bow','read','gift']){const b=document.createElement('button');b.type='button';b.dataset.pose886=key;b.textContent=assets[key].label;b.onclick=()=>{if(!p.isConnected||ui._owner1242!==owner())return;ui._failed1242=null;ui.open=false;summary.focus({preventScroll:true});play(im,p,key,status)};body.append(b)}
   const back=document.createElement('button');back.type='button';back.textContent='いつもの ポーズ';back.onclick=()=>{if(!p.isConnected||ui._owner1242!==owner())return;if(!HMPoses1242.commit(owner(),resident,null,assets)){status.textContent='ほぞん できなかったよ。';return}reset(active);status.textContent='';ui.open=false;summary.focus({preventScroll:true})};body.append(back);const note=document.createElement('p');note.className='spriteNote886';note.textContent='おおきな がめんでは、きれいな えを まもるため、つかえない しぐさも あるよ。';note.hidden=true;body.append(note);summary.append(status);ui.append(body);nav.append(ui);ui.addEventListener('toggle',schedule);
  }
  let unavailable=false;for(const b of ui.querySelectorAll('[data-pose886]')){const limit=assets[b.dataset.pose886].limit,disabled=height(im)<=0||height(im)>limit;if(b.disabled!==disabled)b.disabled=disabled;unavailable=unavailable||disabled;b.title=disabled?'この大きさでは もとの えを つかうよ':''}
  const remembered=HMPoses1242.read(owner(),resident,assets);
  if(!active&&!document.hidden&&remembered&&ui._failed1242!==remembered&&getSrc(im)===base&&height(im)>0&&height(im)<=assets[remembered].limit){
   ui._failed1242=remembered;
   play(im,p,remembered,ui.querySelector('[role="status"]'),true).then(ok=>{if(ok)ui._failed1242=null});
  }
  const note=ui.querySelector('.spriteNote886');if(note.hidden===unavailable)note.hidden=!unavailable;
  if(ui.open){const body=ui.querySelector('.spriteChoices886'),r=ui.getBoundingClientRect(),width=body.offsetWidth,edge=8;const left=Math.max(edge,Math.min(r.right-width,innerWidth-width-edge));const offset=r.right-left-width;const pos=offset+'px';if(body.style.right!==pos)body.style.right=pos;}

 }
 let scheduled=false;function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh()})}}
 // Detect changes in appearance and navigation. Do not intercept existing interaction handlers.
 new MutationObserver(schedule).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src','class']});
 addEventListener('resize',()=>{if(active)reset(active);schedule()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset(active);else schedule()});
 app.addEventListener('load',schedule,true); app.addEventListener('error',e=>{if(active&&e.target===active.im&&paths.has(getSrc(active.im))){const status=active.status;preloads.delete(getSrc(active.im));reset(active);if(status?.isConnected)status.textContent='よみこめなかったよ。もういちど ためしてね。'}},true);

 document.addEventListener('pointerdown',e=>{const ui=app.querySelector('[data-sprite886][open]');if(ui&&!ui.contains(e.target))ui.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const ui=app.querySelector('[data-sprite886][open]');if(ui){ui.open=false;ui.querySelector('summary')?.focus();}});
 refresh();
 window.HMSprite886=Object.freeze({refresh,reset:()=>reset(active),assets});
})();
