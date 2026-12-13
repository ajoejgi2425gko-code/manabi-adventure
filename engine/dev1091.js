(()=>{
 function shell(cls,title,back,label){const p=app.querySelector(':scope > .'+cls);if(!p)return;p.classList.add('hmPanel');HMShell1047(title,'royal-garden.webp',back,label)}
 const flower=flower245;flower245=function(...a){const r=flower.apply(this,a);const p=app.querySelector('.garden245');if(p&&!p.querySelector('[onclick="bouquet246()"]')){const b=document.createElement('button');b.textContent='はなたばを つくる';b.onclick=()=>bouquet246();p.append(b)}shell('garden245','まほうの おにわ',()=>hmMityLife(),'‹ ミティへ');return r};
 const bouquet=bouquet246;bouquet246=function(...a){const r=bouquet.apply(this,a);shell('bouquet246','まほうの お花やさん',()=>flower245(),'‹ おにわへ');return r};
})();
