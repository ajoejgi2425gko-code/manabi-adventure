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
  const G=typeof HMAdventureGrade1435!=='undefined'&&HMAdventureGrade1435;
  const guide=G&&G.guide(q),hint=guide?.hint||HMHelp727.hint(q.text);
  if(hint){
   const bar=document.createElement('div'),msg=document.createElement('p'),row=document.createElement('div');
   bar.className='battleHelp978';row.className='battleQuestion978';
   msg.hidden=true;msg.setAttribute('role','status');
   const live=()=>bar.isConnected&&hmAdventureRun===a&&a.owner===s&&q===a.simple338.q;
   function control(label,action){
    const b=document.createElement('button');
    b.type='button';b.className='secondary';b.textContent=label;
    b.onclick=()=>{if(live())action(b)};
    bar.append(b);return b;
   }
   let active;
   function toggle(label,text){
    control(label,b=>{
     msg.hidden=active===b&&!msg.hidden;
     active?.setAttribute('aria-expanded','false');
     active=b;msg.textContent=text;b.setAttribute('aria-expanded',String(!msg.hidden));
    }).setAttribute('aria-expanded','false');
   }
   toggle('ヒント',hint);
   if(guide){
    if(z.review1435)toggle('まえの こたえ',z.review1435);
    control('🔊',()=>G.say(msg.hidden?guide.prompt:msg.textContent)).setAttribute('aria-label','よみあげ');
   }
   bar.append(msg);heading.before(row);row.append(heading,bar);
  }
  // Actual reward prediction already computed by dev920; keep it visible, not inside collapsed mission details.
  const reward=app.querySelector('.battleReward920'),battleGuide=p.querySelector('.battleGuide568');if(reward&&battleGuide){const row=document.createElement('div');row.className='battleGoal978';battleGuide.before(row);row.append(battleGuide,reward);reward.classList.add('rewardVisible978');}
  const keys=p.querySelector('.keys296');if(keys){for(const key of keys.querySelectorAll('button'))key.setAttribute('type','button');}
  return ret;
 };
})();
