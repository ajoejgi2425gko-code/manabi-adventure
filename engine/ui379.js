let chat379=null;
const start379=teaStart357;teaStart357=function(f){chat379=null;start379(f)};
const render379=teaRender357;teaRender357=function(){render379();const r=teaRun357;if(!r)return;const t=app.querySelector('.teaTable357');if(!t)return;const a=HMTea379.get(r.friend),panel=document.createElement('section');panel.className='journey330';panel.innerHTML=`<h3>💬 ${teaName357(r.friend)}と おはなし</h3><p role="status">${chat379===null?'なにを おはなし しようかな？':a[chat379*2+1]}</p><div class="teaGuests357">${[0,1].map(i=>`<button aria-pressed="${chat379===i}" onclick="teaChat379(${i})">${a[i*2]}</button>`).join('')}</div>`;t.after(panel)};
function teaChat379(i){if(!teaRun357||![0,1].includes(i))return;chat379=i;teaRender357()}
