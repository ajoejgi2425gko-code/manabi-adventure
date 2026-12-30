/* Tea preparation and baking: retain original controls and activity guards. */
(()=>{
 const dress=teaDress377;teaDress377=function(...a){const r=dress.apply(this,a);if(app.querySelector('.preview346 button[onclick^="teaStart357"]'))HMShell1047('おちゃかいの したく','bg-tea-623.webp',()=>teaMenu357(),'‹ おともだちへ');return r};
 const bake=bakeRender359;bakeRender359=function(...a){const r=bake.apply(this,a);if(bakeValid359()&&app.querySelector('.journey330'))HMShell1047('ケーキを つくろう','bg-tea-623.webp',()=>{bake359=null;teaRender357()},'‹ おちゃかいへ');return r};
 const menu=teaMenu357;teaMenu357=function(...a){const r=menu.apply(this,a);const top=app.querySelector('.screen734 .top734');if(top&&app.querySelector('.teaPick1019'))addTop(top);return r};
 const tea=teaRender357;teaRender357=function(...a){const r=tea.apply(this,a);const panel=app.querySelector('.sceneTea714');if(panel){addTop(panel,'teaTop1049');HMTea1421.mount(panel,teaRun357,teaMemory361)}return r};
 function addTop(parent,cls=''){if(parent.querySelector('.home1049'))return;const b=document.createElement('button');b.type='button';b.className='home1049 '+cls;b.textContent='⌂ トップへ';b.onclick=()=>home();parent.prepend(b)}
})();
