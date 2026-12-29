/* Completion presentation only: all legacy checks, quests, rewards and persistence run first. */
(()=>{
 const finish=hmFinish;
 const make=(tag,cls,text)=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 function button(label,fn,cls=''){const b=make('button',cls,label);b.type='button';b.onclick=fn;return b}
 hmFinish=function(){const r=hmRun,owner=s;if(r?.owner!==owner)return finish();const e=HMCore.episodes.find(x=>x.id===r.id);const before=hmWallet295().jewels,wasDone=hmState().completed.includes(r.id);finish();if(owner!==s||hmRun||!e||!hmState().completed.includes(e.id))return;
  const n=hmState(),i=HMCore.episodes.indexOf(e),next=HMCore.episodes[i+1],delta=hmWallet295().jewels-before;
  const p=app.querySelector('.hmPanel');if(!p)return;const intro=hmIntroStep302()==='practice'&&e.id==='c1e1';
  p.className='hmPanel storyClear775';p.replaceChildren();p.style.setProperty('background-image',e.illustration?.(r.line,true).background??`url('${HMAssets.scene(e.scene)}')`,'important');
  const box=make('section','clearCard775','');box.append(make('div','clearGem775','✧'),make('h2','',next?'おはなし クリア！':'七色の 王国'),make('p','clearEpisode775',e.title),make('p','clearProgress775',`おはなし ${typeof HMPart1309==='undefined'?n.completed.length+' / '+HMCore.episodes.length:HMPart1309.progress(n)}`));
  if(!wasDone&&delta>0)box.append(make('p','clearReward775',`ジュエル ＋${delta}`));
  const actions=make('div','clearActions775','');if(next&&HMCore.unlocked(n,next.id))actions.append(button('つぎの おはなしへ　›',()=>{if(s===owner&&p.isConnected)hmStart(next.id)},'clearNext775'),make('small','',next.title));
  if(intro)actions.append(button('ミティと れんしゅう',()=>{if(s===owner)hmIntro302()}));
  if(!next)actions.append(button('まほう学校へ',()=>hmPractice295()),button('おへやへ',()=>hmPersonalRoom()));
  actions.append(button('おはなしの もくじ',()=>hmChapters()),button('ホームへ',()=>home()));box.append(actions);p.append(box);window.scrollTo(0,0);
 };
})();
