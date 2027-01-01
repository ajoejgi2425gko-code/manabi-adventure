/* dev917: celebrate the real growth boundary and give grown Mity her own dialogue. */
(()=>{
 const grown=()=>HMMityGrowth913.stage(careRead512(s.care512))===2;
 const act=careAct512,talk=careTalk518;
 const lines=['ふふん！ こんなに じょうずに とべるんだよ。','リボンが おせわしてくれたから、こんなに そだったんだよ。','こんどは ミティが リボンを たすけるばんね！'];
 let owner=null,next=0;
 careTalk518=function(...a){
  const r=talk.apply(this,a),p=app.querySelector('.mityScene715 .mity287Dialogue p');
  if(!p)return r;
  if(owner!==s){owner=s;next=0}
  const bond=mityBond1413(s);
  const replies=grown()?[...lines]:['いっしょに いてくれて ありがとう！','リボンの こえを きくと、うれしくなるよ！'];
  if(bond>=20)replies.unshift('もうちょっと なでてほしいな。リボンの て、あったかいね！');
  if(bond>=40)replies.unshift('ぎゅっ！ リボン、だいすき！');
  const i=next++%replies.length;
  p.textContent=replies[i];
  const portrait=app.querySelector('.mityScene715 .mity287Stage .hmScene img');
  if(portrait&&bond>=20){
   if(!grown())portrait.src=i%2?'assets/mity-wink.webp':'assets/mity-excited.webp';
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)portrait.animate?.(
    [{scale:1},{scale:bond>=40?1.12:1.05,rotate:'-4deg'},{scale:1}],{duration:700});
  }
  if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false){
   if(typeof hmSpeakLines1015==='function')hmSpeakLines1015([['ミティ',replies[i]]]);
   else speak(storySpeech612(p.innerHTML),'ミティ');
  }return r;
 };
 careAct512=function(...a){
  const before=grown(),profile=s,r=act.apply(this,a);
  if(before||profile!==s||!grown())return r;
  const stage=app.querySelector('.mityScene715 .mity287Stage');if(!stage||stage.querySelector('.growthReveal917'))return r;
  const box=document.createElement('section');box.className='growthReveal917';box.setAttribute('aria-label','ミティの せいちょう');
  const stars=document.createElement('div');stars.className='growthStars917';stars.setAttribute('aria-hidden','true');stars.textContent='✦ ✧ ✦';
  const img=document.createElement('img');img.src='assets/mity913-fairy.webp';img.alt='ようせいに なった ミティ';
  const title=document.createElement('strong');title.textContent='ミティが ようせいに なったよ！';
  const line=document.createElement('p');line.textContent='リボン、ありがとう！ これからも ずっと いっしょだよ。';
  const close=document.createElement('button');close.type='button';close.textContent='おめでとう！';
  const controls=stage.closest('.mityScene715')?.querySelector('.sceneControls715');
  const dialog=stage.querySelector('.mity287Dialogue');
  if(controls)controls.inert=true;if(dialog)dialog.inert=true;
  close.onclick=()=>{if(controls)controls.inert=false;if(dialog)dialog.inert=false;box.remove();dialog?.querySelector('button')?.focus()};
  const replay=document.createElement('button');replay.type='button';replay.textContent='🔊 もういちど きく';replay.onclick=()=>speak(line.textContent,'ミティ');
  box.append(stars,img,title,line,replay,close);stage.append(box);close.focus({preventScroll:true});
  return r;
 };
})();
