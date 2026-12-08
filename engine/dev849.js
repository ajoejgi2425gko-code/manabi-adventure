/* Independent colour layers, derived from the existing approved 27 combinations.
 * No new shapes or hair are enabled. Old full artwork remains the persistent source/fallback.
 * The compositor is shared with a development-only incoming-art checker. */
const HMParts849=(()=>{
 const slots=['top','skirt','shoes'];
 const width=1024,height=1536;
 function colourPaths(key){if(typeof key!=='string'||! /^[pbl]{3}$/.test(key))throw Error('invalid colour choice');return ['assets/coord849-core.png',...slots.map((s,i)=>`assets/coord849-${s}-${key[i]}.png`)];}
 const pending=new Map();
 function load(path){if(pending.has(path))return pending.get(path);const promise=new Promise((resolve,reject)=>{const img=new Image();const timer=setTimeout(()=>reject(Error('layer timeout')),8000);img.onload=()=>{clearTimeout(timer);resolve(img)};img.onerror=()=>{clearTimeout(timer);reject(Error('layer missing'))};img.src=path;});pending.set(path,promise);promise.catch(()=>{if(pending.get(path)===promise)pending.delete(path)});return promise;}
 async function compose(canvas,paths,loader=load){
  if(!Array.isArray(paths)||!paths.length||paths.length>10)throw Error('invalid layers');
  const images=await Promise.all(paths.map(loader));
  if(images.some(i=>(i.naturalWidth||i.width)!==width||(i.naturalHeight||i.height)!==height))throw Error('layer dimensions must be 1024 x 1536');
  canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');if(!ctx)throw Error('canvas unavailable');ctx.clearRect(0,0,width,height);for(const image of images)ctx.drawImage(image,0,0);return canvas;
 }
 return Object.freeze({slots,width,height,colourPaths,compose});
})();
if(typeof module!=='undefined')module.exports=HMParts849;
if(typeof roomCoordRender638==='function')(()=>{
 const render=roomCoordRender638;
 roomCoordRender638=function(...args){
  const result=render.apply(this,args),scene=app.querySelector('.coord806'),img=scene?.querySelector('.coordPreview638');
  if(!scene||!img)return result;
  const owner=s;let canvas=document.createElement('canvas');canvas.className='coordCanvas849';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;img.after(canvas);
  let request=0;
  const refresh=async()=>{
   const serial=++request,key=HMCoord704.decode(roomDraft638);canvas.hidden=true;img.classList.remove('coordSource849');scene.dataset.layers849='fallback';
   if(!key||!scene.isConnected||owner!==s)return;
   try{
    const next=document.createElement('canvas');await HMParts849.compose(next,HMParts849.colourPaths(key));
    if(serial!==request||!scene.isConnected||owner!==s||HMCoord704.decode(roomDraft638)!==key)return;
    next.className='coordCanvas849';next.setAttribute('aria-hidden','true');canvas.replaceWith(next);canvas=next;canvas.hidden=false;img.classList.add('coordSource849');scene.dataset.layers849=key;
   }catch(_){/* Full, previously approved artwork stays visible and existing save guard stays intact. */}
  };
  const watcher=new MutationObserver(refresh);watcher.observe(img,{attributes:true,attributeFilter:['src']});
  // Refresh synchronously after UI clicks, including rapid changes and undo. The observer handles other src changes.
  scene.addEventListener('click',e=>{if(e.target.closest('[data-part704],[data-random704],.coordTools795 button'))refresh()});
  refresh();return result;
 };
})();
