/* dev914: completed outings can be replayed without rewards, progress or gallery writes. */
(()=>{
 const club=hmFriendClub,book=friendshipBook510,view=friendOutingView549,commit=hmFriendCommit,render=hmFriendStoryRender;
 const ready=f=>Object.hasOwn(HMFriendScenes,f)&&HMLife.available(hmState(),f)&&hmState().kingdom.events.includes(f);
 window.friendReplay914=function(f,origin='club'){
  if(!ready(f))return;
  hmFriendRun={owner:s,f,choice:null,step913:0,end913:0,replay914:true,origin914:origin==='book'?'book':'club'};
  hmFriendStoryRender();
 };
 function leave(r){hmFriendRun=null;if(r.origin914==='book')friendshipBook510(r.f);else hmFriendClub()}
 hmFriendCommit=function(){
  const r=hmFriendRun;
  if(!r?.replay914)return commit.apply(this,arguments);
  if(r.owner!==s||!ready(r.f)||![0,1].includes(r.choice)||r.step913!==HMFriendLong913[r.f]?.length||r.end913!==HMFriendEnd913[r.f]?.length||!app.querySelector('button[onclick="hmFriendCommit()"]'))return;
  leave(r);return true;
 };
 hmFriendStoryRender=function(){
  const ret=render.apply(this,arguments),r=hmFriendRun;
  if(!r?.replay914||r.owner!==s)return ret;
  const back=app.querySelector('button[onclick="hmFriendRun=null;hmFriendClub()"]');
  if(back){back.removeAttribute('onclick');back.onclick=()=>{if(hmFriendRun===r&&r.owner===s)leave(r)}}
  const finish=app.querySelector('button[onclick="hmFriendCommit()"]');if(finish)finish.textContent='おもいでを とじる';
  const note=document.createElement('p');note.className='replay914';note.textContent='おもいでを もういちど';app.querySelector('.friendBubble620')?.before(note);
  return ret;
 };
 function add(target,f,origin){
  if(!target||!ready(f)||target.querySelector('[data-replay914]'))return;
  const b=document.createElement('button');b.type='button';b.dataset.replay914=f;b.textContent='おでかけの おはなしを もういちど';
  const owner=s;b.onclick=()=>{if(s===owner&&b.isConnected&&app.contains(b))friendReplay914(f,origin)};target.append(b);
 }
 hmFriendClub=function(){
  const ret=club.apply(this,arguments),body=app.querySelector('.friends734'),detail=body?.querySelector('.friendDetail734');
  if(!detail)return ret;
  const refresh=()=>{detail.querySelector('[data-replay914]')?.remove();const f=body.querySelector('[data-friend734][aria-pressed="true"]')?.dataset.friend734;add(detail,f,'club')};
  for(const b of body.querySelectorAll('[data-friend734]'))b.addEventListener('click',refresh);
  refresh();return ret;
 };
 friendshipBook510=function(f){const ret=book.apply(this,arguments);add(app.querySelector('.hmPanel'),f,'book');return ret};
 friendOutingView549=function(f){const ret=view.apply(this,arguments);add(app.querySelector('.hmPanel'),f,'book');return ret};
})();

(()=>{
 const life=hmMityLife;
 hmMityLife=function(...args){
  const ret=life.apply(this,args),box=app.querySelector('.mityGrowth913');if(!box)return ret;
  const c=careRead512(s.care512),g=HMMityGrowth913.next(c),needs=careState513(s.careNeed513);
  const labels={feed:'ごはん',wash:'おふろ',play:'あそぶ',sleep:'ねんね'};
  const grid=document.createElement('div');grid.className='growthGrid914';
  for(const k of Object.keys(labels)){
   const row=document.createElement('div');const label=document.createElement('span');label.textContent=labels[k]+' '+Math.min(g.goal,c.counts[k])+' / '+g.goal;
   const bar=document.createElement('progress');bar.max=g.goal;bar.value=Math.min(g.goal,c.counts[k]);bar.setAttribute('aria-label',labels[k]+' の せいちょう');
   row.append(label,bar);grid.append(row);
  }
  box.append(grid);
  if(g.stage<2){
   const candidates=Object.keys(labels).filter(k=>c.counts[k]<g.goal&&needs[k]<100).sort((a,b)=>c.counts[a]-c.counts[b]||needs[a]-needs[b]);
   const tip=document.createElement('p');tip.className='growthTip914';tip.textContent=candidates.length?'つぎは '+labels[candidates[0]]+' が おすすめ！':'いまは ゆっくり すごそうね。';
   box.append(tip);
  }
  return ret;
 };
})();
