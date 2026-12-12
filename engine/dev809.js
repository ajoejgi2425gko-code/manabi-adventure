/* Extend the established school completion screen to older activities. Keep original buttons and results. */
(()=>{
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 function finish(short=false){
  const p=app.querySelector(':scope > .activity691');if(!p||p.classList.contains('finish805'))return;
  const nav=p.querySelector('.studyNav630'),title=p.querySelector('h2'),progress=p.querySelector('.studyProgress687'),buddy=p.querySelector('.activityBuddy691');
  if(!nav||!title||!progress||!buddy)return;
  const image=make('img','');image.src=learningPortrait292(outfit240(),'success');image.alt='リボン';
  const head=make('div','finishHead805');head.append(nav,title,progress);
  const back=nav.querySelector('button:first-child'),top=nav.querySelector('button:last-child');if(back)back.textContent='‹ もどる';if(top)top.textContent='⌂ トップへ';
  const body=make('div','finishBody805'),art=make('div','finishArt805'),right=make('div','finishRight805'),msg=make('h3','',short?'できたね！':'ぜんぶ できたね！');msg.setAttribute('role','status');art.append(image);right.append(msg);
  const view=p.querySelector('.handsView763'),actions=p.querySelector('.handsActions763');
  const contents=view&&actions?[...view.children,...actions.children]:[...p.children];
  for(const el of contents){if(el===head||el===buddy||el===nav||el===title||el===progress||el.matches('.studyNav630,.activityBuddy691,.handsHeader763,.cast784'))continue;right.append(el)}
  // Put next actions first. Keep all original result content in an expandable review,
  // including the explanation and disabled answer buttons. Move nodes, not HTML.
  const buttons=[...right.querySelectorAll('button:not(:disabled)')];
  const next=make('div','finishNext812');for(const b of buttons)next.append(b);
  const fake=right.querySelector('.oldFinish789');if(fake)fake.remove();
  const review=make('details','resultDetail809');review.append(make('summary','','できあがりを みる'));
  for(const el of [...right.children])if(el!==msg){if(el.textContent.trim()||el.querySelector('img,svg,canvas,button'))review.append(el)}
  right.append(next);if(review.childElementCount>1)right.append(review);
  p.className='panel activity691 finish805 finish809';body.append(art,right);p.replaceChildren(head,body);
 }
 const wrap=(fn,done,short=false)=>function(...a){const ret=fn.apply(this,a);if(done())finish(short);return ret};
 libraryRender55=wrap(libraryRender55,()=>library55.i>=library55.qs.length);
 columnRender58=wrap(columnRender58,()=>col58.i>=col58.steps.length);
 potionRender110=wrap(potionRender110,()=>potion110.i>=4);
 shopKanaRender130=wrap(shopKanaRender130,()=>shopKana130.i>=shopKana130.tasks.length);
 readRender136=wrap(readRender136,()=>read136.i>=reading136[read136.story][3].length);
 partRender138=wrap(partRender138,()=>part138.i>=particle138.length);
 fruitRender153=wrap(fruitRender153,()=>fruit153.phase===3);
 clockRender96=wrap(clockRender96,()=>clock96.i>=clock96.tasks.length);
 // dev812: remaining legacy activities, preserving the original result controls.
 cakeRender94=wrap(cakeRender94,()=>cake94.i>=tasks94.length);
 windowRender95=wrap(windowRender95,()=>window95.i>=windowTasks95.length);
 ribbonRender97=wrap(ribbonRender97,()=>ribbon97.i>=ribbon97.tasks.length);
 juiceRender98=wrap(juiceRender98,()=>juice98.i>=juice98.tasks.length);
 boxRender105=wrap(boxRender105,()=>box105.i>=boxTasks105.length);
 gemRender106=wrap(gemRender106,()=>gem106.i>=gemTasks106.length);
 longRender107=wrap(longRender107,()=>long107.i>=longTasks107.length);
 storyRender108=wrap(storyRender108,()=>story108.i>=storyTasks108.length);
 shareRender109=wrap(shareRender109,()=>share109.i>=share109.rounds.length);
 weighRender111=wrap(weighRender111,()=>weigh111.i>=weighTasks111.length);
 pizzaRender112=wrap(pizzaRender112,()=>pizza112.i>=pizzaTasks112.length);
 letterRender99=wrap(letterRender99,()=>letter99.i>=letter99.tasks.length);
 castleRender56=wrap(castleRender56,()=>castle56.done,true);
 shopRender53=wrap(shopRender53,()=>shop53.phase===2&&shop53.paid===true,true);
 seqRender137=wrap(seqRender137,()=>seq137.done,true);
 sentRender139=wrap(sentRender139,()=>sent139.done&&sent139.i===sentence139.length-1);
 feelRender140=wrap(feelRender140,()=>feel140.phase===2&&feel140.i===feelings140.length-1);
})();
