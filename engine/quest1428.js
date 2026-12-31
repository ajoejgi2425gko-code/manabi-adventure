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
 function bonus(f,x){
  return Number(f==='flare'&&x.fire||f==='stella'&&x.combo%2===1);
 }
 function wrong(f,x){
  const shield=f==='aqua'&&x.ward;
  return {...x,ward:false,errors:x.errors+1,combo:shield?x.combo:0,heal:f==='flora'&&x.combo?x.combo:x.heal};
 }
 function hit(f,x){
  const combo=x.combo+1;
  return {...x,combo,best:Math.max(x.best,combo),fire:false,heal:0};
 }
 const book=()=>s.quest1428||{};
 function award(a){
  const {id,friend}=a.run,x=a.simple338?.quest;
  if(!x||!done(id,x))return;
  const p=book(),old=p.ratings?.[id],stars=1+Number(x.best>=2||!x.errors)+Number(!x.errors);
  const ratings={...p.ratings,[id]:{stars:Math.max(old?.stars||0,stars),combo:Math.max(old?.combo||0,x.best),friend}};
  s.quest1428={...p,ratings,last:{id,stars,combo:x.best}};
 }
 function daily(unlocked,d){
  return unlocked.length?unlocked[d%unlocked.length]:null;
 }
 const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const image=(name,cls)=>Object.assign(el('img',cls),{src:'assets/'+name+'.webp',alt:'',draggable:false});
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
   side.append(btn('せいれい ずかん',spirits));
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
  function mission(special){
   const key=special?'secret':'errand',path=special?ids:[task];
   let run=book()[key];
   if(!run||(!special&&(run.day!==d||run.id!==task)))run={day:d,id:task,stage:0,state:init(d+(special?3:1))};
   const display=()=>{
    if(run.stage===path.length){
     const side=el('div','questSide1428'),field=scene('star',true);
     field.append(image(special?'dress644-1':'ribbon-magic-cheer','prize1428'));
     side.append(el('strong','',special?'ほしぞらの おくりもの':'おてつだい ありがとう！'),el('p','',special?'きせかえに はなあかりの ドレス！':'おてつだい スタンプ　'+book().stamps+' こ'),btn('ちずへ',world));
     if(special)side.append(btn('もういちど あそぶ',()=>{if(saveBook({secret:null}))mission(true)}));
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
   side.append(el('strong','',name+'　'+spell),el('p','',desc),el('p','','ハートが ６こで がったいわざ！'));
   if(friend==='flora'&&x.heal&&!x.healed)side.append(btn('コンボを もどす',()=>{
    if(!change(a,{...x,combo:x.heal,heal:0,healed:true})){ui.notice.textContent=retry;return}
    ui.close();badge(a);
   }));
   if(friend==='luna'){
    const c=Number(z.q.answer),choices=[c,c===999?998:c+1];
    if(c%2)choices.reverse();
    side.append(el('strong','',z.q.text));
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
  const render=hmAdventureRender;
  hmAdventureRender=function(...args){
   const result=render.apply(this,args),a=hmAdventureRun;
   if(a?.owner===s&&!app.querySelector('.trail1428'))battle(a);
   return result;
  };
  const answer=answer338;
  answer338=function(...args){
   const a=hmAdventureRun,z=a?.simple338,b=app.querySelector('.battle338');
   if(app.querySelector('.trail1428'))return;
   if(a?.owner!==s||!z||a.run.phase!=='cast'||!b||b.hidden)return answer.apply(this,args);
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
   const [name,spell,,color]=powers[friend],ui=layer('がったいまほう',close=>close()),field=scene(a.run.id,true),side=el('div','questSide1428');
   field.style.setProperty('--partner',color);
   field.append(image('ch-ribbon-magic','duo1428'),image(({aqua:'ch-aqua-magic',flare:'ch-flare',flora:'ch-flora',luna:'sprite892/luna-cast',stella:'sprite890/stella-cast'})[friend],'duo1428'),el('span','heart1428','♥'));
   side.append(el('strong','','♥ ♥ ♥ ♥ ♥ ♥'),el('p','',name+'の '+spell+' と リボンの ハートの ひかり！'),btn('♥ ふたりで はなつ！',()=>{
    if(a!==hmAdventureRun||a.owner!==s||q!==z.q||!b.isConnected||!ui.alive())return;
    ui.close();$('answer338').value=raw;answer.apply(this,args);
   }));
   ui.body.append(field,side);
  };
  const finish=hmAdventureFinish;
  hmAdventureFinish=function(...args){
   const a=hmAdventureRun,ret=finish.apply(this,args);
   if(a?.owner!==s||hmAdventureRun||ret===false)return ret;
   const r=book().last,nav=app.querySelector('.resultNav777');
   if(nav&&r?.id===a.run.id&&a.simple338?.quest)nav.append(btn('★'.repeat(r.stars)+'　'+r.combo+' コンボ　ちずへ',atlas));
   return ret;
  };
 }
 return {init,ids,rule,step,done,wrong,hit,bonus,plus,resolve,restore,award,daily,install,atlas,battleGame};
})();
if(typeof app!=='undefined')HMQuest1428.install();
