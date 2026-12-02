/* dev696: improve existing care, study, battle and tea paths; no change to rewards. */
(function(){
  const care=hmMityLife;
  hmMityLife=function(...a){care(...a);const p=app.querySelector('.care512');if(!p)return;
    for(const [k,path] of Object.entries({feed:'assets/care696-feed.webp',wash:'assets/care696-wash.webp'})){
      const im=p.querySelector(`button[onclick="careAct512('${k}')"] img`);if(im){im.src=path;im.alt='';}
    }
    const note=p.querySelector('.careGrowth688'),level=careLevel518(),counts=careRead512(s.care512).counts;
    if(note&&level<200){const threshold=Math.ceil(level*level/4);const remaining=Object.entries(counts).filter(([k,n])=>n<threshold).map(([k,n])=>({feed:'ごはん',wash:'おふろ',play:'あそぶ',sleep:'ねんね'}[k]+' '+(threshold-n)+'かい'));note.textContent=remaining.length?'つぎの レベルの めやす：'+remaining.join('・')+'。'+(level<3?'レベル3で ぼうけんを おてつだい！':'ミティは ぼうけんで おてつだい できるよ！'):'いっしょに たのしく おせわしよう。';}
    for(const b of p.querySelectorAll('.mity287Cards button')){const meter=b.querySelector('progress.careMini695');if(meter){const v=document.createElement('span');v.className='careValue696';v.textContent=meter.value+'%';v.setAttribute('aria-hidden','true');b.append(v);}}
  };
  // Do not expose another profile's unfinished tea party through stale callbacks.
  const serve=teaServe357;teaServe357=function(food){if(teaMemory361?.owner!==s)return;return serve(food)};
  const startBake=bakeStart359;bakeStart359=function(){if(teaMemory361?.owner!==s||!app.querySelector('.tea622,.tea357'))return;return startBake()};
  const bake=bakeRender359;bakeRender359=function(){bake();if(!bakeValid359())return;const r=bake359.recipe,p=app.querySelector('.journey330');if(!p)return;const note=p.querySelector('p[role="status"]');if(note){note.textContent=r.done?'できたよ！ おともだちに とどけよう。':`ざいりょう ${r.mixed.length} / ${HMBake359.ingredients.length}：`+(r.mixed.length===3?'ぜんぶ そろったよ！':HMBake359.ingredients.filter(k=>!r.mixed.includes(k)).map(k=>({flour:'こむぎこ',egg:'たまご',berry:'いちご'}[k])).join('・')+'を いれよう。');}if(r.done){const im=document.createElement('img');im.src='assets/tea-627-cake.png';im.className='bakeDone696';im.alt='できあがった ケーキ';p.querySelector('h3')?.after(im);}};
  // Give a concrete, operation-specific hint only after an incorrect attempt. No answer is revealed.
  const answer=answer338;answer338=function(){const a=hmAdventureRun,z=a?.simple338,inp=app.querySelector('#answer338'),status=app.querySelector('#status338');const raw=inp?.value.normalize('NFKC').trim(),hp=z?.hp;const wrong=!!(a?.owner===s&&a.run.phase==='cast'&&z&&inp&&!app.querySelector('.battle338')?.hidden&&/^\d{1,3}$/.test(raw||'')&&Number(raw)!==Number(z.q.answer));answer();if(!wrong||hmAdventureRun!==a||z.hp!==hp||!status?.isConnected)return;const text=z.q.text;const hint=/[＋+]/.test(text)?'ふたつの かずを あわせよう。':/[−－-]/.test(text)?'はじめの かずから へらそう。':/[×]/.test(text)?'おなじ かずを くりかえし たそう。':/[÷]/.test(text)?'おなじ かずずつ わけよう。':'ゆっくり もういちど かんがえよう。';const p=document.createElement('small');p.className='battleHint696';p.textContent='ヒント：'+hint;status.append(p);};
  const battle=hmAdventureRender;hmAdventureRender=function(...a){battle(...a);const p=app.querySelector('.battle338');if(!p||p.hidden)return;const xp=magicXP339(),spell=HMMagic340.spell(xp),next=HMMagic340.spells.find(x=>x.need>xp);const label=document.createElement('p');label.className='magicProgress696';label.textContent='いまの まほう：'+spell.name+(next?'　つぎまで あと '+(next.need-xp)+' EXP':'　ぜんぶ おぼえたよ！');p.querySelector('.battleGuide568')?.after(label);};
  // Keep the chosen study count/grade and existing scoring; prevent a stale duplicate hint control after a correct answer.
  const render=renderQ;renderQ=function(){render();if(!session?.locked)return;const p=app.querySelector('.study687');p?.querySelectorAll('button[onclick="hint()"]')?.forEach(b=>b.hidden=true);};
})();
