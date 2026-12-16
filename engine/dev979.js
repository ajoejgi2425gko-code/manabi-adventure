/* dev979: hands-on counting and payment, clear celebration without changing rewards. */
(()=>{
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 // The active grade-2 activities, not the legacy story/market quiz engines.
 const cake=cakeRender94;
 cakeRender94=function(...args){const ret=cake.apply(this,args),z=cake94,t=tasks94[z?.i],svg=app.querySelector('.cakePicture94');if(!t||!svg)return ret;
  const [n,k]=t;svg.classList.add('cakeTouch979');const slices=[...svg.querySelectorAll(':scope > path')];
  slices.forEach((slice,j)=>{slice.classList.add('cakeSlice979');slice.dataset.slice979=String(j);slice.style.cursor=z.ok?'default':'pointer';if(!z.ok)slice.addEventListener('click',()=>{if(cake94===z&&svg.isConnected&&!z.ok)cakePick94(j)});});
  // All decorations above a slice are transparent to touch; the original numbered buttons remain keyboard alternatives.
  for(const node of svg.querySelectorAll(':scope > g,:scope > circle,:scope > text'))node.style.pointerEvents='none';
  const info=el('div','fraction979');const chosen=el('div','fractionBar979');for(let j=0;j<n;j++){const unit=el('span',z.selected.includes(j)?'selected979':'',String(j+1));chosen.append(unit)}
  info.append(chosen,el('strong','',`えらんだ ケーキ：${z.selected.length} / ${n} 切れ`));
  if(z.ok)info.append(el('p','',n===4&&k===2?'4つに わけた 2つぶんは、2つに わけた 1つぶんと おなじだね。':`${n}つに おなじ 大きさで わけた うちの ${k}つぶんだね。`));
  else info.append(el('p','','ケーキを 直接 タッチしても えらべるよ。'));
  svg.after(info);return ret;
 };
 const shop=shopRender53;
 shopRender53=function(...args){const ret=shop.apply(this,args),z=shop53;if(!z)return ret;
  const tray=app.querySelector('.coinTray54');if(z.phase===2&&!z.paid&&tray){const total=coinTotal54(z.coins||[]),target=z.order.change;const line=el('div','coinProgress979');line.append(el('strong','',`わたす おつり：${target}円`),el('p','',`いま ならべた お金：${total}円`));const progress=el('progress');progress.max=target;progress.value=Math.min(total,target);progress.setAttribute('aria-label','ならべた お金の きんがく');line.append(progress);tray.before(line);
   for(const b of tray.querySelectorAll('button'))b.title='タッチして もどす';
   for(const b of app.querySelectorAll('.shopKeys53 button,.coinTray54 button'))b.classList.add('coinTouch979');
  }return ret;
 };
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){const ret=render.apply(this,args),a=hmAdventureRun;if(a?.owner!==s||a.run.phase!=='done')return ret;const p=app.querySelector('.victory708'),finish=p?.querySelector('button[onclick="hmAdventureFinish()"]');if(!finish)return ret;const card=el('section','victorySummary979');card.append(el('strong','','まほうが とどいたよ！'));const stars=el('div','victoryStars979');stars.setAttribute('aria-label','6つの光を とどけたよ');for(let i=0;i<6;i++)stars.append(el('span','','✦'));card.append(stars,el('p','','6つの ひかりが あつまったね。'));finish.before(card);finish.classList.add('finish979');return ret;};
 const finishBefore=hmAdventureFinish;
 hmAdventureFinish=function(...args){const a=hmAdventureRun,owner=s;if(a?.owner!==owner||a.run.phase!=='done')return finishBefore.apply(this,args);const id=a.run.id,first=!hmState().adventure.cleared.includes(id),wallet=hmWallet295().jewels;const ret=finishBefore.apply(this,args);if(ret===false||s!==owner||hmAdventureRun||!hmState().adventure.cleared.includes(id))return ret;const p=app.querySelector('.adventureFinish777 .result777');if(!p)return ret;const gain=hmWallet295().jewels-wallet;const banner=el('section','finished979');banner.append(el('strong','',first?'はじめての クリア！':'また たすけられたね！'),el('p','',gain>0?`ジュエル ＋${gain}　おはなしを すすめられるよ。`:'おはなしを すすめられるよ。'));p.prepend(banner);return ret;};
})();
