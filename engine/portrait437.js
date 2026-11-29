// Offline prototype only: no production rendering or save mutations.
const HMPortrait437=(()=>{
 const groups=Object.freeze({casual:'ribbon-casual-front',magic:'ribbon-magic-front'});
 function resolve({character='ribbon',outfit,mood='normal',pose='normal',important=false},legacy,faces=[]){
  const base=legacy(outfit,mood,pose); const fallback={mode:'full',base};
  if(important||character!=='ribbon'||pose!=='normal'||!Object.hasOwn(groups,outfit))return fallback;
  const f=faces.find(x=>x.approved===true&&x.character===character&&x.outfit===outfit&&x.group===groups[outfit]&&x.mood===mood&&x.pose===pose&&x.base===base&&typeof x.path==='string'&&/^assets\/[a-z0-9-]+\.webp$/.test(x.path));
  if(!f)return fallback;
  const a=f.anchor;if(!a||![a.x,a.y,a.width,a.height,a.angle].every(Number.isFinite)||a.x<0||a.y<0||a.width<=0||a.height<=0||a.x+a.width>1||a.y+a.height>1||Math.abs(a.angle)>15)return fallback;
  return {mode:'layers',base,face:f.path,anchor:{...a}};
 }
 function geometry(a,w,h){return {left:a.x*w,top:a.y*h,width:a.width*w,height:a.height*h,angle:a.angle};}
 return Object.freeze({groups,resolve,geometry});
})();
if(typeof module!=='undefined')module.exports=HMPortrait437;
