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
  if(preview&&commit){const owner=s,old=commit.onclick;commit.onclick=e=>{if(owner!==s||!scene.isConnected||!preview.complete||!preview.naturalWidth||preview.getAttribute('src')!==HMCoord704.art(roomDraft638))return;old?.call(commit,e)}}
  return r;
 };
})();
