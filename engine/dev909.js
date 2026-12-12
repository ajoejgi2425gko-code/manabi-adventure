/* dev909: visible stroke direction and targeted retry guidance. */
(()=>{
 const ns='http://www.w3.org/2000/svg';
 function guide(svg){
  if(!svg)return;
  const path=svg.querySelector('path.stroke113');if(!path)return;
  const length=path.getTotalLength();if(!(length>0))return;
  svg.querySelector('.direction909')?.remove();
  const g=document.createElementNS(ns,'g');g.setAttribute('class','direction909');g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');
  const a=path.getPointAtLength(length*.55),b=path.getPointAtLength(length*.78),dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);
  if(L>1){const ux=dx/L,uy=dy/L;const arrow=document.createElementNS(ns,'path');arrow.setAttribute('d',`M${b.x-ux*6-uy*3} ${b.y-uy*6+ux*3} L${b.x} ${b.y} L${b.x-ux*6+uy*3} ${b.y-uy*6-ux*3}`);arrow.setAttribute('fill','none');arrow.setAttribute('stroke','#a72e64');arrow.setAttribute('stroke-width','2');arrow.setAttribute('stroke-linecap','round');g.append(arrow)}
  svg.append(g);
 }
 const render=strokeRender113;
 strokeRender113=function(...a){const r=render.apply(this,a);guide(app.querySelector('.writing-guide773 svg[role="img"]'));return r};
 const trace=traceOpen122;
 traceOpen122=function(ch,n=1){
  const r=trace.apply(this,arguments),c=$('trace122'),h=$('hint123');if(!c||!h)return r;
  const svg=()=>c.parentElement.querySelector('svg');guide(svg());
  let pointer=null,first=null,last=null;
  const pos=e=>tracePosition184(e,c.getBoundingClientRect());
  c.addEventListener('pointerdown',e=>{if(pointer!==null||e.button>0)return;const p=pos(e);if(!p)return;pointer=e.pointerId;first=last=p});
  c.addEventListener('pointermove',e=>{if(e.pointerId===pointer)last=pos(e)||last});
  c.addEventListener('pointerup',e=>{
   if(e.pointerId!==pointer)return;
   const end=pos(e)||last;pointer=null;
   if(c.dataset.tracePassed==='true'||!first||!end)return;
   if(!nearStart123(ch,n,first))h.textContent='ピンクの まるから はじめよう。';
   else if(direction124(ch,n,first,end)==='reverse')h.textContent='やじるしの むきに すすもう。';
   else h.textContent='おてほんの 線の おわりまで、ゆっくり なぞろう。';
  });
  const reset=()=>{pointer=null;first=last=null};
  c.addEventListener('pointercancel',reset);c.addEventListener('lostpointercapture',reset);
  $('clear122')?.addEventListener('click',reset);
  $('replay125')?.addEventListener('click',()=>guide(svg()));
  return r;
 };
})();
