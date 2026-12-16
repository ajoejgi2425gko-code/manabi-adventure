// Flower print palette for the 1024 x 1536 neutral pose. Coordinates relative to (100,455).
const HMFloral1244=(()=>{
 // Object.hasOwn is unavailable in some older browsers; use the ES5 equivalent.
 const hasOwn=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
 const source='assets/ribbon818-floral.webp';
 const palette={original:['もとの色',0,0,0],sky:['空色',76,23,0],lilac:['すみれ',36,57,0],mint:['ミント',72,0,26]};
 // Inset patterns exclude arms, lace, both bows, buttons, ribbons and hair.
 const pieces=[
 [[286,74],[340,49],[368,89],[382,111],[358,132],[306,102],[287,101]],
 [[548,67],[592,99],[580,124],[527,149],[524,99]],
 [[368,136],[388,119],[404,124],[413,141],[412,189],[371,179]],
 [[490,139],[508,126],[521,123],[513,179],[492,189]],
 [[345,242],[348,264],[372,271],[333,316],[304,368],[354,356],[395,399],[429,273],[455,263],[464,267],[511,397],[547,349],[593,357],[571,316],[531,270],[550,266],[555,262],[606,293],[658,337],[717,393],[741,444],[721,466],[708,462],[693,445],[672,473],[648,480],[606,469],[580,458],[558,481],[528,497],[499,501],[455,480],[427,486],[400,500],[369,497],[343,485],[318,463],[301,484],[267,479],[230,483],[207,472],[186,449],[164,464],[145,474],[120,465],[111,433],[135,399],[172,364],[236,311],[293,273]]
 ];
 const ornaments=[[111,425,36],[270,456,33],[448,462,35],[610,460,32],[733,427,33]];
 function inside(points,x,y){
  let hit=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
   const [a,b]=points[i],[c,d]=points[j];
   if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
  }
  return hit
 }
 function coverage(x,y){
  if(!pieces.some(p=>inside(p,x,y)))return false;
  if(y>230&&ornaments.some(([a,b,r])=>(x-a)**2+(y-b)**2<=r*r))return false;
  return true
 }
 // Coordinates in 300x450 centred previews. Protect cuffs, hands, waist bows and hem flowers.
 const poses={
  'assets/ribbon984-d1-think.webp':[589,1200,[
   [[153,165],[171,165],[175,188],[153,190]],
   [[181,154],[197,161],[202,173],[185,168]],
   [[130,204],[130,217],[119,239],[133,238],[143,248],[155,213],[164,212],[176,247],[185,234],[200,238],[186,212],[206,230],[218,248],[232,255],[220,270],[210,263],[201,264],[191,275],[171,274],[165,262],[154,262],[150,273],[121,274],[115,262],[103,262],[97,273],[83,270],[70,257],[67,250],[97,222]]
  ]],
  'assets/ribbon984-d1-worried.webp':[587,1200,[
   [[152,165],[170,165],[174,190],[152,190]],
   [[183,154],[197,162],[200,172],[184,168]],
   [[130,205],[130,216],[118,240],[132,237],[142,248],[154,214],[165,214],[176,246],[185,235],[199,238],[186,214],[201,224],[232,253],[216,268],[207,261],[199,264],[193,275],[171,273],[164,261],[154,261],[147,274],[120,274],[114,262],[103,262],[96,272],[81,270],[68,255],[70,245],[103,218]]
  ]],
  'assets/ribbon987-d1-joy.webp':[1086,1448,[
   [[148,177],[174,177],[170,201],[150,201]],
   [[132,214],[132,223],[119,244],[134,241],[142,252],[155,221],[164,221],[176,252],[182,241],[195,244],[182,218],[202,231],[221,251],[210,262],[201,258],[190,271],[168,271],[161,260],[151,260],[146,271],[120,270],[114,260],[104,259],[95,267],[80,262],[78,250],[98,231]]
  ]]
 };
 function paint(rgba,key,src=source){
  if(src!==source&&!hasOwn(poses,src))return 0;
  const [w,h,regions]=poses[src]||[1024,1536];
  if(rgba.length!==w*h*4||!hasOwn(palette,key)||key==='original')return 0;
  const [,dr,dg,db]=palette[key];let n=0;
  const scale=Math.min(300/w,450/h),left=(300-w*scale)/2,top=(450-h*scale)/2;
  const [x0,y0,x1,y1]=regions?[0,Math.floor(h*.33),w,Math.ceil(h*.64)]:[208,504,843,958];
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   const i=(y*w+x)*4,r=rgba[i],g=rgba[i+1],b=rgba[i+2];
   const shade=Math.max(r,g,b)-Math.min(r,g,b);
   if(rgba[i+3]<245||g<175||shade>=42)continue;
   if(regions?!regions.some(p=>inside(p,left+x*scale,top+y*scale)):!coverage(x-100,y-455))continue;
   const a=Math.min(1,(42-shade)/20,(g-175)/36);
   if(a<=0)continue;
   rgba[i]=Math.round(r-dr*a);rgba[i+1]=Math.round(g-dg*a);rgba[i+2]=Math.round(b-db*a);n++;
  }
  return n
 }
 const owned=()=>HMDress644.read(s.hmDressOwned644).includes(1);
 const selection=()=>owned()&&hasOwn(palette,s.floral1244)?s.floral1244:'original';
 function commit(owner,key){
  if(owner!==s||!owned()||!hasOwn(palette,key))return false;
  if(selection()===key)return true;
  return wardrobeCommit815(['floral1244'],()=>{if(key==='original')delete s.floral1244;else s.floral1244=key});
 }
 return {source,poses,palette,paint,selection,commit,owned};
})();
if(typeof module!=='undefined')module.exports=HMFloral1244;
if(typeof document!=='undefined')(()=>{
 const {source,poses,palette,paint,selection,commit,owned}=HMFloral1244;
 const cache=new Map();
 function texture(key,src=source){
  const slot=key+'|'+src,[w,h]=poses[src]||[1024,1536];
  if(key==='original')return Promise.resolve('');
  if(cache.has(slot))return cache.get(slot);
  const result=new Promise((resolve,reject)=>{
   const image=new Image();image.onerror=()=>reject(Error('image'));
   image.onload=()=>{try{
    if(image.naturalWidth!==w||image.naturalHeight!==h)throw Error('dimensions');
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const ctx=c.getContext('2d');ctx.drawImage(image,0,0);
    const frame=ctx.getImageData(0,0,w,h);if(!paint(frame.data,key,src))throw Error('mask');
    ctx.putImageData(frame,0,0);
    c.toBlob(blob=>blob?resolve(URL.createObjectURL(blob)):reject(Error('encode')),'image/png');
   }catch(e){reject(e)}};image.src=src;
  });
  cache.set(slot,result);result.catch(()=>cache.delete(slot));return result
 }
 const css=document.createElement('style');document.head.append(css);
 let lastOwner,lastKey,lastSet,token=0;
 const sources=[source,...Object.keys(poses)];
 const selector=src=>'img[src="'+src+'"]';
 function refresh(){
  const owner=s,key=selection();
  const visible=key==='original'?[]:sources.filter(src=>app.querySelector(selector(src))?.getAttribute?.('src')===src);
  const set=visible.join('|');
  if(owner===lastOwner&&lastKey===key&&lastSet===set)return;
  if(owner!==lastOwner||lastKey!==key)css.textContent='';
  lastOwner=owner;lastKey=key;lastSet=set;const id=++token;
  const rules=new Map();
  for(const src of visible)texture(key,src).then(url=>{
   if(id!==token||owner!==s||selection()!==key)return;
   rules.set(src,'#app '+selector(src)+'{content:url("'+url+'")!important}');
   css.textContent=[...rules.values()].join('\n');
  }).catch(()=>{if(id===token)lastSet=null})
 }
 const original=dressRoom644;
 dressRoom644=function(...args){
  const result=original.apply(this,args),panel=app.querySelector('.shopDress716 .dress644');
  const view=panel?.querySelector('.sceneView715 img'),host=panel?.querySelector('.shopScroll716')||panel?.querySelector('.sceneControls715');
  if(!host||view?.getAttribute('src')!==source||!owned())return result;
  const owner=s,group=document.createElement('div');group.className='palette1244';group.setAttribute('role','group');group.setAttribute('aria-label','花柄ワンピースの 色');
  const status=document.createElement('small');status.setAttribute('role','status');let request=0;
  const sync=()=>{for(const b of group.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.tone===selection()))};
  for(const [key,[label]] of Object.entries(palette)){
   const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.tone=key;
   button.onclick=async()=>{
    const seq=++request,live=()=>seq===request&&owner===s&&group.isConnected&&owned();
    if(!live())return;
    status.textContent='色を あわせているよ…';
    try{await texture(key)}catch{if(live())status.textContent='色を よみこめなかったよ。';return}
    if(!live())return;
    if(!commit(owner,key)){status.textContent='ほぞん できなかったよ。';return}
    sync();refresh();status.textContent=label+'に したよ。';
   };
   group.append(button);
  }
  group.append(status);sync();host.prepend(group);refresh();return result;
 };
 new MutationObserver(refresh).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 refresh();
})();
