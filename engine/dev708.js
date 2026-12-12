// One-screen adventure combat. Existing questions, damage, reward and checkpoint logic remain authoritative.
(()=>{
 const render=hmAdventureRender;
 hmAdventureRender=function(...args){
  render(...args);
  const a=hmAdventureRun,p=app.querySelector('.battle338'),art=app.querySelector('.battle338art'),panel=p?.closest('.hmPanel');
  if(a?.owner!==s)return;
  if(a.run.phase==='done'){
   const win=app.querySelector('.hmPanel');if(win){win.classList.add('victory708');const frame=win.querySelector('.quest286Frame'),controls=win.querySelector('.quest286Controls');if(frame&&controls){const details=document.createElement('details');details.className='combatInfo708';const label=document.createElement('summary');label.textContent='ぼうけんの きろく';details.append(label);for(const node of [win.querySelector('.quest286Steps'),controls.querySelector('.mission331'),controls.querySelector('.hmGlow')])if(node)details.append(node);controls.append(details);}window.scrollTo(0,0)}return;
  }
  if(!p||!art||!panel||p.hidden)return;
  panel.classList.add('combat708');
  const header=document.createElement('header');header.className='combatHead708';
  const title=panel.querySelector(':scope > h2');if(title)header.append(title);
  const jewels=panel.querySelector('.status299 span');if(jewels)header.append(jewels);
  const pause=[...panel.children].find(e=>e.tagName==='BUTTON'&&e.textContent.includes('いったん おやすみ'));
  if(pause){pause.textContent='おやすみ';pause.setAttribute('aria-label','いったん おやすみ（つづきから あそべる）');header.prepend(pause)}
  panel.prepend(header);
  const meter=p.querySelector('label');if(meter){meter.classList.add('combatMeter708');art.append(meter)}
  const restore=p.querySelector('.restore388');if(restore){restore.classList.add('combatLights708');art.append(restore)}
  const guide=p.querySelector('.battleGuide568');if(guide){guide.classList.add('combatGuide708');const match=guide.textContent.match(/あと \d+ もん/);if(match)guide.textContent=match[0]+' で クリア！';}
  const spell=p.querySelector('.magicProgress696');
  const info=document.createElement('details');info.className='combatInfo708';const summary=document.createElement('summary');summary.textContent='ぼうけんの ヒント・まほう';info.append(summary);
  // Keep full mission explanation and spell EXP available without pushing combat below the fold.
  for(const e of [...p.children])if(e.matches('h3,.storyMission382,.magicProgress696')||(e.tagName==='P'&&!e.matches('.battleGuide568,.context383,#status338')))info.append(e);
  if(spell&&!info.contains(spell))info.append(spell);
  const exit=panel.querySelector(':scope > button[onclick="leaveBattle683()"]');if(exit)info.append(exit);
  panel.append(info);
  const input=p.querySelector('#answer338');input.readOnly=true;input.inputMode='none';input.setAttribute('aria-label','こたえ（したの すうじボタンで いれる）');
  const keys=p.querySelector('.keys296'),erase=keys.querySelector('.battleErase695'),clear=keys.querySelector('button[onclick="key338(\'clear\')"]'),submit=keys.querySelector('button[onclick="answer338()"]');
  // 3 rows of four keys plus a separate compact answer action. Physical keyboard is also supported.
  erase.textContent='1つけす';clear.textContent='ぜんぶけす';keys.querySelector('button[onclick="key338(\'3\')"]').after(clear);keys.querySelector('button[onclick="key338(\'6\')"]').after(erase);submit.textContent='まほうを つかう！';keys.append(submit);submit.classList.add('combatCast708');
  const status=p.querySelector('#status338');if(status)p.insertBefore(status,keys);
  // Put difficulty and the current objective above the calculation, never below the keypad.
  const modes=p.querySelector('.battle338modes');if(modes&&guide)p.insertBefore(modes,guide);
  window.scrollTo(0,0);
 };
 const answer=answer338;
 answer338=function(){const a=hmAdventureRun,z=a?.simple338,hp=z?.hp,oldArt=app.querySelector('.combat708 .battle338art')?.cloneNode(true);answer();if(a!==hmAdventureRun||!z||!(z.hp<hp))return;
  const art=app.querySelector('.battle338art');if(art){const banner=art.querySelector('.celebrate607');if(banner){banner.classList.add('combatFeedback708');banner.querySelector('strong').textContent='せいかい！ まほうが とどいた！'}const damage=document.createElement('span');damage.className='combatDamage708';damage.textContent='−'+(hp-z.hp);damage.setAttribute('aria-hidden','true');art.append(damage);setTimeout(()=>damage.remove(),1000)}else if(!z.hp&&oldArt&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const scene=app.querySelector('.victory708 .quest286Frame > :is(.hmScene,.hmCG259)');if(scene){const wrap=document.createElement('div');wrap.className='lastHit708';scene.before(wrap);wrap.append(scene,oldArt);oldArt.classList.add('lastArt708');oldArt.setAttribute('aria-hidden','true');oldArt.querySelectorAll('.celebrate607,.combatDamage708,.projectile609').forEach(n=>n.remove());const enemy=oldArt.querySelector(':scope > svg,:scope > img');if(enemy)enemy.classList.add('lastEnemy708');projectile609(oldArt);setTimeout(()=>oldArt.remove(),1100)}}
 };
 app.addEventListener('keydown',e=>{const p=app.querySelector('.combat708 .battle338');if(!p||p.hidden||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='Enter'&&e.repeat){e.preventDefault();e.stopImmediatePropagation();return;}
  if(/^\d$/.test(e.key)){e.preventDefault();key338(e.key)}else if(e.key==='Backspace'){e.preventDefault();const x=p.querySelector('#answer338');x.value=x.value.slice(0,-1)}else if(e.key==='Enter'&&e.target.id==='answer338'){/* existing input handler owns Enter */}
 });
 document.addEventListener('keydown',e=>{if(e.target!==document.body||!app.querySelector('.combat708')||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;if(/^\d$/.test(e.key)){e.preventDefault();key338(e.key)}else if(e.key==='Enter'&&!e.repeat){e.preventDefault();answer338()}else if(e.key==='Backspace'){e.preventDefault();const x=$('answer338');x.value=x.value.slice(0,-1)}});
})();
