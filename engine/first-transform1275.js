/* dev1275: explicit CG load failure fallback and chapter story audit. */
(()=>{'use strict';
const beats=[
 ['リボン','このままじゃ、お花も、みんなの笑顔も消えちゃう……。'],
 ['ミティ','リボン！ これを受け取って！'],
 ['ミティ','これはピンクの魔法石。大切な人を思う心に応えてくれるんだ。'],
 ['リボン','わたしに……？ でも、魔法なんて使えないよ。'],
 ['ミティ','大丈夫。魔法は強い人だけのものじゃないよ。'],
 ['リボン','もし失敗したら……？'],
 ['ミティ','ひとりじゃないよ。わたしもいる。リボンはどうしたい？'],
 ['リボン','怖いけど……みんなを守りたい！'],
 ['ミティ','魔法石を胸に当てて、「ハート・プリズムチェンジ！」って言うの！'],
 ['リボン','ピンクの魔法石よ、心に光を！'],
 ['リボン','ハート・プリズムチェンジ！'],
 ['リボン','これが……わたしの魔法……！'],
 ['ミティ','やったね、リボン！'],
 ['リボン','みんなの心を結ぶ、愛と勇気の魔法！ 魔法少女リボン！'],
 ['リボン','今度はわたしが、みんなを守る番だよ！']
];
const spellIndex=beats.findIndex(([who,t])=>who==='リボン'&&t==='ハート・プリズムチェンジ！');
if(typeof hmNext==='function'){
 const advance=hmNext;
 hmNext=function(d){
  const run=hmRun;
  if(d!==1||run?.owner!==s||run.id!=='c1e2'||run.line!==1||run.transformed1294)return advance.call(this,d);
  start(run);
 };
 window.hmResumeTransform1295=(run,state)=>{
  const {beat,choice}=state;
  if(!Number.isInteger(beat)||beat<0||beat>=beats.length)return false;
  if(choice!==null&&choice!=='protect'&&choice!=='together')return false;
  if((beat<7&&choice!==null)||(beat>7&&choice===null))return false;
  start(run,state);return true;
 };
 function start(run,state){
  scene(false,done=>{
   if(run.owner!==s||hmRun!==run)return;
   delete run.transform1295;
   if(done){run.transformed1294=true;advance(1)}else hmRender();
  },state,run);
 }
}
function scene(replay,resume,state,run){
 const owner=s;hmPage('','');const panel=app.querySelector('.hmPanel');if(!panel)return;
 panel.className='hmPanel intro740 transform742 transform1271';panel.style.backgroundImage="url('assets/royal-garden.webp')";
 panel.style.setProperty?.('background','url("assets/royal-garden.webp") center / cover no-repeat','important');panel.replaceChildren();
 const portrait=document.createElement('img');portrait.src='assets/ch-ribbon-casual.webp';portrait.alt='リボン（変身前）';
 const dialog=document.createElement('div');dialog.className='introDialog740';dialog.setAttribute('role','group');dialog.setAttribute('aria-label','リボンの初変身');const who=document.createElement('strong');const line=document.createElement('p');line.setAttribute('aria-live','polite');const controls=document.createElement('div');controls.className='transformControls1271';
 const button=(label,fn)=>{const el=document.createElement('button');el.type='button';el.textContent=label;el.addEventListener('click',()=>{if(owner===s&&app.contains(panel)&&el.parentNode===controls&&(!run||hmRun===run))fn()});return el};
 let i=state?.beat??0,choice=state?.choice??null,cgShown=false;
 const cg=new Image();let cgFailed=false,waitTimer=null;cg.src='assets/cg-transform743.webp';cg.alt='リボンの初変身CG';cg.className='transformCG743';
 const back=()=>{if(owner!==s)return;if(resume)return resume(false);if(replay&&typeof hmDiary==='function')hmDiary();else if(typeof home==='function')home()};
 let musicBeat=-1;
 function render(){if(owner!==s||!app.contains(panel))return;
  if(typeof HMMusic!=='undefined'&&HMMusic.trial1304?.()&&musicBeat!==i){
   musicBeat=i;
   HMMusic.start(i>=spellIndex-1?'prism':'story');
   HMMusic.stopEffect1304();
   if(i===2)HMMusic.effect1304('01');
   if(i===spellIndex)HMMusic.effect1304('25');
  }
  if(run){
   if(run!==hmRun)return;
   dialog.querySelector?.('.storySaveRetry976')?.remove();
   run.transform1295={beat:i,choice};
   window.hmSaveTransform1295?.(run,run.transform1295);
  }
  const [speaker,text]=beats[i];who.textContent=speaker;line.textContent=i===7&&choice==='together'?'ミティと一緒なら、わたしも前に進める！':text;
  if(waitTimer!==null){clearTimeout(waitTimer);waitTimer=null}
  const waiting=i===spellIndex&&!cgFailed&&!(cg.complete&&cg.naturalWidth>0);
  if(waiting){
   waitTimer=setTimeout(()=>{
    if(owner!==s||i!==spellIndex||!app.contains(panel))return;
    cgFailed=true;render();
   },3000);
  }
  if(i===spellIndex&&!waiting){
   portrait.src='assets/ch-ribbon-magic.webp';portrait.alt='魔法少女リボン';
   if(!cgFailed&&cg.complete&&cg.naturalWidth>0){
    if(portrait.parentNode===panel)portrait.replaceWith(cg);
    else if(cg.parentNode!==panel)panel.insertBefore(cg,dialog);
    if(!cgShown){cgShown=true;if(!replay&&typeof cgUnlock710==='function')cgUnlock710('cg-transform743.webp',owner)}
    panel.classList.add('transformArt743');
   }else{
    if(cg.parentNode===panel)cg.replaceWith(portrait);
    else if(portrait.parentNode!==panel)panel.insertBefore(portrait,dialog);
    panel.classList.remove('transformArt743');
   }
   panel.classList.add('magicDone742');
  }else{
   portrait.src=i>spellIndex?'assets/ch-ribbon-magic.webp':'assets/ch-ribbon-casual.webp';portrait.alt=i>spellIndex?'魔法少女リボン':'リボン（変身前）';
   if(cg.parentNode===panel)cg.replaceWith(portrait);
   else if(portrait.parentNode!==panel)panel.insertBefore(portrait,dialog);
   panel.classList.toggle('magicDone742',i>spellIndex);panel.classList.remove('transformArt743');
  }
  controls.replaceChildren();controls.setAttribute('aria-label','場面 '+(i+1)+' / '+beats.length);
  if(i===7&&choice===null){controls.append(button('みんなを守りたい',()=>{choice='protect';render()}),button('ミティと一緒なら',()=>{choice='together';render()}));}
  else controls.append(button(i===beats.length-1?(replay?'アルバムへ':'つぎへ'):'つぎへ',()=>{if(owner!==s)return;if(i===beats.length-1){if(resume)return resume(true);if(replay&&typeof hmDiary==='function')hmDiary();else if(typeof hmIntro302==='function')hmIntro302();else back();return;}i++;if(i===spellIndex&&!replay&&!(typeof HMMusic!=='undefined'&&HMMusic.trial1304?.())&&typeof HMAudio!=='undefined'&&typeof HMAudio.play==='function')HMAudio.play('transform');render()}));
  if(waiting){
   const next=controls.children[0];next.disabled=true;next.textContent='まほうの じゅんび中…';
  }
  controls.append(button('‹ もどる',()=>{if(i===0){back();return;}i--;if(i<=7)choice=null;render()}));
 }
 cg.addEventListener('load',()=>{cgFailed=false;if(owner===s&&i===spellIndex&&app.contains(panel))render()});
 cg.addEventListener('error',()=>{cgFailed=true;if(owner===s&&i===spellIndex&&app.contains(panel))render()});
 dialog.append(who,line,controls);panel.append(portrait,dialog);if(typeof HMMusic!=='undefined')HMMusic.start('story');render();
}
if(typeof firstMagic373==='function'&&typeof replayMagic374==='function'){
 firstMagic373=()=>scene(false);replayMagic374=()=>scene(true);
 window.HMFirstTransform1271=Object.freeze({integrated:true,revision:1295,beatCount:beats.length,asset:'assets/cg-transform743.webp',saveWrites:'story-checkpoint'});
}else window.HMFirstTransform1271=Object.freeze({integrated:false,reason:'intro entrypoints unavailable'});
})();
