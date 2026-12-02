(function(){
 const names=['うさぎ','くま','ねこ','いぬ','パンダ','きつね','コアラ'], ids=['rabbit','bear','cat','dog','panda','fox','koala'];
 function art(el,path,alt){if(!el)return;const old=el.textContent;const im=document.createElement('img');im.src=path;im.alt=alt;im.style.cssText='width:100%;max-width:48px;height:auto;aspect-ratio:1;object-fit:contain;vertical-align:middle';im.onerror=()=>im.replaceWith(document.createTextNode(old));el.replaceChildren(im)}
 const parade=paradeRender156;paradeRender156=function(){parade();for(const b of app.querySelectorAll('button[onclick^="paradePick156"]')){const i=names.indexOf(b.getAttribute('aria-label'));if(i>=0)art(b,'assets/study694-'+ids[i]+'.webp',names[i])}};
 const bus=busRender157;busRender157=function(){bus();for(const el of app.querySelectorAll('span'))if(el.textContent==='🐰'&&el.children.length===0)art(el,'assets/study694-rabbit.webp','うさぎ')};
 const bake=bakeRender359;bakeRender359=function(){bake();for(const [k,path,label] of [['flour','assets/tea695-flour.webp','こむぎこ'],['egg','assets/tea695-egg.webp','たまご'],['berry','assets/study694-strawberry.webp','いちご']]){const b=app.querySelector(`button[onclick="bakeAdd359('${k}')"]`);if(!b)continue;const span=document.createElement('span');art(span,path,'');b.replaceChildren(span,document.createTextNode(' '+label))}};
})();
