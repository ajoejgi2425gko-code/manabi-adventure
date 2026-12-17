/* dev878: fixed-art everyday poses, no bone transforms, static poses saved per profile. */
(()=>{'use strict';
 const assets={"gift":{"path":"assets/sprite878/gift.webp","limit":460,"label":"プレゼント","sha256":"61d647346aff635d9e8bc1d16508fdf3cf0305a3235acb3d5cafa5a79e5fb4f5","source_size":[358,698],"placement":[125,9,774,1509],"visible_ratio":0.982421875},"walk-a":{"path":"assets/sprite878/walk-a.webp","limit":460,"label":"あしぶみ","sha256":"8054a1d30433904c9833bae350ff63df3e69ccf1517883b9d1e7da35acffe844","source_size":[368,697],"placement":[113,9,797,1509],"visible_ratio":0.982421875},"walk-b":{"path":"assets/sprite878/walk-b.webp","limit":460,"label":"あしぶみ","sha256":"13221ee80fea867f1e77d1031b08de0e8ed271908fce1213c2dd2adea97ce93b","source_size":[377,698],"placement":[104,9,815,1509],"visible_ratio":0.982421875},"wave":{"path":"assets/sprite878/wave.webp","limit":280,"label":"てを ふる","sha256":"1d8001c3d6fb43a4e6a4bf203709141c62dde256e7d8b5bce0e80492f1de7d1d","source_size":[228,459],"placement":[137,9,750,1509],"visible_ratio":0.982421875},"welcome":{"path":"assets/sprite878/welcome.webp","limit":280,"label":"かんげい","sha256":"746c27269f625620b127c4a450a501971fe51d9816f69cb20a1d357b15494d1a","source_size":[244,457],"placement":[109,9,806,1509],"visible_ratio":0.982421875},"bow":{"path":"assets/sprite878/bow.webp","limit":280,"label":"おじぎ","sha256":"63d45dd7d690551ebf89b11ac33087c331d76bbb2f83500392c570bcca166283","source_size":[223,484],"placement":[164,9,695,1509],"visible_ratio":0.982421875},"read":{"path":"assets/sprite878/read.webp","limit":600,"label":"ほんを よむ","sha256":"c0924c437b2fcadcaaf8d5d8ae71092b3909e3cf04c6135db1f2aef9de5fb210","source_size":[732,1503],"placement":[144,9,735,1509],"visible_ratio":0.982421875}};
 Object.assign(assets,{"joy": {"path": "assets/ribbon-casual-joy.webp", "label": "にっこり", "limit": 880}, "wink": {"path": "assets/ribbon-casual-wink.webp", "label": "ウインク", "limit": 880}, "surprise": {"path": "assets/ribbon-casual-surprise.webp", "label": "びっくり", "limit": 880}, "think": {"path": "assets/ribbon-casual-think.webp", "label": "かんがえる", "limit": 880}, "worried": {"path": "assets/ribbon-casual-worried.webp", "label": "こまる", "limit": 880}});
 const base='assets/ch-ribbon-casual.webp';
 const resident='ribbon';
 const panelSel='.roomVisit756[data-room-visit756="ribbon"]';
 const imgSel='[data-room-resident755="ribbon"][data-role755="resident"] .roomFigureArt755 > img:first-child';
 const paths=new Set(Object.values(assets).map(a=>a.path));
 const jobs=new WeakMap(); const preloads=new Map(); let active=null;
 const owner=()=>typeof s!=='undefined'?s:null;
 const hasParts=()=>owner()?.hmCloset866?.active===true;
 const getSrc=im=>im.getAttribute('src');
 const jewel=im=>im.parentElement.children.length!==1||!!im.parentElement.querySelector('.roomJewel755,.roomCanvas866,[data-room-jewel],.partsWorn866');
 function height(im){const r=im.getBoundingClientRect();return Math.min(r.height,r.width*1.5)*1509/1536}
 function eligible(im,p){return !!(im?.isConnected&&p?.isConnected&&p.contains(im)&&!hasParts()&&!jewel(im)&&!im.parentElement.classList.contains('partsWorn866')&&im.getAttribute('src')&&(getSrc(im)===base||paths.has(getSrc(im))&&jobs.has(im)))}
 function preload(path){if(preloads.has(path))return preloads.get(path);
  const promise=new Promise((resolve,reject)=>{const im=new Image();let timer=setTimeout(()=>reject(Error('timeout')),8000);im.onload=()=>{clearTimeout(timer);const [w,h]=({"assets/ribbon-casual-joy.webp": [1024, 1536], "assets/ribbon-casual-wink.webp": [1024, 1536], "assets/ribbon-casual-surprise.webp": [1024, 1536], "assets/ribbon-casual-think.webp": [1024, 1536], "assets/ribbon-casual-worried.webp": [1024, 1536]})[path]||[1024,1536];im.naturalWidth===w&&im.naturalHeight===h?resolve():reject(Error('size'))};im.onerror=()=>{clearTimeout(timer);reject(Error('image'))};im.src=path});preloads.set(path,promise);promise.catch(()=>preloads.delete(path));return promise}
 function reset(job){if(!job)return;clearTimeout(job.timer);clearInterval(job.walk);job.cancelled=true;if(jobs.get(job.im)===job){jobs.delete(job.im);if(paths.has(getSrc(job.im)))job.im.src=base}if(active===job){active=null;if(job.status?.isConnected)job.status.textContent='';}}
 function valid(j){return !document.hidden&&!j.cancelled&&j.owner===owner()&&jobs.get(j.im)===j&&eligible(j.im,j.panel)}
 function set(j,key){if(!valid(j)||height(j.im)<=0||height(j.im)>assets[key].limit){reset(j);return false}j.im.src=assets[key].path;return true}
 async function play(im,p,key,status,restore=false){
  if(active)reset(active);
  if(document.hidden||!eligible(im,p)||getSrc(im)!==base||height(im)<=0||height(im)>assets[key].limit){status.textContent='この ふくや おおきさでは いつもの えを つかうよ。';return false}
  const j={im,panel:p,owner:owner(),status,key,cancelled:false};jobs.set(im,j);active=j;status.textContent='よみこみちゅう…';
  const walk=key==='walk-a';
  try{await Promise.all((walk?['walk-a','walk-b']:[key]).map(k=>preload(assets[k].path)));
   if(!valid(j)){reset(j);return false}if(!set(j,key))return false;
   if(!walk&&!restore&&!HMPoses1242.commit(j.owner,resident,key,assets)){
    reset(j);status.textContent='ほぞん できなかったよ。もういちど ためしてね。';return false;
   }
   status.textContent=assets[key].label+'！';
   if(walk&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let a=true;j.walk=setInterval(()=>{a=!a;set(j,a?'walk-a':'walk-b')},340)}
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
  let ui=nav.querySelector('[data-sprite878]');
  if(!eligible(im,p)){if(ui)ui.remove();return}
  if(ui&&(ui._spriteImage!==im||ui._owner1242!==owner())){ui.remove();ui=null}if(!ui){ui=document.createElement('details');ui.dataset.sprite878='';ui._spriteImage=im;ui._owner1242=owner();ui.className='sprite878';const summary=document.createElement('summary');summary.textContent='しぐさ';ui.append(summary);const body=document.createElement('div');body.className='spriteChoices878';const status=document.createElement('span');status.setAttribute('role','status');status.className='spriteStatus878';
   for(const key of ['joy','wink','surprise','think','worried','wave','welcome','bow','read','gift','walk-a']){const b=document.createElement('button');b.type='button';b.dataset.pose878=key;b.textContent=assets[key].label;b.onclick=()=>{if(!p.isConnected||ui._owner1242!==owner())return;ui._failed1242=null;ui.open=false;summary.focus({preventScroll:true});play(im,p,key,status)};body.append(b)}
   const back=document.createElement('button');back.type='button';back.textContent='いつもの ポーズ';back.onclick=()=>{if(!p.isConnected||ui._owner1242!==owner())return;if(!HMPoses1242.commit(owner(),resident,null,assets)){status.textContent='ほぞん できなかったよ。';return}reset(active);status.textContent='';ui.open=false;summary.focus({preventScroll:true})};body.append(back);const note=document.createElement('p');note.className='spriteNote878';note.textContent='おおきな がめんでは、きれいな えを まもるため、つかえない しぐさも あるよ。';note.hidden=true;body.append(note);summary.append(status);ui.append(body);nav.append(ui);ui.addEventListener('toggle',schedule);
  }
  let unavailable=false;for(const b of ui.querySelectorAll('[data-pose878]')){const limit=assets[b.dataset.pose878].limit,disabled=height(im)<=0||height(im)>limit;if(b.disabled!==disabled)b.disabled=disabled;unavailable=unavailable||disabled;b.title=disabled?'この大きさでは もとの えを つかうよ':''}
  const remembered=HMPoses1242.read(owner(),resident,assets);
  if(!active&&!document.hidden&&remembered&&ui._failed1242!==remembered&&getSrc(im)===base&&height(im)>0&&height(im)<=assets[remembered].limit){
   ui._failed1242=remembered;
   play(im,p,remembered,ui.querySelector('[role="status"]'),true).then(ok=>{if(ok)ui._failed1242=null});
  }
  const note=ui.querySelector('.spriteNote878');if(note.hidden===unavailable)note.hidden=!unavailable;
  if(ui.open){const body=ui.querySelector('.spriteChoices878'),r=ui.getBoundingClientRect(),width=body.offsetWidth,edge=8;const left=Math.max(edge,Math.min(r.right-width,innerWidth-width-edge));const offset=r.right-left-width;const pos=offset+'px';if(body.style.right!==pos)body.style.right=pos;}

 }
 let scheduled=false;function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh()})}}
 // Detect changes in appearance and navigation. Do not intercept existing interaction handlers.
 new MutationObserver(schedule).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src','class']});
 addEventListener('resize',()=>{if(active)reset(active);schedule()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset(active);else schedule()});
 app.addEventListener('load',schedule,true); app.addEventListener('error',e=>{if(active&&e.target===active.im&&paths.has(getSrc(active.im))){const status=active.status;preloads.delete(getSrc(active.im));reset(active);if(status?.isConnected)status.textContent='よみこめなかったよ。もういちど ためしてね。'}},true);

 document.addEventListener('pointerdown',e=>{const ui=app.querySelector('[data-sprite878][open]');if(ui&&!ui.contains(e.target))ui.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const ui=app.querySelector('[data-sprite878][open]');if(ui){ui.open=false;ui.querySelector('summary')?.focus();}});
 refresh();
 window.HMSprite878=Object.freeze({refresh,reset:()=>reset(active),assets});
})();
