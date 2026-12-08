/* Saved part outfit in standing everyday scenes. No persistent image URLs, no new inventory.
   Seated poses, fixed story CG and magical learning portraits are intentionally untouched. */
(()=>{
 const H=HMCloset866, selector='.sceneHome714 .stage231 .portrait230 > img:first-child, .ballStage316 > img:first-child, .friendScene716 .hmScene > img:first-child';
 const active=()=>s.hmCloset866?.active===true;
 const jobs=new WeakMap(); let memo=null;
 function render(parts){const key=H.key(parts);if(memo?.key===key)return memo.promise;
  const entry={key,promise:null};memo=entry;
  entry.promise=H.compose(document.createElement('canvas'),parts).then(c=>{const url=c.toDataURL('image/png');if(!url.startsWith('data:image/png;base64,'))throw Error('image export');return url}).catch(e=>{if(memo===entry)memo=null;throw e});return entry.promise;
 }
 function restore(im,job){if(im.getAttribute('src')===job.url)im.src=job.original;delete im.dataset.parts868;jobs.delete(im)}
 function scan(){const owner=s,key=active()?H.key(s.hmCloset866.parts):null;
  const candidates=[...app.querySelectorAll(selector)];
  if(app.querySelector('.teaPick622')){const im=app.querySelector('.hmPanel > .hmScene > img:first-child');if(im)candidates.push(im)}
  const selected=new Set(candidates);
  for(const im of app.querySelectorAll('img[data-parts868]')){const job=jobs.get(im);if(job&&(!key||job.owner!==owner||job.key!==key||!selected.has(im)))restore(im,job)}
  if(!key){memo=null;return}
  for(const im of selected){const original=im.getAttribute('src'),old=jobs.get(im);
   if(old?.owner===owner&&old.key===key&&(original===old.original||original===old.url))continue;
   // Explicit standing hosts only; no CG, seated illustration, or other character.
   if(!original?.startsWith('assets/')||/seat|^assets\/cg-/i.test(original))continue;
   const job={owner,key,original,url:null};jobs.set(im,job);
   render(H.read(s.hmCloset866.parts)).then(url=>{
    if(!im.isConnected||s!==owner||!active()||H.key(s.hmCloset866.parts)!==key||jobs.get(im)!==job||im.getAttribute('src')!==original)return;
    job.url=url;im.dataset.parts868=key;im.addEventListener('error',()=>{if(jobs.get(im)===job&&im.getAttribute('src')===url){im.src=original;delete im.dataset.parts868;job.url=null}},{once:true});im.src=url;
   }).catch(()=>{/* original portrait is the safe fallback; next screen may retry */});
  }
 }
 new MutationObserver(scan).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});scan();
})();
