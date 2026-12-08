/* Unified completion for existing hands-on lessons; no scoring or save changes. */
(()=>{
 const node=(tag,cls,text)=>Object.assign(document.createElement(tag),{className:cls,textContent:text||''});
 function finish(){
  const p=app.querySelector(':scope > .activity691');if(!p||p.classList.contains('finish805'))return;
  const nav=p.querySelector('.studyNav630'),title=p.querySelector('h2'),progress=p.querySelector('.studyProgress687'),buddy=p.querySelector('.activityBuddy691');
  if(!nav||!title||!progress||!buddy)return;
  const replay=[...p.querySelectorAll('button')].find(b=>b.textContent.trim()==='もういちど');if(!replay)return;
  const home=nav.querySelector('button:last-child'),back=nav.querySelector('button:first-child');
  if(home)home.textContent='⌂ トップへ';if(back)back.textContent='‹ もどる';
  const head=node('div','finishHead805');head.append(nav,title,progress);
  const body=node('div','finishBody805'),art=node('div','finishArt805'),portrait=buddy.querySelector('img');
  if(portrait){if(outfit240()===4)portrait.src=learningPortrait292(4,'success');portrait.alt='リボン';art.append(portrait)}
  const right=node('div','finishRight805'),message=node('h3','','ぜんぶ できたね！');
  message.setAttribute('role','status');for(const line of buddy.querySelectorAll('p'))if(line.textContent.trim()==='ぜんぶ できたね！')line.remove();right.append(message,buddy);
  // Move all original remaining content and buttons, retaining their handlers.
  const other=[...p.children].filter(e=>e!==head&&e!==body);for(const e of other)right.append(e);
  // Existing back handlers remain attached; prevent duplicated navigation in this view.
  for(const b of right.querySelectorAll('button'))if(b!==replay&&/^(べんきょうへ\s*もどる|もどる)$/.test(b.textContent.trim())){b.textContent='がっこうへ もどる';b.removeAttribute('onclick');b.onclick=()=>leaveStudy630()}
  // Keep replay and return above the optional review, as in the later completion layout.
  const next=node('div','finishNext812'),review=node('details','resultDetail809');
  review.append(node('summary','','できあがりを みる'));
  for(const b of [...right.querySelectorAll('button:not(:disabled)')])next.append(b);
  for(const el of [...right.children])if(el!==message){if(el.textContent.trim()||el.querySelector('img,svg,canvas,button'))review.append(el);else el.remove()}
  right.append(next);if(review.childElementCount>1)right.append(review);
  body.append(art,right);p.replaceChildren(head,body);p.classList.add('finish805','finish809');
 }
 const wrap=(old,done)=>function(...args){const ret=old.apply(this,args);if(done())finish();return ret};
 shapeRender149=wrap(shapeRender149,()=>shape149.i>=shapes149.length);
 ribbonRender150=wrap(ribbonRender150,()=>ribbon150.i>=ribbon150.tasks.length);
 areaRender151=wrap(areaRender151,()=>area151.i>=area151.tasks.length);
 waterRender152=wrap(waterRender152,()=>water152.i>=water152.tasks.length);
 carryRender145=wrap(carryRender145,()=>carry145.i>=carry145.tasks.length);
 borrowRender146=wrap(borrowRender146,()=>borrow146.i>=borrow146.tasks.length);
 tenRender143=wrap(tenRender143,()=>ten143.i>=ten143.tasks.length);
 placeRender158=wrap(placeRender158,()=>place158.i>=place158.tasks.length);
 exchangeRender164=wrap(exchangeRender164,()=>exchange164.i>=3);
 paradeRender156=wrap(paradeRender156,()=>parade156.i>=parade156.tasks.length);
 busRender157=wrap(busRender157,()=>bus157.i>=bus157.tasks.length);
 sceneRender147=wrap(sceneRender147,()=>scene147.i>=scene147.tasks.length);
})();
