/* Adventure fieldwork. Battle and first-clear rewards still use atomic685. */
const HMQuest1428=(()=>{
 'use strict';
 const ids=['pond','lantern','tree','dream','star'];
 const places=[
 ['なみだの いずみ','みずの せい','みずが とおるように くだを まわしてね。','みずが つながった！','pondBefore','pondAfter','💧','きれいな みずで おはなを そだてるよ。'],
 ['まいごの ランタン','ひの せい','ちいさい かずから あかりを つけてね。','でぐちが みえた！','garden','garden','🏮','よるの みちを てらすのが とくいだよ。'],
 ['はなどけい','はなの せい','つぼみが ほしいものを とどけてね。','はなどけいが うごいた！','forest','forest','🌷','はなびらで あさを しらせるよ。'],
 ['つきの ゆめ','ゆめの せい','ひかった じゅんに おしてね。','ゆめの みちが ひらいた！','dreamBefore','dreamAfter','🌙','ねむれない こに いいゆめを おくるよ。'],
 ['ほしの みち','ほしの せい','１から じゅんに ほしを つなごう。','せいざが できた！','starBefore','starAfter','⭐','ふねに かえりみちを おしえるよ。']
 ];
 const powers={
  aqua:['アクア','しずくの まもり','１かい まちがえても コンボが つづくよ。','#60dcff'],
  flare:['フレア','ほのおの ちから','つぎの せいかいで ちからが １ふえるよ。','#ff8644'],
  flora:['フローラ','はなの いやし','とぎれた コンボを １かい もどすよ。','#80ecad'],
  luna:['ルーナ','つきの ヒント','こたえを ２つから えらべるよ。','#c6a0ff'],
  stella:['ステラ','ほしの れんぞくまほう','２もん れんぞくで ほしが もう１かい あたるよ。','#ffe05b']
 };
 const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
 function init(seed=day()){
  return {seed,i:0,turns:[0,0,0,0,0],combo:0,best:0,errors:0,ward:true,fire:true,heal:0,help:false};
 }
 function rule(id,state){
  const n=state.seed,odd=n%2,tree=[0,1,2,1,3],dream=Array.from({length:4},(_,i)=>(n+[0,2,1,3][i]+(odd&&i%2?1:0))%4);
  const paths={pond:odd?[1,2,0,1,3]:[3,1,2,0,1],lantern:[0,1,2,3,4].map(i=>(n+i*(odd?2:3))%5),
   tree:odd?tree:[0,2,1,2,3],dream,star:[0,2,4,1,3].map(x=>(x+n)%5)};
  return paths[id];
 }
 function done(id,x){return x.i===rule(id,x).length}
 function step(id,x,index){
  const order=rule(id,x);
  if(done(id,x)||!Number.isInteger(index)||index<0||index>=order.length)return x;
  if(id==='pond'){
   const turns=x.turns.slice();turns[index]=(turns[index]+1)%4;
   return {...x,turns,i:turns.filter((v,i)=>v===order[i]).length};
  }
  if(order[x.i]===index)return {...x,i:x.i+1};
  return {...x,i:id==='dream'?0:x.i,errors:x.errors+1};
 }
 // Each regular clear counts once inside the existing finish transaction.
 const team=['aqua','flare','flora','luna','stella'];
 const spells=[
  ['しずくの ハートシャワー','マリンハートの めぐみ','いずみの しずくよ、リボンの ハートに あつまって！','しずくの まもりが ２かいに！','💧'],
  ['ほのおの ハートリボン','ハートフレアの つばさ','あたたかい ほのおで、ハートに つばさを！','さいしょの ２かいに ちからを プラス！','🔥'],
  ['はなびらの ハートベル','ハートブルームの かね','やさしい はなびら、ハートを つつんで！','コンボを ２かい もどせるよ。','🌸'],
  ['つきの ハートミラー','ムーンハートの ゆりかご','つきの かがみに、ハートを うつして！','２つの こたえに けいさんの ヒントも つくよ。','☾'],
  ['ほしの ハートアーチ','ハートスターの はし','きらめく ほしよ、ハートの はしに なって！','２コンボから ずっと れんぞくまほう！','★']
 ];
 const replies=["アクア、ひとつぶずつ ハートで つなぐよ！","フレア、いっしょに はばたこう！","フローラ、ふたりで かねを ならそう！","ルーナ、ピンクの ひかりを かさねるよ！","ステラ、むこうまで ハートを とどけよう！"];
 // The first three companions join before their transformation episode.
 function duoArt(friend,completed){
  const gate={aqua:'c1e4',flare:'c2e4',flora:'c3e4'}[friend];
  if(gate&&!completed.includes(gate))return {portrait:'ch-'+friend+'-casual',useCG:false};
  return {portrait:friend==='aqua'?'ch-aqua-magic':'ch-'+friend+'-item1470.png',useCG:true};
 }
 function duet(f,awake){
  const i=team.indexOf(f);
  return [[powers[f][0],spells[i][2]],['リボン',replies[i]],['リボン',spells[i][Number(awake)]+'！']];
 }
 const ranks=['ひかりの たね','いずみの たびびと','かがやきの まもりて','ほしぞらの きし','ハートの ゆうしゃ'];
 function mastery(f,p=book()){
  const n=p.training?.[f]||0,level=n>=4?3:n>=2?2:1;
  const bond=s.hmCampaign?.life?.bonds?.[f]||0,awake=level===3&&bond>=2;
  return {n,level,bond,awake,skill:spells[team.indexOf(f)][Number(awake)]};
 }
 function rank(p){
  const n=team.reduce((t,f)=>t+(p.training?.[f]||0),0);
  const i=[1,5,10].filter(v=>n>=v).length;
  return {n,title:ranks[p.crowned?4:i],i:p.crowned?4:i};
 }
 function roster(ui,back){
  const field=scene('star',true),side=el('div','questSide1428'),p=book(),r=rank(p);
  side.append(btn('‹ ちずへ',back),el('strong','','ランク '+(r.i+1)+'　'+r.title),el('small','','クリア '+r.n+' かい'));
  const show=f=>{
   const m=mastery(f),i=team.indexOf(f);
   const card=el('div','master1429');
   card.append(el('strong','',powers[f][0]+'　Lv.'+m.level+'　♡ '+m.bond),el('span','',m.skill),
    el('small','',m.level>=2?spells[i][3]:powers[f][2]),
    el('small','',m.awake?'きずなの わざで かげの まもりを １つ はずせるよ！':m.level===3?'なかよし ２で きずなの わざ！':'あと '+((m.level===1?2:4)-m.n)+' かい いっしょに クリアで レベルアップ！'));
   field.replaceChildren(image('ch-'+f+'-casual','prize1428'),card);
  };
  const ready=team.filter(f=>HMLife.available(hmState(),f));
  for(const f of ready)side.append(btn(powers[f][0]+'　Lv.'+mastery(f).level,()=>show(f)));
  side.append(el('small','','１・５・10かい クリアで ランクアップ。ほしぞらの ボスで さいこうランク！'));
  if(ready.length)show(ready[0]);else field.append(el('p','chest1428','おはなしで なかまに であおう！'));
  ui.body.replaceChildren(field,side);
 }
 const bosses=[
  ['あわに かくれた みずの かげ','あわを ぜんぶ わろう！','en-water-shadow','いずみを およげるよ！'],
  ['ぶんしんした ほのおの かげ','ほんものは ハートが あるよ。','en-lantern-shadow678','みんなの みちを てらすね！'],
  ['つたの よろいの もりの かげ','うえの はっぱと おなじ つたを ほどこう。','en-tree-shadow679','つぼみが ひらいたよ！'],
  ['まぼろしの ゆめの かげ','かがみに うつると みぎと ひだりが はんたい！','en-dream-shadow679','これで いいゆめが みられるよ！'],
  ['けっかいの ほしの かげ','ほしを ２つ たして ひかりの かずに しよう。','en-star-shadow680','ほしが また かがやくよ！']
 ];
 function seal(id,seed,picks=[],grade=s.grade){
  // Scale the values, keeping saved star indices and all valid pairs intact.
  const unit=Number(grade)===3?115:Number(grade)===2?12:1;
  const i=ids.indexOf(id),j=picks.length,k=seed%3;
  const target=[5,6,7][k],mirror=['←','↑','→'];
  const rows=[
   [['◯','◯','◯'],3,'あわ のこり '+(3-j)+'こ',v=>!picks.includes(v)],
   [Array.from({length:3},(_,v)=>v===k?'♥':'♦'),1,'♥ を さがしてね',v=>v===k],
   [['🍃','🍂','🍀'],3,['🍃','🍂','🍀'][(seed+2*j)%3]+' の つた',v=>v===(seed+2*j)%3],
   [mirror,2,mirror[(seed+j*2)%3]+' の かがみうつしは？',v=>v===2-(seed+j*2)%3],
   [[1,2,3,4].map(v=>String(v*unit)),2,(j?(picks[0]+1)*unit:'？')+' ＋ ？ ＝ '+target*unit,v=>j?v!==picks[0]&&picks[0]+v+2===target:v+1!==target/2&&target-v-1<=4]
  ];
  const [labels,total,hint,accept]=rows[i];
  return {labels,total,hint,accept,open:j>=total};
 }
 // No new math attempts or wallet writes during this phase.
 function starQuestion(ui,id,q,seed,saveSolved,continueBattle){
  const G=HMAdventureGrade1435,guide=G.guide(q);
  const field=scene(id),side=el('div','questSide1428'),feedback=el('p','');
  const choices=el('div','answers1435');
  field.append(image(bosses[ids.indexOf(id)][2],'foe1429'));
  const title=el('strong','',q.text);
  const live=()=>ui.alive()&&title.isConnected&&String(s.grade)===q.grade1435;
  feedback.setAttribute('role','status');
  let solved=false;
  const listen=btn('よみあげ',()=>{if(live())G.say(feedback.textContent||guide.prompt)});
  const hint=btn('ヒント',()=>{if(live()&&!solved)feedback.textContent=guide.hint});
  for(const n of G.choices(q,seed)){
   choices.append(btn(String(n),()=>{
    if(!live()||solved)return;
    if(n!==Number(q.answer)){feedback.textContent='もういちど！ '+guide.hint;return}
    if(!saveSolved()){ui.notice.textContent=retry;return}
    solved=true;ui.notice.textContent='';
    title.textContent=q.text.replace('?',q.answer);
    feedback.textContent='せいかい！ '+guide.why;
    hint.remove();
    const next=btn('まもりを とく ›',()=>{if(live()&&solved){solved=false;continueBattle()}});
    choices.replaceChildren(next);next.focus();
   },'choice1435'));
  }
  side.append(el('small','','ほしの まほうを ためよう'),title,choices,feedback,hint,listen);
  ui.body.replaceChildren(field,side);
 }
 function guard(ui,id,seed,get,put,finish,ally,explanation){
  const def=bosses[ids.indexOf(id)],field=scene(id),side=el('div','questSide1428');
  ui.body.replaceChildren(field,side);
  function draw(){
   const before=get(),picks=before.picks||[],rule=seal(id,seed,picks);
   if(rule.open){finish();return}
   const controls=el('div','wards1429 '+id+'Ward1429'),enemy=image(def[2],'foe1429');
   field.replaceChildren(enemy,controls);
   const text=el('strong','',rule.hint);
   side.replaceChildren(el('strong','',def[0]),el('p','',def[1]),text,el('small','','まもり '+picks.length+' / '+rule.total));
   if(id==='star')side.append(btn('よみあげ',()=>{
    if(ui.alive()&&before===get())HMAdventureGrade1435.say(text.textContent.replaceAll('？','しかく'));
   }));
   if(explanation&&!picks.length){
    const review=btn('ときかた',()=>{
     if(!ui.alive()||before!==get())return;
     review.textContent=explanation;
     HMAdventureGrade1435.say(explanation);
    });
    side.append(review);
   }
   function choose(v,auto=false){
    if(!ui.alive()||before!==get())return;
    if(!rule.accept(v)){
     text.textContent=id==='star'&&picks.length?'ひかりの かずから '+rule.labels[picks[0]]+'を ひこう。'+rule.hint:'もういちど！ '+rule.hint;
     return;
    }
    const state={...before,picks:[...picks,v],assisted:before.assisted||auto};
    if(!put(state)){ui.notice.textContent=retry;return}
    ui.notice.textContent='';draw();
   }
   rule.labels.forEach((label,v)=>{
    const b=btn(label,()=>choose(v),'seal1429');
    if(id==='pond'){b.setAttribute('aria-label',(v+1)+'ばんの あわ');if(picks.includes(v))b.style.visibility='hidden'}
    if(id==='lantern')b.prepend(image(def[2],'clone1429'));
    if(id==='star'&&picks.includes(v))b.disabled=true;
    if(id==='tree'&&picks.includes(v))b.disabled=true;
    controls.append(b);
   });
   if(ally&&mastery(ally).awake&&!before.assisted)side.append(btn('✦ '+mastery(ally).skill,()=>choose(rule.labels.findIndex((_,v)=>rule.accept(v)),true)));
  }
  draw();
 }
 function decorate(dialog,id,f){
  if(!team.includes(f))return;
  const i=team.indexOf(f),m=mastery(f),def=bosses[ids.indexOf(id)];
  const fx=el('div','magic1429 '+f+'Fx1429');
  fx.setAttribute('aria-hidden','true');fx.style.setProperty('--tint',powers[f][3]);
  for(let j=0;j<12;j++){
   const spark=el('span','',spells[i][4]);spark.style.setProperty('--ray',j*30+'deg');spark.style.setProperty('--wait',(j%4)*100+'ms');fx.append(spark);
  }
  fx.append(el('b','spirit1429',places[ids.indexOf(id)][6]+'♪'));dialog.append(fx);
  const caption=dialog.querySelector('.triumph1394');
  caption.querySelector('strong').textContent=m.skill+'！';
  caption.querySelector('small').textContent+='　'+def[3];
 }
 function bonus(f,x){
  return Number(f==='flare'&&x.fire||f==='stella'&&(x.combo%2===1||x.combo>0&&mastery(f).level>=2));
 }
 function wrong(f,x){
  const shield=f==='aqua'&&x.ward;
  return {...x,ward:shield&&mastery(f).level>=2&&!x.shielded,shielded:true,errors:x.errors+1,combo:shield?x.combo:0,heal:f==='flora'&&x.combo?x.combo:x.heal};
 }
 function hit(f,x){
  const combo=x.combo+1;
  return {...x,combo,best:Math.max(x.best,combo),fire:f==='flare'&&mastery(f).level>=2&&!x.struck,struck:true,heal:0};
 }
 const book=()=>s.quest1428||{};
 function award(a){
  const {id,friend}=a.run,x=a.simple338?.quest;
  if(!x||!done(id,x))return;
  const p=book(),old=p.ratings?.[id],stars=1+Number(x.best>=2||!x.errors)+Number(!x.errors);
  const ratings={...p.ratings,[id]:{stars:Math.max(old?.stars||0,stars),combo:Math.max(old?.combo||0,x.best),friend}};
  const before=mastery(friend,p);
  const training={...p.training,[friend]:(p.training?.[friend]||0)+1};
  s.quest1428={...p,ratings,training,last:{id,stars,combo:x.best,levelUp:mastery(friend,{training}).level>before.level,rankUp:rank({...p,training}).i>rank(p).i}};
 }
 function daily(unlocked,d){
  return unlocked.length?unlocked[d%unlocked.length]:null;
 }
 const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const image=(name,cls)=>Object.assign(el('img',cls),{src:'assets/'+name+(name.endsWith('.png')?'':'.webp'),alt:'',draggable:false});
 function btn(label,fn,cls=''){
  const who=s,b=el('button',cls,label);b.type='button';
  b.onclick=()=>{if(who===s&&b.isConnected&&!b.disabled&&!document.hidden&&matchMedia('(orientation: landscape)').matches)fn(b)};
  return b;
 }
 function layer(title,back){
  const root=el('section','trail1428'),bar=el('header'),body=el('div','atlas1428'),notice=el('span','note1428');
  const owner=s,old=[...app.children].filter(c=>!c.inert);
  const close=()=>{root.remove();old.forEach(c=>c.inert=false)};
  const alive=()=>owner===s&&root.isConnected;
  const exit=btn('‹ もどる',()=>back(close));
  bar.append(exit,el('strong','',title),notice);notice.setAttribute('role','status');
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',title);
  root.append(bar,body);old.forEach(c=>c.inert=true);app.append(root);exit.focus();
  root.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')exit.click()};
  return {root,body,close,alive,notice,bar};
 }
 // One full landscape frame; no change to the battle save or the award transaction.
 function showArt(ui,id,label,proceed,liveScene){
  if(!ui.alive()||ui.root.querySelector('.art1443'))return;
  const previous=document.activeElement,keys=ui.root.onkeydown;
  let active=true;
  const next=btn('',dismiss,'art1443'),pic=liveScene||el('img','picture1443');
  function dismiss(){
   if(!active||!ui.alive())return;
   active=false;next.remove();ui.bar.inert=ui.body.inert=false;
   ui.root.onkeydown=keys;
   if(previous?.isConnected)previous.focus();else ui.bar.children[0].focus();
   proceed?.();
  }
  next.setAttribute("aria-label",label+" つぎへ");
  if(!liveScene){pic.alt=label;pic.draggable=false;}
  if(!liveScene)pic.onerror=dismiss;
  next.append(pic,el('span','next1443','つぎへ ›'));
  if(proceed&&!liveScene)next.append(el('span','next1443 name1443',label));
  ui.bar.inert=ui.body.inert=true;
  ui.root.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')next.click()};
  ui.root.append(next);next.focus();
  if(!liveScene)pic.src='assets/cg-quest'+(id==='shadow'||id==='aqua'?'1443':'1470')+'-'+id+'.png';
 }
 function scene(id,after=false){
  const place=places[ids.indexOf(id)],field=el('div','field1428');
  field.style.backgroundImage='url("'+HMAssets.scene(place[after?5:4])+'")';
  if(after)field.classList.add('clear1428');
  return field;
 }
 function change(a,x){
  if(a!==hmAdventureRun||a.owner!==s||a.run.phase!=='cast'||s.hmAdventure685?.run?.id!==a.run.id)return false;
  const z={...a.simple338,quest:x};
  if(!commitFields1399({hmAdventure685:{...s.hmAdventure685,simple338:JSON.parse(JSON.stringify(z))}}))return false;
  a.simple338.quest=x;return true;
 }
 const retry='ほぞん できなかったよ。もういちど おしてね。';
 function puzzle(id,x,keep,back,next){
  const place=places[ids.indexOf(id)],ui=layer(place[0],back),field=scene(id),side=el('div','questSide1428'),grid=el('div','game1428 '+id+'1428');
  const order=rule(id,x),msg=el('strong','',place[2]),tip=el('p'),progress=el('progress');
  progress.max=order.length;progress.setAttribute('aria-label','できた かず');
  field.append(grid);side.append(msg,progress,tip);ui.body.append(field,side);
  let playing=false;
  function pick(j){
   if(playing||!ui.alive())return;
   const y=step(id,x,j),bad=y.errors!==x.errors;
   if(!keep(y)){ui.notice.textContent=retry;return}
   ui.notice.textContent=bad?'もういちど やってみよう！':'';
   x=y;draw();
  }
  function flash(){
   if(playing||done(id,x))return;
   playing=true;let i=0;
   const buttons=[...grid.children];buttons.forEach(b=>b.disabled=true);
   tip.textContent='よく みてね。';
   const show=()=>{
    if(!ui.alive())return;
    if(document.hidden||!matchMedia('(orientation: landscape)').matches){playing=false;draw();tip.textContent='もういちど みる を おしてね。';return}
    buttons.forEach(b=>b.classList.remove('glow1428'));
    if(i===order.length*2){playing=false;draw();return}
    if(i%2===0)buttons[order[i/2]].classList.add('glow1428');
    i++;setTimeout(show,i%2?720:260);
   };
   setTimeout(show,400);
  }
  function draw(){
   const end=done(id,x);
   grid.replaceChildren();progress.value=x.i;
   tip.textContent=x.i+' / '+order.length;
   for(const b of side.querySelectorAll('button'))b.remove();
   if(end){
    field.classList.add('clear1428');field.style.backgroundImage='url("'+HMAssets.scene(place[5])+'")';
    msg.textContent=place[3];
    side.append(btn('つぎへ ›',()=>{ui.close();next()}));
   }
   if(id==='pond'){
    grid.append(el('span','','💧'));
    order.forEach((v,j)=>{
     const b=btn('➜',()=>pick(j));b.disabled=end;
     const turn=(x.turns[j]-v+4)%4;
     b.style.transform='rotate('+90*turn+'deg)';b.setAttribute('aria-label',(j+1)+'ばんの くだ '+['みぎ','した','ひだり','うえ'][turn]);
     if(!turn)b.className='lit1428';grid.append(b);
    });
    grid.append(el('span','',end?'🌸':'🌱'));if(!end)tip.textContent='やじるしを ぜんぶ みぎへ →';
   }else if(id==='tree'){
    grid.append(el('strong','sprout1428',['🟤','🌱','🌿','🪴','🌷','🌸🌼🌷'][x.i]));
    const names=['たね','みず','ひかり','まほう'];
    if(!end)tip.textContent='つぎは '+names[order[x.i]]+' を ちょうだい！';
    names.forEach((n,i)=>{const b=btn(['🌰','💧','☀️','🪄'][i]+n,()=>pick(i));b.disabled=end;grid.append(b)});
   }else if(id==='dream'){
    ['🌙','💎','⭐','🩷'].forEach((icon,j)=>{const b=btn(icon,()=>pick(j));b.disabled=end;grid.append(b)});
    if(!end)side.append(btn('もういちど みる',flash));
   }else{
    const pts=[[50,14],[85,40],[72,82],[28,82],[15,40]];
    if(id==='star'){
     const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
     svg.setAttribute('viewBox','0 0 100 100');
     const line=document.createElementNS(svg.namespaceURI,'polyline');
     line.setAttribute('points',order.slice(0,x.i).concat(end?[order[0]]:[]).map(j=>pts[j].join(',')).join(' '));
     line.setAttribute('fill','none');line.setAttribute('stroke','#fff6a7');line.setAttribute('stroke-width','2');svg.append(line);grid.append(svg);
    }
    for(let j=0;j<5;j++){
     const n=order.indexOf(j)+1,b=btn((id==='star'?'★':'🏮')+n,()=>pick(j));
     if(id==='star'){b.style.left=pts[j][0]+'%';b.style.top=pts[j][1]+'%'}
     if(n<=x.i){b.className='lit1428';b.disabled=true}
     grid.append(b);
    }
    if(!end)tip.textContent='つぎは '+(x.i+1)+' ばん';
   }
  }
  draw();if(id==='dream'&&!x.i)flash();
 }
 function battleGame(a){
  const id=a.run.id;
  puzzle(id,a.simple338.quest||init(),x=>change(a,x),close=>{close();hmAdventureHub()},()=>{
   if(a===hmAdventureRun&&s===a.owner)hmAdventureRender('まほうの じゅんびが できたよ！');
  });
 }
 function atlas(){
  const ui=layer('クリスタリアの ちず',close=>close()),n=hmState(),cleared=n.adventure.cleared,all=ids.every(k=>cleared.includes(k));
  const open=ids.filter(id=>HMAdventure.available(n,id)&&!HMAdventureData.some(d=>ids.indexOf(d.id)<ids.indexOf(id)&&HMAdventure.available(n,d.id)&&!cleared.includes(d.id)));
  const d=day(),task=daily(cleared,d);
  const saveBook=patch=>{const ok=commitFields1399({quest1428:{...book(),...patch}});if(!ok)ui.notice.textContent=retry;return ok};
  function go(id){
   if(!open.includes(id))return;
   ui.close();hmAdventureStart(id);
  }
  function world(){
   const field=scene('tree'),side=el('div','questSide1428'),p=book();
   field.classList.add('world1428');
   const nodes=[[18,68],[32,26],[50,60],[69,25],[83,68]];
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),line=document.createElementNS(svg.namespaceURI,'polyline');
   svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
   line.setAttribute('points',nodes.map(pt=>pt.join(',')).join(' '));line.setAttribute('stroke','#fff0a7');line.setAttribute('stroke-width','1.4');line.setAttribute('stroke-dasharray','2 2');line.setAttribute('fill','none');svg.append(line);field.append(svg);
   ids.forEach((id,i)=>{
    const b=btn((open.includes(id)?places[i][6]:'🔒')+' '+['いずみ','あかり','おはな','ゆめ','ほし'][i]+(cleared.includes(id)?' ✓':''),()=>visit(id),'pin1428');
    if(open.includes(id)){
     const portrait=image('ch-'+HMAdventure.find(id).friend+'-casual','face1428');
     const frame=el('span','portrait1428');frame.append(portrait);b.prepend(frame);
     if(cleared.includes(id))b.classList.add('restored1428');
    }
    b.style.left=nodes[i][0]+'%';b.style.top=nodes[i][1]+'%';b.disabled=!open.includes(id);field.append(b);
   });
   const saved=window.hmSavedAdventure1299?.();
   if(saved&&open.includes(saved))side.append(btn('▶ ぼうけんの つづき',()=>go(saved)));
   side.append(el('strong','','たすけた ばしょ　'+cleared.length+' / 5'),el('small','','おはなしを よむと みちが ひらくよ。'));
   side.append(btn('なかまの まほう',()=>roster(ui,world)),btn('せいれい ずかん',spirits));
   if(task)side.append(btn((p.today===d?'✓ ':'')+'きょうの おてつだい '+places[ids.indexOf(task)][6],()=>mission(false)));
   if(p.chests?.length===5){
    const secret=btn('✦ ひみつの にわ',()=>{
     const garden=scene('lantern',true),menu=el('div','questSide1428');
     garden.append(image('accessory-lantern','prize1428'));
     menu.append(el('strong','','せいれいの にわ'),el('p','','５にんで ともした あかりだよ。もようがえで かざってね！'),btn('ちずへ',world));
     ui.body.replaceChildren(garden,menu);
    },'pin1428');secret.style.left='50%';secret.style.top='88%';field.append(secret);
   }
   if(all)side.append(btn('✦ ひみつの ほしぞら',()=>mission(true)));
   ui.body.replaceChildren(field,side);
  }
  function visit(id){
   const i=ids.indexOf(id),p=places[i],restored=cleared.includes(id),field=scene(id,restored),side=el('div','questSide1428'),r=book().ratings?.[id];
   const count=book().chests?.length||0;
   side.append(btn('‹ ちずへ',world),el('strong','',p[0]),el('span','',r?'★'.repeat(r.stars)+'　さいこう '+r.combo+' コンボ':'まちがえずに クリアで ★★★！'),
    btn(window.hmSavedAdventure1299?.()===id?'つづきから':restored?'もういちど あそぶ':'ぼうけんへ ›',()=>go(id)));
   if(restored){
    field.append(el('div','bloom1428',p[6]+' ✦ '+p[6]));
    const found=book().chests?.includes(id);
    if(!found){
     const b=btn('✧',()=>{
      if(book().chests?.includes(id))return;
      const chests=[...(book().chests||[]),id];
      if(saveBook({chests})){visit(id);ui.notice.textContent=chests.length===5?'おへやに ほしあかりの ランプ！':p[1]+'に であった！'}
     },'secret1428');
     b.style.left=[20,66,40,75,32][i]+'%';b.style.top=[32,54,70,25,38][i]+'%';field.append(b);
    }else field.append(el('strong','chest1428','🎁 '+p[1]));
    side.append(el('small','',found?'たからばこ '+count+' / 5':'えの なかの きらめきを さがそう！'));
   }
   ui.body.replaceChildren(field,side);
  }
  function spirits(){
   const side=el('div','questSide1428'),field=scene('dream',true),p=book();
   side.append(btn('‹ ちずへ',world));
   ids.forEach((id,i)=>{
    const a=places[i],known=p.chests?.includes(id);
    const b=btn(known?a[6]+' '+a[1]:'？ '+a[0],()=>field.replaceChildren(el('strong','spirit1428',a[6]),el('p','chest1428',a[7])));
    b.disabled=!known;side.append(b);
   });
   field.append(el('p','chest1428','たからばこを ５つ みつけると おへやに ランプ！'));
   ui.body.replaceChildren(field,side);
  }
  // The secret night sky is a bonus episode. It does not change chapter flags.
  function finale(run,display){
   const order=team.map((_,j)=>(j*2+run.day)%5);
   const round=run.round||0;
   function store(patch,extra={}){
    if(!ui.alive()||book().secret!==run)return false;
    const next={...run,...patch};
    if(!commitFields1399({quest1428:{...book(),secret:next,...extra}})){ui.notice.textContent=retry;return false}
    ui.notice.textContent='';display(next);return true;
   }
   const sky=scene('star',round===5),side=el('div','questSide1428');
   side.append(btn('‹ ちずへ',world));
   const cards=el('div','team1429');
   order.forEach((v,j)=>{
    const portrait=image('ch-'+team[v]+'-casual',j<round?'ready1429':'');
    portrait.alt=powers[team[v]][0];cards.append(portrait);
   });
   if(round===5){
    sky.append(image('ch-ribbon-magic','prize1428'),cards);
    side.append(el('strong','','５つの まほうが そろった！'),el('p','','リボン「みんなの ひかりを、わたしの ハートで つなぐよ！」'),
     btn('♥ みんなで はなつ！',()=>{if(store({celebrated:true},{crowned:true})){showArt(ui,'dawn','みんなの ひかりで ほしぞらが もどった！');if(typeof HMAudio!=='undefined')HMAudio.play('victory');if(typeof speak==='function'&&s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)speak('やったね！ほしぞらにえがおがもどったよ！','ミティ')}}));
   }else{
    const v=order[round],id=ids[v],friend=team[v],hints=[
     'からからの くもに みずを とどけて！','こおった くもを ほのおで とかして！','しおれた つぼみに はなの まほうを！','まぼろしを つきの かがみに うつして！','ほしの みちを つないで！'
    ];
    if(run.helper===friend){
     const duel=layer('ほしぞらの かげ　'+(round+1)+' / 5',close=>{if(store({helper:null}))close();else duel.notice.textContent=retry});
     let saved=run,progress=run.barrier;
     const seed=run.day+round;
     const q=HMAdventureGrade1435.make(s.grade,round%2===1||round===4,seed);
     const start=()=>guard(duel,id,seed,()=>progress,x=>{
      const ended=seal(id,run.day+round,x.picks).open;
      const next=ended?{...saved,round:round+1,helper:null,barrier:null}:{...saved,barrier:x};
      if(book().secret!==saved||!commitFields1399({quest1428:{...book(),secret:next}}))return false;
      progress=x;run=saved=next;return true;
     },()=>{duel.close();display(run)},friend);
     if(q&&!progress.solved1435&&!progress.picks.length){
      starQuestion(duel,id,q,seed,()=>{
       const barrier={...progress,solved1435:true},next={...saved,barrier};
       if(book().secret!==saved||!commitFields1399({quest1428:{...book(),secret:next}}))return false;
       progress=barrier;run=saved=next;return true;
      },start);
     }else start();
     return;
    }
    const shadow=image('en-star-shadow680','eclipse1429');
    shadow.style.opacity=1-round*.12;
    sky.append(shadow,cards,el('strong','sealBar1429','★'.repeat(round)+'☆'.repeat(5-round)));
    const prompt=el('strong','',hints[v]);
    side.append(el('small','','ほしぞらの かげ　のこり '+(5-round)),prompt);
    const choices=el('div','call1429');
    team.forEach((f,j)=>{
     const b=btn(places[j][6]+' '+powers[f][0],()=>{
      if(f!==friend){prompt.textContent=places[v][6]+' '+hints[v];return}
      store({helper:friend,barrier:run.barrier||{picks:[]}});
     });
     b.disabled=order.slice(0,round).includes(j);choices.append(b);
    });
    side.append(choices);
   }
   ui.body.replaceChildren(sky,side);
   if(!round&&!run.barrier)showArt(ui,'shadow','ほしぞらの かげが あらわれた！');
  }
  function mission(special){
   const key=special?'secret':'errand',path=special?ids:[task];
   let run=book()[key];
   if(!run||(!special&&(run.day!==d||run.id!==task)))run={day:d,id:task,stage:0,state:init(d+(special?3:1))};
   const display=()=>{
    if(run.stage===path.length){
     if(special&&!run.celebrated){finale(run,next=>{run=next;display()});return}
     const side=el('div','questSide1428'),field=scene('star',true);
     field.append(image(special?'dress644-1':'ribbon-magic-cheer','prize1428'));
     side.append(el('strong','',special?'ほしぞらの おくりもの':'おてつだい ありがとう！'),el('p','',special?'きせかえに はなあかりの ドレス！':'おてつだい スタンプ　'+book().stamps+' こ'),btn('ちずへ',world));
     if(special){
      const glitter=el('div','prize1429');glitter.setAttribute('aria-hidden','true');
      for(let j=0;j<18;j++){
       const spark=el('i','',j%3?'✦':'♥');
       spark.style.setProperty('--x',(j%2?68:2)+(j*7%24)+'%');
       spark.style.setProperty('--y',5+j*17%60+'%');spark.style.setProperty('--tone',powers[team[j%5]][3]);
       spark.style.setProperty('--wait',-j*.15+'s');glitter.append(spark);
      }
      field.append(glitter);
      const party=el('div','team1429');
      for(const f of team)party.append(image('ch-'+f+'-casual','ready1429'));
      field.append(party);side.prepend(el('strong','','✦ ハートの ゆうしゃ ✦'),el('p','','ミティ「やったね！ ほしぞらに えがおが もどったよ！」'));
     }
     if(special)side.append(btn('えを みる',()=>showArt(ui,'dawn','みんなの ひかり')),btn('もういちど あそぶ',()=>{if(saveBook({secret:null}))mission(true)}));
     ui.body.replaceChildren(field,side);return;
    }
    const id=path[run.stage],p=places[ids.indexOf(id)],field=scene(id),side=el('div','questSide1428');
    field.append(el('strong','spirit1428',p[6]));
    const requests=['いずみの みずで、ほしの かけらを あらおう。','ランタンに ひを ともして、かけらを さがそう。','かけらを つつむ はなを さかせよう。','ゆめの みちを おぼえて そらへ はこぼう。','かけらを つないで ほしぞらを もどそう！'];
    side.append(btn('‹ ちずへ',world),el('strong','',special?'ほしの かけら　'+run.stage+' / 5':p[1]+'の おねがい'),el('p','',special?requests[run.stage]:p[2]));
    side.append(btn('たすけに いく ›',()=>puzzle(id,run.state,x=>{
     const end=done(id,x),stage=run.stage+Number(end),next={...run,stage,state:end?init(run.day+stage+3):x};
     const data={...book(),[key]:next},patch={quest1428:data};
     if(stage===path.length){
      if(special)patch.hmDressOwned644=[...new Set([...HMDress644.read(s.hmDressOwned644),9])];
      else if(data.today!==d){data.today=d;data.stamps=(data.stamps||0)+1}
     }
     if(!commitFields1399(patch))return false;run=next;return true;
    },close=>{close();display()},display)));
    ui.body.replaceChildren(field,side);
   };
   display();
  }
  world();
 }
 function state(a){return a.simple338.quest||init()}
 function plus(a){return bonus(a.run.friend,state(a))}
 function resolve(a){a.simple338.quest=hit(a.run.friend,state(a))}
 function restore(z){
  const x=z?.quest;
  if(!x||!Array.isArray(x.turns)||x.turns.length!==5||x.turns.some(t=>!Number.isInteger(t)||t<0||t>3)||
    !['seed','i','errors','best','combo','heal'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0)||x.i>5)return {};
  return {quest:{...x,turns:x.turns.slice()}};
 }
 function badge(a){
  const panel=app.querySelector('.combat708'),bar=panel?.querySelector('.combatHead708'),z=a.simple338;
  if(!bar||!z)return;
  const x=state(a),friend=a.run.friend,[name,spell,desc,color]=powers[friend];
  bar.querySelector('.bond1428')?.remove();
  const meter=btn('♥ '+(6-z.hp)+' / 6　'+x.combo+' コンボ　'+name+' ✦',()=>{
   const ui=layer('ふたりの まほう',close=>close()),field=scene(a.run.id),side=el('div','questSide1428');
   field.append(image('ch-'+friend+'-casual','prize1428'));
   side.append(el('strong','',name+'　'+spell),el('p','',mastery(friend).level>=2?spells[team.indexOf(friend)][3]:desc),el('p','','ハートが ６こで がったいわざ！'));
   if(friend==='flora'&&x.heal&&!x.healed)side.append(btn('コンボを もどす',()=>{
    if(!change(a,{...x,combo:x.heal,heal:0,healed:mastery(friend).level<2||!!x.healedOnce,healedOnce:true})){ui.notice.textContent=retry;return}
    ui.close();badge(a);
   }));
   if(friend==='luna'){
    const c=Number(z.q.answer),choices=[c,c===999?998:c+1];
    if(c%2)choices.reverse();
    side.append(el('strong','',z.q.text));
    if(mastery(friend).level>=2)side.append(el('small','','こたえの いちの くらいは '+c%10+' だよ。'));
    for(const v of choices)side.append(btn(String(v),()=>{ui.close();$('answer338').value=String(v);answer338()}));
   }
   ui.body.append(field,side);
  },'bond1428');
  meter.style.setProperty('--light',color);meter.style.setProperty('--fill',((6-z.hp)/6*100)+'%');bar.append(meter);
  const enemy=panel.querySelector('.battle338art > .waterShadow442,.battle338art > .shadowArt326,.battle338art > svg');
  if(enemy){
   enemy.alt=z.hp<=2?'ひかりに つつまれた かげ':z.hp<=4?'びっくりした かげ':'くらい かげ';
   enemy.parentNode.querySelector('.mood1428')?.remove();
   if(z.hp<6)enemy.parentNode.append(el('span','mood1428',z.hp<=2?'♡ ほっと したよ':z.hp<=4?'！ あったかい…':'？ ひかりだ！'));
   enemy.classList.toggle('soft1428',z.hp<=3);enemy.classList.toggle('faint1428',z.hp===1)}
  const note=panel.querySelector('.battleReward920'),pet=!z.used&&careLevel518()>=3?1:0;
  const damage=hard=>z.hp-HMBattle338.hit(z.hp,{...z.q,damage:hard?3:1},z.q.answer,pet+plus(a));
  if(note)note.textContent='つぎの せいかいで ジュエル '+HMBattleReward732.jewels(z.hp,z.hp-damage(z.hard),z.q.damage,pet)+'こ';
  const modes=panel.querySelectorAll('.battle338modes button');
  [...modes].forEach((b,i)=>{b.replaceChildren(document.createTextNode(i?'チャレンジ':'やさしい'),el('br'),document.createTextNode('ひかり '+damage(!!i)+'こ'))});
  const guide=panel.querySelector('.battleGuide568');
  if(guide)guide.textContent=damage(z.hard)===z.hp?'つぎは がったいわざ！':plus(a)?spell+' ＋１':name+'の まほうは ♥ を おしてね';
 }
 function battle(a){
  if(a.run.phase==='choose'){
   for(const b of app.querySelectorAll('button[onclick^="hmAdventureChoose"]')){
    const f=b.getAttribute('onclick').split("'")[1];
    if(powers[f]&&!b.querySelector('.skill1428'))b.append(el('small','skill1428',powers[f][1]));
   }
  }
  if(a.run.phase!=='cast'||!a.simple338)return;
  if(!done(a.run.id,state(a))&&a.simple338.hp===6){battleGame(a);return}
  badge(a);
 }
 function install(){
  const chapter=hmChapters;
  hmChapters=function(...args){
   const result=chapter.apply(this,args),side=app.querySelector('.heartStory766 .storySide734');
   if(side&&!side.querySelector('.mapButton1428'))side.prepend(btn('✦ ぼうけんの ちず',atlas,'mapButton1428'));
   return result;
  };
  const G=HMAdventureGrade1435,priorQuestion=HMBattle338.question;
  HMBattle338.question=function(hard,seed){
   return G.make(s.grade,hard,seed,hmAdventureRun?.simple338?.q?.text)||priorQuestion(hard,seed);
  };
  function refreshGrade(){
   const a=hmAdventureRun,z=a?.simple338;
   if(a?.owner!==s||!z||a.run.phase!=='cast')return false;
   const grade=String(s.grade);
   if(z.q.grade1435===grade||(!z.q.grade1435&&!['1','2','3'].includes(grade)))return false;
   z.q=HMBattle338.question(z.hard,Math.floor(Math.random()*90));
   delete z.review1435;
   return true;
  }
  const render=hmAdventureRender;
  hmAdventureRender=function(...args){
   refreshGrade();
   const result=render.apply(this,args),a=hmAdventureRun;
   if(a?.owner===s&&!app.querySelector('.trail1428'))battle(a);
   return result;
  };
  const answer=answer338;
  answer338=function(...args){
   const a=hmAdventureRun,z=a?.simple338,b=app.querySelector('.battle338');
   if(app.querySelector('.trail1428'))return;
   if(a?.owner!==s||!z||a.run.phase!=='cast'||!b||b.hidden)return answer.apply(this,args);
   if(refreshGrade()){hmAdventureRender();return}
   const q=z.q,raw=$('answer338')?.value.normalize('NFKC').trim();
   if(!/^\d{1,3}$/.test(raw||''))return answer.apply(this,args);
   const x=state(a),friend=a.run.friend;
   if(+raw!==+q.answer){
    const ret=answer.apply(this,args);
    if(hmAdventureRun===a&&q===z.q){
     const ok=change(a,wrong(friend,x));
     if(!ok)$('status338').textContent=retry;
     else if(friend==='aqua'&&x.ward)$('status338').textContent='しずくの まもり！ もういちど とこう。';
     else if(friend==='flora'&&x.combo&&!x.healed)$('status338').textContent='♥ を おして コンボを もどせるよ！';
     badge(a);
    }
    return ret;
   }
   const pet=!z.used&&careLevel518()>=3?1:0;
   if(HMBattle338.hit(z.hp,q,q.answer,pet+plus(a))>0){
    const hp=z.hp,extra=plus(a),result=answer.apply(this,args);
    if(hmAdventureRun===a&&z.hp<hp&&extra){
     const stage=app.querySelector('.combat708 .battle338art');
     if(stage){
      const trail=el('div','pairFx1428',friend==='stella'?'★　★':'🔥');
      trail.setAttribute('aria-hidden','true');stage.append(trail);
      setTimeout(()=>trail.remove(),1050);
     }
    }
    return result;
   }
   const [name]=powers[friend],color=powers[friend][3],ui=layer('かげの まもり',close=>{if(typeof stopStoryVoice611==='function')stopStoryVoice611();close()});
   const id=a.run.id;
   let barrier=x.barrier||{picks:[]};
   guard(ui,id,x.seed,()=>barrier,v=>{
    if(!change(a,{...state(a),barrier:v}))return false;
    barrier=v;return true;
   },duo,friend,HMAdventureGrade1435.guide(q)?.why);
   function duo(){
    const field=scene(id,true),side=el('div','questSide1428'),tech=mastery(friend);
    const lines=duet(friend,tech.awake),intro=lines.slice(0,2);
    const live=()=>a===hmAdventureRun&&a.owner===s&&q===z.q&&b.isConnected&&ui.alive();
    const captions=intro.map(([who,text])=>el('p','duetCaption1441',who+'「'+text+'」'));
    const art=duoArt(friend,hmState().completed);
    const ribbon=image('ch-ribbon-magic','duo1428'),partner=image(art.portrait,'duo1428');
    ui.bar.children[1].textContent=tech.skill;
    field.style.setProperty('--partner',color);
    field.append(ribbon,partner,el('span','heart1428','♥'));
    let finished=false,casting=false,reading=false,epoch=0;
    const enabled=()=>s.voiceEnabled1107!==false&&typeof hmSpeakLines1015==='function';
    function highlight(i){
     captions.forEach((p,j)=>p.classList.toggle('speaking1441',j===i));
     partner.classList.toggle('speaking1441',i===0);
     ribbon.classList.toggle('speaking1441',i===1);
    }
    function listen(){
     if(!live()||casting||!enabled())return;
     const ticket=++epoch;
     reading=true;
     const started=hmSpeakLines1015(intro,null,{
      line(i){if(ticket===epoch&&live())highlight(i)},
      done(){
       if(ticket!==epoch||!live())return;
       reading=false;highlight(-1);
       if(casting)release();
      }
     });
     if(!started)reading=false;
    }
    function finish(){
     if(finished||!live()||document.hidden||!matchMedia('(orientation: landscape)').matches)return;
     finished=true;epoch++;
     if(typeof stopStoryVoice611==='function')stopStoryVoice611();
     ui.close();$('answer338').value=raw;answer.apply(this,args);
    }
    function release(){
     if(finished||!live())return;
     const ticket=++epoch;
     highlight(-1);field.classList.add('casting1441');
     const ring=el('div','ring1441');ring.setAttribute('aria-hidden','true');
     for(let j=0;j<16;j++){
      const spark=el('i','',j%2?'♥':spells[team.indexOf(friend)][4]);
      spark.style.setProperty('--ray',j*22.5+'deg');ring.append(spark);
     }
     field.append(ring,el('strong','skill1441',lines[2][1]));
     showArt(ui,friend,lines[2][1],finish,art.useCG?null:field);
     const complete=()=>{if(ticket===epoch&&!ui.root.querySelector('.art1443'))finish()};
     if(s.storyAutoVoice611!==false&&enabled()&&hmSpeakLines1015([lines[2]],null,{done:complete})){setTimeout(complete,4500);return}
     setTimeout(complete,1450);
    }
    const replay=btn('🔊 もういちど きく',listen);
    replay.disabled=!enabled();
    const cast=btn('♥ ふたりで はなつ！',()=>{
     if(!live()||casting)return;
     casting=true;cast.disabled=true;replay.disabled=true;
     const skip=btn('スキップ ›',finish);
     side.replaceChildren(...captions,skip);skip.focus();
     if(!reading)release();
     else setTimeout(()=>{if(reading&&!finished&&live()){reading=false;release()}},8500);
    });
    side.append(...captions,replay,cast);ui.body.replaceChildren(field,side);
    if(s.storyAutoVoice611!==false)listen();
   }
  };
  const finish=hmAdventureFinish;
  hmAdventureFinish=function(...args){
   const a=hmAdventureRun,ret=finish.apply(this,args);
   if(a?.owner!==s||hmAdventureRun||ret===false)return ret;
   const r=book().last,nav=app.querySelector('.resultNav777');
   if(nav&&r?.id===a.run.id&&a.simple338?.quest){
    const f=a.run.friend,m=mastery(f);
    const gain=[r.levelUp?'レベルアップ！':'',m.awake&&r.levelUp?m.skill+' を おぼえた！':'',r.rankUp?'ランクアップ！ '+rank(book()).title:''].filter(Boolean);
    if(gain.length)nav.append(el('div','gain1429',gain.join('　')));
    nav.append(btn('★'.repeat(r.stars)+'　'+r.combo+' コンボ　'+powers[a.run.friend][0]+' Lv.'+m.level+'　ちずへ',atlas));
   }
   return ret;
  };
 }
 return {duoArt,duet,seal,mastery,rank,decorate,init,ids,rule,step,done,wrong,hit,bonus,plus,resolve,restore,award,daily,install,atlas,battleGame};
})();
if(typeof app!=='undefined')HMQuest1428.install();
