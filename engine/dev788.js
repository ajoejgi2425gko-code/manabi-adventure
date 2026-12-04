/* v788: use vetted transparent effect art only on existing battle transitions. */
(()=>{
 const preload=['attack','purification','success'].map(k=>{const im=new Image();im.src=`assets/fx788-${k}.webp`;return im});
 const fire=projectile609;
 projectile609=function(stage){
  fire(stage);
  const node=stage?.querySelector('.projectile609:last-of-type')||stage?.querySelector('.projectile609');
  if(!node)return;
  const dx=parseFloat(node.style.getPropertyValue('--dx'))||0,dy=parseFloat(node.style.getPropertyValue('--dy'))||0;
  const img=document.createElement('img');img.src='assets/fx788-attack.webp';img.alt='';img.draggable=false;
  img.style.transform=`rotate(${Math.atan2(dy,dx)}rad)`;
  node.textContent='';node.classList.add('attack788');node.append(img);
 };
 const answer=answer338;
 answer338=function(...args){
  const a=hmAdventureRun,hp=a?.simple338?.hp;
  const r=answer.apply(this,args);
  if(a!==hmAdventureRun||!(a?.simple338?.hp<hp)||a.run.phase!=='done')return r;
  const art=app.querySelector('.victory708 .lastArt708'),team=art?.querySelector('.lastLight787');
  if(team){
   const fx=document.createElement('img');fx.src='assets/fx788-purification.webp';fx.alt='';fx.className='purify788';fx.setAttribute('aria-hidden','true');
   fx.style.left=team.style.left;fx.style.top=team.style.top;fx.style.width=team.style.width;
   art.append(fx);
  }
  const stage=app.querySelector('.victory708 .lastHit708')||app.querySelector('.victory708 .quest286Frame > :is(.hmScene,.hmCG259)');
  if(stage){
   stage.classList.add('successStage788');
   const fx=document.createElement('img');fx.src='assets/fx788-success.webp';fx.alt='';fx.className='success788';fx.setAttribute('aria-hidden','true');stage.append(fx);
  }
  return r;
 };
})();
