/* v730: three verified private-clothes reactions. Keep fixed CGs and all owned looks. */
(()=>{
 const art=f=>'assets/art730-'+({stella:'stella-joy',luna:'luna-shy',flora:'flora-joy'})[f]+'.webp';
 const has=f=>['stella','luna','flora'].includes(f);
 const guest=teaGuest650;
 teaGuest650=function(f,happy=false){const base=guest(f,happy),r=teaRun357;
  if(!happy||!r||r.friend!==f||!has(f)||friendLookIndex681(f)!==0||r.finished)return base;
  if((f==='flora'&&r.served.length===2)||(f!=='flora'&&r.served.length>0))return art(f);
  return base;
 };
 const friend=friendshipRender510;
 friendshipRender510=function(){friend();const r=friendshipRun510;if(!r||r.owner!==s||r.choice===null||!has(r.f)||friendLookIndex681(r.f)!==0)return;
  const stage=app.querySelector('.friendScene716 .hmScene'),imgs=stage?.querySelectorAll(':scope > img');if(imgs?.length===2)imgs[1].src=art(r.f);
 };
})();
