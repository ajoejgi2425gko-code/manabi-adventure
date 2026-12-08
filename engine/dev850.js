/* Use the approved colour compositor in saved-outfit scenes without persisting temporary URLs.
   Original images remain the immediate fallback. Never change story/learning expressions or album records. */
(()=>{
 const selector='[data-room-resident755="ribbon"] .roomFigureArt755 > img, .wardrobe774[data-wardrobe774="ribbon"] .dressStage284 img, .teaStage622 > img:first-child, .teaPick622 ~ .hmScene img:first-child, .teaScene716 .hmScene img:first-child, .ballStage316 > img:first-child, .friendScene716 .hmScene img:first-child, img.roomRibbon720';
 const jobs=new WeakMap(); let cached=null;
 const sourceKey=()=>{
  if(s.hmCloset866?.active===true)return null;
  if(HMDress644.items.some(d=>d.id===s.hmDressActive644&&HMDress644.read(s.hmDressOwned644).includes(d.id)))return null;
  return HMCoord706.decode(s.hmRoomCoord638);
 };
 const same=(img,path)=>img.getAttribute('src')===path;
 function release(entry){if(entry){entry.retired=true;entry.url=null}}
 function composite(key){
  if(cached?.key===key)return cached.promise;
  release(cached);const entry={key,retired:false,url:null};cached=entry;
  entry.promise=(async()=>{
   const canvas=document.createElement('canvas');await HMParts849.compose(canvas,HMParts849.colourPaths(key));
   const url=canvas.toDataURL('image/png');
   if(entry.retired)throw Error('outdated outfit');
   if(!url.startsWith('data:image/png;base64,')||url.length<=22)throw Error('invalid composite image');
   entry.url=url;return url;
  })().catch(err=>{if(cached===entry)cached=null;release(entry);throw err});return entry.promise;
 }
 function scan(){
  const key=sourceKey();if(cached&&cached.key!==key){for(const img of app.querySelectorAll('img[data-coord850]')){if(img.getAttribute('src')===cached.url){img.src=HMCoord704.art(cached.key);img.removeAttribute('data-coord850');jobs.delete(img)}}release(cached);cached=null}
  if(!key)return;const path=HMCoord704.art(key),owner=s;
  const list=[...app.querySelectorAll(selector)];
  // Tea selection screen has no special class in some legacy routes.
  if(app.querySelector('.teaPick622')){const im=app.querySelector('.hmScene > img:first-child, .hmScene img:first-child');if(im)list.push(im)}
  for(const img of new Set(list)){
   if(!same(img,path)||img.closest('.coord806')||jobs.get(img)?.path===path)continue;
   const job={path};jobs.set(img,job);
   composite(key).then(url=>{
    if(owner!==s||sourceKey()!==key||!img.isConnected||!same(img,path)||jobs.get(img)!==job)return;
    img.addEventListener('error',()=>{if(img.getAttribute('src')===url){img.removeAttribute('data-coord850');job.applied=false;img.src=path}}, {once:true});
    job.applied=true;img.dataset.coord850=key;img.src=url;
   }).catch(e=>{/* Original full image stays available; no save or state changes. */});
  }
 }
 const observer=new MutationObserver(records=>{
  for(const r of records)if(r.type==='attributes'&&r.target instanceof HTMLImageElement){const img=r.target;if(!img.getAttribute('src')?.startsWith('data:image/png;')){img.removeAttribute('data-coord850');if(jobs.get(img)?.path!==img.getAttribute('src')||jobs.get(img)?.applied)jobs.delete(img)}}
  scan();
 });
 observer.observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});scan();
})();
