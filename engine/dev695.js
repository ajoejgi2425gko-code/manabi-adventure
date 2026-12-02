/* dev695: restore existing tea activities, clarify care and battle interactions. */
(function(){
 const teaBase=teaRender357,menuBase=teaMenu357,startBase=teaStart357;
 let topic=null,owner=null,friend=null;
 teaStart357=function(f){topic=null;owner=s;friend=f;startBase(f)};
 teaMenu357=function(){topic=null;owner=null;friend=null;menuBase();const p=app.querySelector('.teaPick622');if(!p)return;const b=document.createElement('button');b.className='secondary teaAlbum695';b.textContent='おちゃかいの おもいで';b.onclick=()=>teaAlbum361();p.after(b)};
 teaRender357=function(){teaBase();const r=teaRun357,p=app.querySelector('.tea622');if(!r||!p)return;
  if(owner!==s||friend!==r.friend){topic=null;owner=s;friend=r.friend}
  const a=HMTea379.get(r.friend),speech=p.querySelector('.teaSpeech622');if(!speech)return;
  const chat=document.createElement('section');chat.className='teaChat695';const h=document.createElement('h3');h.textContent='おはなし しよう';chat.append(h);
  const buttons=document.createElement('div');buttons.className='teaTopics695';for(const i of [0,1]){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=a[2*i];b.setAttribute('aria-pressed',String(topic===i));b.onclick=()=>{if(owner!==s||teaRun357!==r||!chat.isConnected)return;topic=i;buttons.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));line.textContent=a[2*i+1];if(s.storyAutoVoice611!==false)speak(line.textContent)};buttons.append(b)}
  const line=document.createElement('p');line.setAttribute('role','status');line.textContent=topic===null?'すきな おはなしを えらんでね。':a[topic*2+1];chat.append(buttons,line);speech.after(chat);
  const food=p.querySelector('div.teaFood622');if(food&&!r.finished&&!r.served.includes('cake')){const b=document.createElement('button');b.className='secondary teaBake695';b.textContent='ケーキを つくって あげる';b.onclick=()=>{if(teaRun357===r&&owner===s)bakeStart359()};food.after(b)}
  if(r.finished){const b=document.createElement('button');b.className='secondary teaAlbum695';b.textContent='おもいでを みる';b.onclick=()=>teaAlbum361();p.querySelector('.teaProgress669')?.after(b)}
 };
 // The old serve guard only allows the tea screen, so return to it before serving.
 bakeServe359=function(){if(!bakeValid359()||!bake359.recipe.done||!app.querySelector('button[onclick="bakeServe359()"]')||teaMemory361?.owner!==s)return;teaMemory361.baked=true;bake359=null;teaRender357();teaServe357('cake')};
 const bakeBase=bakeRender359;bakeRender359=function(){bakeBase();if(!bakeValid359())return;for(const b of app.querySelectorAll('button[onclick="bakeAdd359(\'berry\')"]')){b.textContent='いちご';const im=document.createElement('img');im.className='bakeArt695';im.src='assets/study694-strawberry.webp';im.alt='';b.prepend(im)}};
 // Reuse existing furniture illustrations. They are cues, not newly granted items.
 const careBase=hmMityLife;hmMityLife=function(...a){careBase(...a);const panel=app.querySelector('.care512');if(!panel)return;const counts=careRead512(s.care512).counts,lv=careLevel518(),need=careState513(s.careNeed513),threshold=Math.ceil(lv*lv/4);const cards=panel.querySelector('.mity287Cards');if(!cards)return;
  for(const [k,img] of Object.entries({play:'furniture-pettoy.webp',sleep:'furniture-petbed.webp'})){const el=cards.querySelector(`button[onclick="careAct512('${k}')"] img`);if(el)el.src='assets/'+img}
  for(const [k,v] of Object.entries(need)){const b=cards.querySelector(`button[onclick="careAct512('${k}')"]`);if(!b)continue;const meter=document.createElement('progress');meter.max=100;meter.value=v;meter.className='careMini695';meter.setAttribute('aria-label',careNeed513[k]+' '+v+'%');b.append(meter)}
  const oldMeters=panel.querySelector('.careNeeds513');if(oldMeters)oldMeters.hidden=true;
  const note=panel.querySelector('.careGrowth688');if(note&&lv<200){const remaining=Object.keys(counts).filter(k=>counts[k]<threshold);if(remaining.length&&lv<3)note.textContent='つぎの レベルまで：'+remaining.map(k=>({feed:'ごはん',wash:'おふろ',play:'あそぶ',sleep:'ねんね'})[k]).join('・')+'。レベル3で ぼうけんを おてつだい！'}
 };
 // Preserve the battle math, damage and wallet; explain number of successful answers still needed.
 const battleBase=hmAdventureRender;hmAdventureRender=function(...a){battleBase(...a);const p=app.querySelector('.battle338'),z=hmAdventureRun?.simple338;if(!p||!z||hmAdventureRun.owner!==s)return;
  const guide=p.querySelector('.battleGuide568');if(guide){const bonus=!z.used&&careLevel518()>=3?1:0;const n=Math.max(1,Math.ceil((z.hp-bonus)/(z.hard?3:1)));guide.textContent=`あと ${n} もん せいかいすると 光が ぜんぶ とどくよ！${bonus?' ミティも おてつだい！':''} せいかいで ジュエル10こ。`;}
  const inp=p.querySelector('#answer338');if(inp){inp.addEventListener('input',()=>{const v=inp.value.normalize('NFKC').replace(/[^0-9]/g,'').slice(0,3);if(v!==inp.value)inp.value=v});}
  const keys=p.querySelector('.keys296');if(keys){const b=document.createElement('button');b.type='button';b.className='secondary battleErase695';b.textContent='1つ けす';b.onclick=()=>{if(inp?.isConnected&&!p.hidden)inp.value=inp.value.slice(0,-1)};keys.append(b);const clear=keys.querySelector('button[onclick="key338(\'clear\')"]');if(clear)clear.textContent='ぜんぶ けす'}
 };
})();
