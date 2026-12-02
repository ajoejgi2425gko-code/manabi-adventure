/* dev715: continuous scene + local control scrolling. Keep existing nodes, actions and saves. */
(()=>{
 function box(cls){const e=document.createElement('div');e.className=cls;return e}
 function shell(p,stage,scope,kind,back){
  if(!p||!stage||p.classList.contains('scene715'))return;
  p.classList.add('scene715',kind+'715');
  const top=box('sceneTop715'),body=box('sceneBody715'),view=box('sceneView715'),controls=box('sceneControls715');
  const title=p.querySelector(':scope > h2'),status=p.querySelector(':scope > .status299');
  const b=document.createElement('button');b.type='button';b.textContent='‹ もどる';b.onclick=()=>{if(b.isConnected)back()};top.append(b);if(title)top.append(title);if(status)top.append(status);
  // Keep original parent for stage-bound logic; inner scope becomes the layout body.
  if(scope===p){for(const child of [...p.children])if(child!==stage)controls.append(child);view.append(stage);body.append(view,controls);p.append(top,body)}
  else {for(const child of [...scope.children])if(child!==stage)controls.append(child);view.append(stage);scope.classList.add('sceneBody715');scope.append(view,controls);for(const child of [...p.children])if(child!==scope)controls.append(child);p.prepend(top)}
  window.scrollTo(0,0);
 }
 const mity=hmMityLife;hmMityLife=function(...a){mity(...a);const p=app.querySelector('.care690'),scope=p?.querySelector('.care512');if(!scope)return;const old=p.querySelector('.careBack690');old?.remove();shell(p,scope.querySelector('.mity287Stage'),scope,'mityScene',()=>hmRoomMenu301());};
 const room=hmPersonalRoom;hmPersonalRoom=function(...a){room(...a);const p=app.querySelector('.room426');shell(p,p?.querySelector(':scope > .roomFree499'),p,'roomScene',()=>hmRoomMenu301())};
 const wardrobe=playRoom;playRoom=function(...a){wardrobe(...a);const p=app.querySelector('.wardrobe284');shell(p,p?.querySelector(':scope > .dressStage284'),p,'closetScene',()=>hmPersonalRoom())};
 const coord=roomCoordRender638;roomCoordRender638=function(...a){coord(...a);const p=app.querySelector('.hmPanel'),scope=p?.querySelector('.coord704');if(!scope)return;shell(p,scope.querySelector('.coordStage704'),scope,'coordScene',()=>roomWardrobe682());const c=scope.querySelector('.sceneControls715'),save=c?.querySelector('button[onclick="roomCoordSave638()"]');if(save){const scroll=box('coordScroll715');for(const el of [...c.children])scroll.append(el);c.append(scroll,save);save.classList.add('coordCommit715')}};
 const decor=window.roomDecor690;window.roomDecor690=function(...a){decor(...a);const p=app.querySelector('.hmPanel'),scope=p?.querySelector('.roomDecor690');if(scope)shell(p,scope.querySelector('.roomFree499'),scope,'roomScene',()=>hmPersonalRoom())};
 const finish=window.ownedFinish690;window.ownedFinish690=function(...a){finish(...a);const p=app.querySelector('.hmPanel'),scope=p?.querySelector('.ownedFinish690');if(scope)shell(p,scope.querySelector('.roomFree499'),scope,'roomScene',()=>roomDecor690())};
 const equip=window.equipFinish690;window.equipFinish690=function(...a){equip(...a);const p=app.querySelector('.hmPanel'),scope=p?.querySelector('.ownedFinish690');if(scope)shell(p,scope.querySelector('.roomFree499'),scope,'roomScene',()=>roomDecor690())};
 const edit=roomOpen61;roomOpen61=function(...a){edit(...a);const p=app.querySelector('.room499');shell(p,p?.querySelector(':scope > .roomFree499'),p,'roomEditScene',()=>roomExit348())};
})();
