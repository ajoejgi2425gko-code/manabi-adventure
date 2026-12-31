/* dev727: actionable full-room view and arithmetic-specific retry assistance. */
const HMHelp727={hint(text){const m=String(text).match(/^(\d+)\s*([＋+−－\-×÷])\s*(\d+)\s*=\s*\?$/);if(!m)return null;const a=Number(m[1]),b=Number(m[3]),op=m[2],t=Math.floor(b/10)*10,u=b%10;
 if(op==='＋'||op==='+')return t&&u?`${a} に ${t} を たして、つぎに ${u} を たそう。`: `${a} から ${b} つ すすもう。`;
 if(['−','－','-'].includes(op))return t&&u?`${a} から ${t} を ひいて、つぎに ${u} を ひこう。`:`${a} から ${b} つ もどろう。`;
 if(op==='×'){const x=Math.floor(a/10)*10,y=a%10;return x&&y?`${x} × ${b} と ${y} × ${b} を あわせよう。`:`${a} を ${b} かい たそう。`;}
 return `${b} × □ = ${a} に なる かずを さがそう。`;
}};
if(typeof module!=='undefined')module.exports=HMHelp727;
if(typeof app!=='undefined')(()=>{
 const edit=roomOpen61;roomOpen61=function(...args){edit(...args);const p=app.querySelector('.room720.panorama724'),body=p?.querySelector('.sceneBody715');if(!body)return;
  const bar=document.createElement('div');bar.className='roomFloat727';bar.setAttribute('aria-label','ひろい へやの そうさ');
  // Reuse the real handler-bound buttons, never create another save or undo implementation.
  for(const [selector,label] of [['.place721','おく'],['#roomSmall504','−'],['#roomBig504','＋'],['#roomRemove499','しまう'],['#roomUndo499','もどす'],['.roomDone498','できた！']]){const original=p.querySelector(selector);if(!original)continue;const proxy=document.createElement('button');proxy.type='button';proxy.className='secondary';proxy.textContent=label;proxy.disabled=original.disabled;proxy.setAttribute('aria-label',selector==='#roomSmall504'?'かぐを ちいさく':selector==='#roomBig504'?'かぐを おおきく':label);proxy.dataset.roomAction727=selector;proxy.onclick=()=>{if(proxy.isConnected&&original.isConnected&&!original.disabled)original.click()};bar.append(proxy)}
  if(roomPick499){const tip=document.createElement('span');tip.textContent='おきたい ばしょを タッチ！';tip.className='roomFloatHint727';bar.prepend(tip)}body.append(bar);
 };
 const cast=answer338;answer338=function(...args){const a=hmAdventureRun,z=a?.simple338,raw=app.querySelector('#answer338')?.value.normalize('NFKC').trim(),hp=z?.hp,q=z?.q;const wrong=a?.owner===s&&a.run.phase==='cast'&&z&&/^\d{1,3}$/.test(raw||'')&&Number(raw)!==Number(q?.answer);const result=cast(...args);if(wrong&&a===hmAdventureRun&&a.owner===s&&z.hp===hp&&q===z.q){const hint=(typeof HMAdventureGrade1435!=='undefined'&&HMAdventureGrade1435.guide(q)?.hint)||HMHelp727.hint(q.text),n=app.querySelector('#status338 .battleHint696');if(hint&&n){n.textContent='ヒント：'+hint;n.classList.add('battleHint727')}}return result};
})();
