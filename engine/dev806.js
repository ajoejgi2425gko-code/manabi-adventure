/* Colour wardrobe: illustrated category rail; retain existing selection, undo and save handlers. */
(()=>{
 const render=roomCoordRender638;
 roomCoordRender638=function(...args){
  const r=render.apply(this,args),scene=app.querySelector('.coordScene715.coord795'),tabs=scene?.querySelector('.partTabs719'),controls=scene?.querySelector('.coordControls704'),tools=scene?.querySelector('.coordTools795'),rows=[...(scene?.querySelectorAll('.coordRow704')||[])];
  if(!scene||!tabs||!controls||!tools||rows.length!==3)return r;
  scene.classList.add('coord806');
  const title=scene.querySelector('.sceneTop715 h2');if(title)title.textContent='ふくの いろを えらぶ';
  const shelf=document.createElement('div');shelf.className='coordShelf806';
  rows.forEach(row=>shelf.append(row));shelf.append(tools);controls.append(shelf);
  [...tabs.children].forEach((b,i)=>{const im=document.createElement('img');im.src=`assets/coord719-${i}-p.webp`;im.alt='';b.prepend(im)});
  const note=document.createElement('p');note.className='coordNote806';note.textContent='3つの いろを くみあわせよう';shelf.prepend(note);
  const preview=scene.querySelector('.coordPreview638'),commit=scene.querySelector('.coordCommit715');
  // Existing click guard requires an image that has completed loading. Additionally verify the
  // exact current choice, including after very rapid changes or a failed request.
  if(preview&&commit){
   const owner=s,old=commit.onclick;
   const retry=document.createElement('button');retry.type='button';retry.className='secondary';retry.dataset.coordRetry1228='';retry.textContent='もういちど よみこむ';retry.hidden=true;
   const status=document.createElement('p');status.className='coordLoad1228';status.setAttribute('role','status');status.hidden=true;
   shelf.append(status,retry);
   const live=()=>owner===s&&scene.isConnected;
   const matching=()=>preview.getAttribute('src')===HMCoord704.art(roomDraft638);
   const ready=()=>matching()&&preview.complete&&preview.naturalWidth>0&&
    (!preview.currentSrc||preview.currentSrc===preview.src);
   const originalLabel=commit.textContent;
   let failedDraft=null;
   function clearSaveError(){
    if(failedDraft===null)return;
    failedDraft=null;
    commit.textContent=originalLabel;
    scene.closest('.hmPanel')?.querySelector('.wardrobeFailure815')?.remove();
   }
   let timer=0;
   function clear(){clearTimeout(timer);timer=0}
   function failed(){if(!live())return;if(ready()){refresh();return}clear();commit.disabled=true;status.textContent='よみこめなかったよ。もういちど ためしてね。';status.hidden=false;retry.hidden=false}
   function refresh(){clear();if(!live())return;if(failedDraft!==roomDraft638)clearSaveError();retry.hidden=true;if(ready()){status.hidden=true;commit.disabled=false;return}commit.disabled=true;status.textContent='ふくを よみこんでいるよ…';status.hidden=false;if(!matching()||preview.complete){failed();return}timer=setTimeout(failed,8000)}
   const observer=new MutationObserver(refresh);observer.observe(preview,{attributes:true,attributeFilter:['src']});
   preview.addEventListener('load',refresh);preview.addEventListener('error',failed);
   retry.onclick=()=>{if(!live()||retry.hidden)return;const path=HMCoord704.art(roomDraft638);if(!path)return;preview.removeAttribute('src');preview.setAttribute('src',path);refresh()};
   commit.onclick=e=>{
    if(!live()||commit.disabled)return;
    if(!ready()){refresh();return}
    clearSaveError();
    old?.call(commit,e);
    if(live()&&scene.closest('.hmPanel')?.querySelector('.wardrobeFailure815')){
     failedDraft=roomDraft638;
     commit.textContent='もういちど ほぞん';
    }
   };
   refresh();
  }
  return r;
 };
})();
