/* dev978: explanations for existing lessons and optional combat help. No new rewards or save fields. */
(()=>{
 const old=question;
 question=function(k){const q=old(k);if(!q||q.game||q.gamePractice||typeof q.t!=='string')return q;
  let m,a,b,c,detail;
  if(k==='word44'&&(m=q.t.match(/^お皿が (\d+)まい。1まいに りんごが (\d+)こ。ぜんぶで 何こ？$/))){b=+m[1];a=+m[2];c=a*b;detail=`1まいに ${a}こ、${b}まい あるから ${a} × ${b} ＝ ${c}こ。`;}
  else if(k==='length44'&&(m=q.t.match(/^(\d+)cm (\d+)mm は 何mm？$/))){a=+m[1];b=+m[2];c=a*10+b;detail=`1cmは 10mm。${a}cmは ${a*10}mm、あと ${b}mmを たして ${c}mm。`;}
  else if(k==='time44'&&(m=q.t.match(/^(\d+)時間 (\d+)分 は 何分？$/))){a=+m[1];b=+m[2];c=a*60+b;detail=`1時間は 60分。${a}時間は ${a*60}分。${a*60} ＋ ${b} ＝ ${c}分。`;}
  else if(k==='volume44'&&(m=q.t.match(/^(\d+)(dL|L) は 何(mL|dL)？$/))){a=+m[1];const factor=m[2]==='dL'&&m[3]==='mL'?100:m[2]==='L'&&m[3]==='dL'?10:0;if(!factor)return q;c=a*factor;detail=`1${m[2]}は ${factor}${m[3]}。${a} × ${factor} ＝ ${c}${m[3]}。`;}
  if(!detail||c!==q.c)return q;return {...q,answerDetail977:detail};
 };
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){const ret=render.apply(this,args),a=hmAdventureRun,z=a?.simple338,p=app.querySelector('.battle338');if(a?.owner!==s||a.run.phase!=='cast'||!z||!p||p.hidden)return ret;
  const q=z.q, heading=p.querySelector('h2');if(!heading)return ret;
  const hint=HMHelp727.hint(q.text);if(hint){const bar=document.createElement('div');bar.className='battleHelp978';const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='ヒント';b.setAttribute('aria-expanded','false');const msg=document.createElement('p');msg.hidden=true;msg.setAttribute('role','status');msg.textContent=hint;b.onclick=()=>{if(!bar.isConnected||a!==hmAdventureRun||a.owner!==s||q!==a.simple338.q)return;msg.hidden=!msg.hidden;b.setAttribute('aria-expanded',String(!msg.hidden));};bar.append(b,msg);const row=document.createElement("div");row.className="battleQuestion978";heading.before(row);row.append(heading,bar);}
  // Actual reward prediction already computed by dev920; keep it visible, not inside collapsed mission details.
  const reward=app.querySelector('.battleReward920'),guide=p.querySelector('.battleGuide568');if(reward&&guide){const row=document.createElement('div');row.className='battleGoal978';guide.before(row);row.append(guide,reward);reward.classList.add('rewardVisible978');}
  const keys=p.querySelector('.keys296');if(keys){for(const key of keys.querySelectorAll('button'))key.setAttribute('type','button');}
  return ret;
 };
})();
