/* dev880: Aqua fixed-art everyday poses, no bone transforms, static poses saved per profile. */
(()=>{'use strict';
 const assets={"wave":{"path":"assets/sprite880/wave.webp","limit":520,"label":"てを ふる","sha256":"8ab055503b26ee7092b4b2e0f3b8dd9a60b12e462bd9f451a531c984afbe76d4"},"bow":{"path":"assets/sprite880/bow.webp","limit":520,"label":"おじぎ","sha256":"273dca4d58eee9e2e6d0a6e8d3c93d9221326d3f5c164fbd0825cca236b8cda5"},"read":{"path":"assets/sprite880/read.webp","limit":520,"label":"ほんを よむ","sha256":"3428977c601be69f1d3e2ee51fb26e5691ae9f415b4c5734eafe8c5dd6da7693"},"gift":{"path":"assets/sprite880/gift.webp","limit":520,"label":"プレゼント","sha256":"510a47c215b85860519e6544e685de34b4a4e7bd92681475cbb700c4fba04881"}};
 Object.assign(assets,{"joy": {"path": "assets/ch-aqua-casual-joy.webp", "label": "にっこり", "limit": 880}, "surprise": {"path": "assets/ch-aqua-casual-surprise683.webp", "label": "びっくり", "limit": 880}, "worried": {"path": "assets/ch-aqua-casual-worried.webp", "label": "こまる", "limit": 880}});
 const base='assets/ch-aqua-casual.webp';
 const resident='aqua';
 const panelSel='.roomVisit756[data-room-visit756="aqua"]';
 const imgSel='[data-room-resident755="aqua"][data-role755="resident"] .roomFigureArt755 > img:first-child';
 const paths=new Set(Object.values(assets).map(a=>a.path));
 const jobs=new WeakMap(); const preloads=new Map(); let active=null;
 const owner=()=>typeof s!=='undefined'?s:null;
 const hasParts=()=>false;
 const getSrc=im=>im.getAttribute('src');
 const jewel=im=>im.parentElement.children.length!==1||!!im.parentElement.querySelector('.roomJewel755,.roomCanvas866,[data-room-jewel],.partsWorn866');
 function height(im){const r=im.getBoundingClientRect();return Math.min(r.height,r.width*(1600/1088))*1550/1600}
 function eligible(im,p){return !!(im?.isConnected&&p?.isConnected&&p.contains(im)&&!hasParts()&&!jewel(im)&&!im.parentElement.classList.contains('partsWorn866')&&im.getAttribute('src')&&(getSrc(im)===base||paths.has(getSrc(im))&&jobs.has(im)))}
 function preload(path){if(preloads.has(path))return preloads.get(path);
  const promise=new Promise((resolve,reject)=>{const im=new Image();let timer=setTimeout(()=>reject(Error('timeout')),8000);im.onload=()=>{clearTimeout(timer);const [w,h]=({"assets/ch-aqua-casual-joy.webp": [884, 1246], "assets/ch-aqua-casual-surprise683.webp": [1024, 1536], "assets/ch-aqua-casual-worried.webp": [760, 1000]})[path]||[1088,1600];im.naturalWidth===w&&im.naturalHeight===h?resolve():reject(Error('size'))};im.onerror=()=>{clearTimeout(timer);reject(Error('image'))};im.src=path});preloads.set(path,promise);promise.catch(()=>preloads.delete(path));return promise}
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
  let ui=nav.querySelector('[data-sprite880]');
  if(!eligible(im,p)){if(ui)ui.remove();return}
  if(ui&&(ui._spriteImage!==im||ui._owner1242!==owner())){ui.remove();ui=null}if(!ui){ui=document.createElement('details');ui.dataset.sprite880='';ui._spriteImage=im;ui._owner1242=owner();ui.className='sprite880';const summary=document.createElement('summary');summary.textContent='しぐさ';ui.append(summary);const body=document.createElement('div');body.className='spriteChoices880';const status=document.createElement('span');status.setAttribute('role','status');status.className='spriteStatus880';
   for(const key of ['joy','surprise','worried','wave','bow','read','gift']){const b=document.createElement('button');b.type='button';b.dataset.pose880=key;b.textContent=assets[key].label;b.onclick=()=>{if(!p.isConnected||ui._owner1242!==owner())return;ui._failed1242=null;ui.open=false;summary.focus({preventScroll:true});play(im,p,key,status)};body.append(b)}
   const back=document.createElement('button');back.type='button';back.textContent='いつもの ポーズ';back.onclick=()=>{if(!p.isConnected||ui._owner1242!==owner())return;if(!HMPoses1242.commit(owner(),resident,null,assets)){status.textContent='ほぞん できなかったよ。';return}reset(active);status.textContent='';ui.open=false;summary.focus({preventScroll:true})};body.append(back);const note=document.createElement('p');note.className='spriteNote880';note.textContent='おおきな がめんでは、きれいな えを まもるため、つかえない しぐさも あるよ。';note.hidden=true;body.append(note);summary.append(status);ui.append(body);nav.append(ui);ui.addEventListener('toggle',schedule);
  }
  let unavailable=false;for(const b of ui.querySelectorAll('[data-pose880]')){const limit=assets[b.dataset.pose880].limit,disabled=height(im)<=0||height(im)>limit;if(b.disabled!==disabled)b.disabled=disabled;unavailable=unavailable||disabled;b.title=disabled?'この大きさでは もとの えを つかうよ':''}
  const remembered=HMPoses1242.read(owner(),resident,assets);
  if(!active&&!document.hidden&&remembered&&ui._failed1242!==remembered&&getSrc(im)===base&&height(im)>0&&height(im)<=assets[remembered].limit){
   ui._failed1242=remembered;
   play(im,p,remembered,ui.querySelector('[role="status"]'),true).then(ok=>{if(ok)ui._failed1242=null});
  }
  const note=ui.querySelector('.spriteNote880');if(note.hidden===unavailable)note.hidden=!unavailable;
  if(ui.open){const body=ui.querySelector('.spriteChoices880'),r=ui.getBoundingClientRect(),width=body.offsetWidth,edge=8;const left=Math.max(edge,Math.min(r.right-width,innerWidth-width-edge));const offset=r.right-left-width;const pos=offset+'px';if(body.style.right!==pos)body.style.right=pos;}

 }
 let scheduled=false;function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh()})}}
 // Detect changes in appearance and navigation. Do not intercept existing interaction handlers.
 new MutationObserver(schedule).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src','class']});
 addEventListener('resize',()=>{if(active)reset(active);schedule()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset(active);else schedule()});
 app.addEventListener('load',schedule,true); app.addEventListener('error',e=>{if(active&&e.target===active.im&&paths.has(getSrc(active.im))){const status=active.status;preloads.delete(getSrc(active.im));reset(active);if(status?.isConnected)status.textContent='よみこめなかったよ。もういちど ためしてね。'}},true);

 document.addEventListener('pointerdown',e=>{const ui=app.querySelector('[data-sprite880][open]');if(ui&&!ui.contains(e.target))ui.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const ui=app.querySelector('[data-sprite880][open]');if(ui){ui.open=false;ui.querySelector('summary')?.focus();}});
 refresh();
 window.HMSprite880=Object.freeze({refresh,reset:()=>reset(active),assets});
})();
