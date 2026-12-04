/* Preserve the tea recipe and rewards. Only rearrange the existing live controls. */
(()=>{
 const original=bakeRender359;
 bakeRender359=function(...args){const result=original.apply(this,args);if(!bakeValid359())return result;
  const panel=app.querySelector('.hmPanel'),controls=panel?.querySelector('.journey330'),scene=panel?.querySelector('.hmScene');if(!panel||!controls||!scene)return result;
  panel.classList.add('bakery779');scene.style.backgroundImage='none';const h=panel.querySelector(':scope > h2');if(h)h.classList.add('bakeryTitle779');
  controls.classList.add('bakeryActions779');
  const status=controls.querySelector('[role=status]');if(status)status.setAttribute('aria-live','polite');
  const back=controls.querySelector('button[onclick="bake359=null;teaRender357()"]');if(back){back.classList.add('bakeryBack779');}
  const nav=panel.querySelector('.hmNav');if(nav)nav.hidden=true;
  panel.querySelector(':scope > .status299')?.remove();
  return result;
 };
})();
