(()=>{
 function back1099(cls){const b=app.querySelector(cls+" .top1047 button");if(b){b.textContent="‹ おもいでへ";b.onclick=()=>album242()}}
 const gift=gift246;
 gift246=function(i){
  const fromMemory=[...app.querySelectorAll('.bouquet246 .top1047 button')].some(b=>b.textContent.includes('おもいでへ'));
  const result=gift(i);
  if(fromMemory&&app.querySelector('.bouquet246')){back1099(".bouquet246");focus1099(i)}
  return result;
 };
 function focus1099(i){const a=app.querySelectorAll(".bouquet246 article.memory242")[i];if(a){a.tabIndex=-1;a.focus();a.scrollIntoView({block:"nearest"})}}
 album242=function(){finishPartial();const p=document.createElement('section');p.className='hmPanel activity242';const h=document.createElement('h2');h.textContent='ミティとの おもいで';p.append(h);
 const group=(title,items)=>{const a=document.createElement('article');a.className='memory242';const h=document.createElement('h3');h.textContent=title;a.append(h);for(const [label,done,action] of items){const b=document.createElement('button');b.type='button';b.textContent=(done?'♡ ':'☆ ')+label;b.onclick=action;a.append(b)}p.append(a)};
 const d=diary242(),o=Bouquet246.read(s.bouquet246),c=Companion247.read(s.companion247);
 group('いっしょに あそんだ おもいで '+new Set(d).size+' / 3',events242.map((e,i)=>[e[0],d.includes(i),()=>{event242(i);back1099(".activity242")}]));
 group('はなたば '+o.filter(Boolean).length+' / 3',Bouquet246.recipes.map((e,i)=>[e.name,o[i],()=>{bouquet246();focus1099(i);back1099(".bouquet246")}]));
 group('おはなし '+c.filter(x=>x!==null).length+' / 3',Companion247.scenes.map((e,i)=>[e.title,c[i]!==null,()=>{companion247(i);back1099(".companion247")}]));
 const b=document.createElement('button');b.textContent='アルバムぜんぶを みる';b.onclick=()=>hmDiary();p.append(b);app.replaceChildren(p);HMShell1047('ミティとの おもいで','royal-garden.webp',()=>garden242(),'‹ あそびへ');
 };
})();
