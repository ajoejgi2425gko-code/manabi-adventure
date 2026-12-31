/* Received art: only default friend outfits, no replacement of fixed story art. */
(()=>{
 const art=k=>'assets/art729-'+k+'.webp';
 const guest=teaGuest650;
 teaGuest650=function(f,happy=false){const base=guest(f,happy),r=teaRun357;if(!happy||!r||r.friend!==f||!['aqua','flora','flare'].includes(f)||friendLookIndex681(f)!==0)return base;
  if(r.finished)return art(({aqua:'aqua-cheer',flora:'flora-cheer',flare:'flare-joy'})[f]);
  if(r.served.length&&f==='aqua')return art('aqua-shy');
  if(r.served.length&&f==='flora')return art('flora-wave');return base;
 };
 const friend=friendshipRender510;friendshipRender510=function(){friend();const r=friendshipRun510;if(!r||r.owner!==s||r.choice===null||!['aqua','flora','flare'].includes(r.f)||friendLookIndex681(r.f)!==0)return;const img=app.querySelector('.friendScene716 .hmScene img:nth-of-type(2)');if(img)img.src=art(({aqua:'aqua-shy',flora:'flora-wave',flare:'flare-joy'})[r.f]);};
 // A whole-body hair variation, not an interchangeable hair layer. Existing dress ownership rules.
 if(!HMDress644.items.some(p=>p.id===7))HMDress644.items.push({id:7,name:'みつあみの ふだんぎ',price:0,art:art('ribbon-braid')});
 const catalog1425=HMDress644.items,uniform1425={id:8,name:'まほうがっこうの せいふく',art:'assets/school1425-dress.png',price:0};
 Object.defineProperty(HMDress644,'items',{get(){const ids=HMDress644.read(s.hmDressOwned644);return [...catalog1425,...(ids.includes(8)?[uniform1425]:[]),...(ids.includes(10)?[{id:10,name:'ふたつぼしの ドレス',art:'assets/exp1178/ribbon-star-smile.webp',price:0}]:[]),...(ids.includes(9)?[{id:9,name:'はなあかりの ドレス',art:'assets/dress644-1.webp',price:0}]:[])]}});
 const dress=dressRoom644;dressRoom644=function(...a){dress(...a);const b=app.querySelector('button[onclick="dressBuy644(7)"]');if(b)b.textContent='プレゼントを うけとる';for(const c of app.querySelectorAll('button[onclick="dressRoom644(7)"] small'))if(c.textContent==='0 ジュエル')c.textContent='プレゼント';};
})();
