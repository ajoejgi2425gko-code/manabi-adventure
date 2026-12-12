/* dev910: explain the existing guided melody and keep demonstration state visible. */
(()=>{
 const render=mityRender334,watch=melodyWatch335,tap=mityTap334;
 const names=['ほし','ハート','つき'];
 function status(p,r){
  const e=p.querySelector('[role="status"]');if(!e)return;
  e.textContent=`つぎは ${names[r.seq[r.i]]}！ (${r.i+1} / ${r.seq.length})`;
 }
 mityRender334=function(msg=''){
  const ret=render.apply(this,arguments),p=app.querySelector('.melody335'),r=mityRun334;
  if(!p||!r||r.owner!==s)return ret;
  const intro=p.querySelector('p');intro.textContent='① おてほんを みる → ② ひかる マークと おなじ ボタンを おす。';
  const seq=p.querySelector('.melodySeq335');
  seq.querySelectorAll('span').forEach((e,i)=>{e.setAttribute('aria-label',names[r.seq[i]]+(i<r.i?'、できた':i===r.i?'、つぎ':''));if(i===r.i)e.setAttribute('aria-current','step')});
  const progress=document.createElement('progress');progress.className='melodyProgress910';progress.max=r.seq.length;progress.value=r.i;progress.setAttribute('aria-label','できた マーク');seq.after(progress);
  const info=document.createElement('p');info.className='melodyHelp910';info.textContent=msg==='だいじょうぶ！'?'ちがう マークだったね。ひかる ボタンを おしてみよう。':r.i===0?'おとを けしても あそべるよ。':'その ちょうし！';
  progress.after(info);
  return ret;
 };
 melodyWatch335=function(){
  const r=mityRun334,p=app.querySelector('.melody335');if(!r||r.owner!==s||!p||r.watch)return;
  const button=p.querySelector('button[onclick="melodyWatch335()"]'),e=p.querySelector('[role="status"]');
  const ret=watch.apply(this,arguments);if(!r.watch)return ret;
  button.disabled=true;button.textContent='おてほんを みてね';e.textContent='ミティの おてほんを みてね。';
  const token=melodyToken335;
  setTimeout(()=>{if(token!==melodyToken335||mityRun334!==r||r.owner!==s||!p.isConnected)return;button.disabled=false;button.textContent='♪ おてほんを みる';status(p,r);},r.seq.length*650+20);
  return ret;
 };
 mityTap334=function(k){
  const r=mityRun334,p=app.querySelector('.melody335');if(!r||r.owner!==s||r.watch||!p)return;
  return tap.apply(this,arguments);
 };
 const life=hmMityLife;
 hmMityLife=function(...a){melodyToken335++;mityRun334=null;const ret=life.apply(this,a),p=app.querySelector('.mityPlay334 small');if(p)p.textContent='ひかる マークと おなじ ボタンを おす おんがくあそび。おとは なしでも OK。むりょう！';return ret};
})();

(()=>{
 const clues=[
 ['いつの ことか、さがそう。','はなの いろを あらわす ことばを さがそう。','だれに あげたか、さいごの 文を よもう。'],
 ['そらから なにが ふったか、はじめの 文を よもう。','かさの いろを あらわす ことばを さがそう。','どこへ いったか、さいごまで よもう。'],
 ['ルルが もっていた ものを さがそう。','りんごの かずを あらわす ことばを さがそう。','だれと いっしょに たべたか、よもう。']
 ];
 const evidence=[
 ['あさ、にわで','あかい はな','くまさんに あげました'],
 ['あめが ふってきました','あおい かさ','ほんやへ いきました'],
 ['りんごを ふたつ','ふたつ もっていました','りすさんに ひとつ あげて、いっしょに たべました']
 ];
 const render=readRender136;
 readRender136=function(...args){
  const ret=render.apply(this,args),z=read136,r=reading136[z.story],q=r?.[3][z.i];
  if(!q||!clues[z.story]?.[z.i]||!r[2].includes(evidence[z.story][z.i]))return ret;
  const answer=app.querySelector('button[onclick^="readPick136("]');if(!answer)return ret;
  const note=document.createElement('p');note.className='readingGuide910';note.setAttribute('role','status');
  note.textContent=z.done?'おはなしの「'+evidence[z.story][z.i]+'」が てがかりだよ。':z.hint?clues[z.story][z.i]:'おはなしを よんで、こたえを さがそう。';
  answer.parentElement.after(note);return ret;
 };
})();
