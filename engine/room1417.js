/* Completed rooms: the live editor remains the only authority for placements and purchases. */
const HMRoom1417=(()=>{
 const themes=[
  ['ハートプリンセス',['wallpattern3','floorpattern5','furn644-1','curtainrose','bedrose','box1417']],
  ['アクアパレス',['aqua','sky','bedaqua','window816-sea','tank1417']],
  ['フラワーガーデン',['mint','floorpattern8','bedflora','furn644-3','furn662-5']],
  ['ムーンナイト',['moon','floorpattern4','bedmoon','curtainstar','lightmoon','window825-starry']],
  ['フレアの フレイムローズ',['rose','floorpattern7','bedflare','lightheart','furn644-5']],
  ['ステラの スターパレス',['wallpattern2','snow','bedstella','curtain826-lavender','furn644-4']],
  ['スイーツパーティー',['peach','berry','teatable','teapot','teacake','teacookie']],
  ['クリスタルキャッスル',['wallpattern4','floorpattern6','furn644-2','furn644-6','furn662-6','furn662-7']]
 ];
 const friends={aqua:['アクア',1,'おさかなと いっしょに およぎたいな！'],flare:['フレア',4,'ほのおみたいに あかくて、げんきが でるね！'],flora:['フローラ',2,'おはなの いい かおりが するね。'],luna:['ルーナ',3,'ここで ほしを かぞえたいな。'],stella:['ステラ',5,'きらきら！ おへやが ほしぞらに なったみたい！']};
 const origin=id=>id.replace(/-copy1012(?:-[3-6])?$/,'');
 const kind=id=>{
  id=origin(id);
  if(/^bed|^furn662-2$/.test(id))return 'nap';
  if(/^window/.test(id))return 'window';
  if(/^curtain/.test(id))return 'curtain';
  if(/^light|^chandelier/.test(id))return 'light';
  if(/^tea/.test(id))return 'tea';
  return ({'furn644-1':'sit','furn644-5':'sit','furn662-3':'sit','furn644-2':'mirror','furn662-7':'piano','furn662-4':'hug',pettoy:'hug',petbed:'mity',tank1417:'fish',box1417:'box'})[id]||'look';
 };
 const period=h=>h<5||h>=19?'night':h<10?'morning':h<16?'day':'sunset';
 const art=(id)=>'assets/'+id+(/^(room1417-|tea-6)/.test(id)?'.png':'.webp');
 function comment(id,name,g){
  if(!friends[g])return name+'、ここに ぴったり！';
  const [who,index,line]=friends[g];
  return who+'「'+(themes[index][1].includes(origin(id))?'わたしの おきにいり！ '+line:name+'、すてきだね！')+'」';
 }
 function el(tag,cls,text=''){return Object.assign(document.createElement(tag),{className:cls,textContent:text})}
 function pic(src){return Object.assign(el('img',''),{src,alt:'',draggable:false})}
 function control(label,fn){const b=el('button','',label);b.type='button';b.onclick=()=>{if(b.isConnected&&!document.hidden&&matchMedia('(orientation: landscape)').matches)fn()};return b}
 function gallery(panel,f,live,edit){
  const box=el('section','series1417'),tabs=el('div','sets1417'),grid=el('div','pieces1417');
  const owned=HMCatalog349.read(s.hmCatalog349).owned;
  const close=()=>{box.remove();for(const n of rest)n.inert=false;trigger?.focus()};
  const trigger=document.activeElement,rest=[...panel.children].filter(n=>!n.inert);
  for(const n of rest)n.inert=true;
  const header=el('div','line1417');header.append(el('strong','','かぐの シリーズ'),control('とじる',close));
  box.setAttribute('role','dialog');box.setAttribute('aria-label','かぐの シリーズ');
  box.append(header,tabs,grid);panel.append(box);
  function show(i){
   grid.replaceChildren();grid.scrollTop=0;Array.from(tabs.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
   for(const id of themes[i][1]){
    const item=HMCatalog349.items[id],have=owned.includes(id);
    const b=control('',()=>{
     if(!live())return;close();
     if(!have){friendShop556=f==='ribbon'?null:f;roomStyle349(id)}
     else edit(id,item.slot);
    });
    const path=item.image||(['wall','floor'].includes(item.slot)?roomFinishArt1201(item.slot,id):item.slot==='tea'?art(id==='teatable'?'tea-631-table':'tea-627-'+id.slice(3)):art('furniture-'+id));
    b.append(pic(path),el('strong','',item.name),el('small','',have?'もっている › かざる':item.price+' ジュエル › おみせ'));
    grid.append(b);
   }
  }
  themes.forEach(([label,ids],i)=>{
   const count=ids.filter(id=>owned.includes(id)).length;
   tabs.append(control((count===ids.length?'♡ ':'')+label+' '+count+'/'+ids.length,()=>show(i)));
  });
  const initial=friends[f]?.[1]??0;
  show(initial);tabs.children[initial].focus();
 }
 // Capture the loaded room art, including the individual clothing canvases and layered furnishings.
 function fit(ctx,img,x,y,w,h,fill=false){
  const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
  if(!iw||!ih)return;
  const scale=Math.min(w/iw,h/ih),dw=fill?w:iw*scale,dh=fill?h:ih*scale;
  ctx.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
 }
 function load(path){
  const im=pic(path);return im.decode().then(()=>im);
 }
 function backdrop(ctx,img,r,slot,pattern){
  const [x,y,w,h]=r,rows=pattern?2:1,cols=!pattern?1:slot==='floor'?5:Math.max(1,Math.round(w/(h/2*img.naturalWidth/img.naturalHeight)));
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)ctx.drawImage(img,x+w*i/cols,y+h*j/rows,w/cols+.5,h/rows+.5);
 }
 // The painted frame and sea/garden underneath remain the player's own window.
 function skyLight(canvas,light){
  const c=canvas.getContext('2d');
  canvas.width=200;canvas.height=220;
  const night=light==='night',dusk=light==='sunset';
  if(light==='day')return;
  c.save();c.beginPath();c.arc(100,100,84,Math.PI,Math.PI*2);
  c.lineTo(184,166);c.lineTo(16,166);c.closePath();c.clip();
  const tone=c.createLinearGradient(0,15,0,166);
  tone.addColorStop(0,night?'#160e59f5':dusk?'#842674ce':'#fffba47a');
  tone.addColorStop(.68,night?'#392c8da6':dusk?'#ff8339ad':'#ffc47b33');
  tone.addColorStop(1,'#fff6cc00');c.fillStyle=tone;c.fillRect(0,0,200,180);
  const x=night?128:dusk?148:65,y=night?52:dusk?111:53;
  c.shadowColor='#fff7ac';c.shadowBlur=14;c.fillStyle='#fff4ae';
  c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.fill();
  if(night){
   c.shadowBlur=0;c.globalCompositeOperation='destination-out';
   c.beginPath();c.arc(x+6,y-5,13,0,Math.PI*2);c.fill();c.globalCompositeOperation='source-over';
   c.fillStyle='#fffbe1';c.font='14px serif';
   for(const [a,b] of [[49,74],[80,49],[104,85],[158,93],[71,125],[119,134],[30,106]])c.fillText('✦',a,b);
  }
  c.restore();
 }
 function decorate(stage){
  const windows=[];
  for(const node of stage.querySelectorAll('[data-room-item]')){
   const type=kind(node.dataset.roomItem);node.dataset.fx1417=type;
   if(type==='window'&&node.dataset.roomItem!=='window825-starry'){
    const canvas=el('canvas','light1417');windows.push(canvas);node.append(canvas);
   }
   if(type==='fish'||type==='box'){
    const im=pic(art(type==='fish'?'study723-fish':'ch-ribbon-magic'));
    im.className='floating1417';node.append(im);
   }
  }
  const refresh=()=>{
   const light=period(new Date().getHours());
   if(stage.dataset.light1417===light)return;
   stage.dataset.light1417=light;windows.forEach(canvas=>skyLight(canvas,light));
  };refresh();
  const timer=setInterval(()=>{if(!stage.isConnected)clearInterval(timer);else refresh()},60000);
  if(typeof MutationObserver!=='undefined'){
   const observer=new MutationObserver(()=>{if(!stage.isConnected){clearInterval(timer);observer.disconnect()}});
   observer.observe(app,{childList:true});
  }
 }
 function frame(ctx,w,h,style,stamp){
  if(style){
   const ink=['','#ce477e','#6c59a8','#27899d'][style];
   ctx.lineWidth=h*.032;ctx.strokeStyle=ink;ctx.strokeRect(0,0,w,h);
   ctx.lineWidth=h*.006;ctx.strokeStyle='#ffda83';ctx.strokeRect(h*.018,h*.018,w-h*.036,h-h*.036);
   ctx.font='bold '+h*.075+'px serif';ctx.textAlign='center';ctx.textBaseline='middle';
   for(const x of [.043*w,.957*w])for(const y of [.072*h,.928*h]){
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(x,y,h*.052,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff2b2';ctx.fillText(['','♥','★','❄'][style],x,y);
   }
  }
  for(const [symbol,x,y] of stamp){
   ctx.font='bold '+h*.115+'px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=h*.009;
   ctx.strokeStyle='white';ctx.strokeText(symbol,x*w,y*h);ctx.fillStyle=symbol==='★'?'#e7a332':'#d64586';ctx.fillText(symbol,x*w,y*h);
  }
 }
 // Redraw the live figure and its jewelry in the same coordinate system.
 function dressed(ctx,node,area,x,y,w,h){
  const root=node.querySelector('.roomFigureArt755')||node;
  const [left,top,width,height]=area(root);
  if(!width||!height)throw Error('empty portrait');
  const k=Math.min(w/width,h/height);
  for(const im of root.querySelectorAll('img,canvas')){
   const [a,b,c,d]=area(im),css=getComputedStyle(im);
   if(!c||!d||css.visibility==='hidden'||css.display==='none'||css.opacity==='0')continue;
   if(im.tagName==='IMG'&&!im.naturalWidth)throw Error('image');
   ctx.save();ctx.filter=css.filter;ctx.globalAlpha=Number(css.opacity);
   fit(ctx,im,x+(w-width*k)/2+(a-left)*k,y+h-height*k+(b-top)*k,c*k,d*k,css.objectFit==='fill');ctx.restore();
  }
 }
 function mount({panel,stage,nav,f,live,catalog,edit,invite}){
  const ribbon=f==='ribbon';
  const guest=()=>stage.querySelector('[data-role755="guest"]')?.dataset.roomResident755;
  const pieces=[...stage.querySelectorAll('[data-room-item]')];
  decorate(stage);
  const collection=control('シリーズ',()=>{if(live())gallery(panel,f,live,edit)});
  const studio=control('あそぶ・さつえい',()=>open());
  nav.prepend(studio,collection);nav.classList.add('rail1417');
  function open(piece=null){
   if(!live()||panel.querySelector('.studio1417'))return;
   const g=guest(),box=el('section','studio1417'),bar=el('div','bar1417'),tools=el('div','tools1417');
   const msg=el('div','msg1417'),canvas=el('canvas','shot1417'),ctx=canvas.getContext('2d');
   const preview=el('div','preview1417');preview.append(canvas);
   const rest=[...panel.children].filter(n=>!n.inert);
   const valid=()=>live()&&box.isConnected&&guest()===g;
   let keep=true;
   let action=piece?kind(piece.dataset.roomItem):'normal',pose='',style=0,stamps=[],stamp='',ticket=0,done=false,tab='',choice=0;
   function close(){
    ticket++;box.remove();for(const n of rest)n.inert=false;studio.focus({preventScroll:true});
   }
   function button(label,fn){return control(label,()=>{if(valid())fn()})}
   function report(t){msg.textContent=t;msg.scrollTop=0}
   const names={nap:'ふかふか！ ちょっと おひるね。',sit:'ここで ひとやすみしよう。',mirror:'くるり！ きょうの きぶんは どう？',piano:'いっしょに ひこう！',hug:'ぎゅっ！ ふわふわだね。',mity:'ミティ、すやすや……',fish:'おさかなが すいすい！',box:'おにんぎょうが くるり！',tea:'おちゃの じかんだよ！'};
   function itemName(node){return catalog.find(d=>d.id===node.dataset.roomItem)?.name||'かぐ'}
   const label=node=>comment(node.dataset.roomItem,itemName(node),g);
   const loader=new Map();
   function image(path){if(!loader.has(path))loader.set(path,load(path).catch(e=>{loader.delete(path);throw e}));return loader.get(path)}
   async function draw(){
    const seq=++ticket;done=false;
    try{
     const r=stage.getBoundingClientRect();if(!r.width||!r.height)throw Error('size');
     const w=1440,h=Math.round(w*r.height/r.width),u=w/r.width;
     const area=node=>{const b=node.getBoundingClientRect();return [(b.left-r.left)*u,(b.top-r.top)*u,b.width*u,b.height*u]};
     const layers=[...stage.children].map((node,index)=>({node,index,z:parseInt(getComputedStyle(node).zIndex)||0})).sort((a,b)=>a.z-b.z||a.index-b.index);
     const walls=['wall','floor'].map(slot=>{
      const node=stage.querySelector(slot==='wall'?'.finishWall643':'.finishFloor643');
      const path=stage.style.getPropertyValue('--flat'+slot+'816').trim().replace(/^url\(["']?|["']?\)$/g,'');
      return {slot,node,path};
     });
     const party=action==='party'||action==='tea',sleep=action==='party';
     const liveTea=keep&&action==='tea',liveItem=keep&&['mirror','piano'].includes(action)&&ribbon;
     const extra=[];
     const role=liveItem?null:pose||({nap:'room1417-nap',sit:'ch-ribbon-casual-seat688',mirror:'ch-ribbon-casual-pose',piano:'room1417-piano',hug:'ribbon-casual-hug'})[action];
     if(role&&ribbon)extra.push(role);
     if(action==='mity')extra.push(HMMityGrowth913.stage(careRead512(s.care512))===2?'mity917qa2-sleep':'mity1416-sleep');
     if(party){
      if(!sleep)extra.push(...(liveTea?[]:['tea1004-ribbon-seat']),'tea-631-table',['tea-627-cake','tea-627-cookie','tea-627-fruit'][choice]);
      else extra.push('room1417-nap','study694-bear');
      if(g&&!liveTea)extra.push(sleep?'ch-'+g+'-casual':(g==='stella'?'tea1011-':'tea1004-')+g+'-seat');
     }
     const asset=id=>id==='mity1416-sleep'?'assets/mity1416-sleep.png':art(id);
     await Promise.all([...walls.map(o=>image(o.path)),...extra.map(id=>image(asset(id))),...[...stage.querySelectorAll('img')].filter(im=>im.src&&!im.complete).map(im=>im.decode())]);
     if(seq!==ticket||!valid())return;
     const sources=await Promise.all(extra.map(id=>image(asset(id))));
     const surfaces=await Promise.all(walls.map(o=>image(o.path)));
     if(seq!==ticket||!valid())return;
     canvas.width=w;canvas.height=h;
     ctx.fillStyle='#f9ddea';ctx.fillRect(0,0,w,h);
     walls.forEach(({slot,node},i)=>backdrop(ctx,surfaces[i],area(node),slot,stage.dataset['flat'+slot+'816']==='pattern'));
     const show=(id,...args)=>fit(ctx,sources[extra.indexOf(id)],...args);
     for(const {node} of layers){
      if(node===piece&&action==='piano'&&ribbon&&!liveItem)continue;
      if((liveItem||role&&ribbon||party)&&node.dataset.role755==='resident')continue;
      if(party&&node.dataset.role755==='guest'||action==='mity'&&node.classList.contains('mityGuest734'))continue;
      if(node.classList.contains('finishWall643')||node.classList.contains('finishFloor643'))continue;
      const imgs=node.matches('img,canvas')?[node]:[...node.querySelectorAll('img,canvas')];
      for(const im of imgs){
       const css=getComputedStyle(im),b=area(im);
       if(!b[2]||!b[3]||css.visibility==='hidden'||css.opacity==='0'||css.display==='none')continue;
       if(im.tagName==='IMG'&&!im.naturalWidth)throw Error('image');
       ctx.save();ctx.globalAlpha=Number(css.opacity);ctx.filter=css.filter;
       fit(ctx,im,...b,css.objectFit==='fill');ctx.restore();
      }
     }
     if(sleep){ctx.fillStyle='#2415517a';ctx.fillRect(0,0,w,h)}
     if(party){
      if(sleep){
       show('room1417-nap',.09*w,.33*h,.49*w,.48*h);
       show(extra.at(-1),.56*w,.13*h,.31*w,.71*h);
       const quilt=ctx.createLinearGradient(0,.49*h,0,.85*h);
       quilt.addColorStop(0,'#fff1df');quilt.addColorStop(.12,['#ffcfdf','#e0d0ff','#c7fff6'][choice]);
       quilt.addColorStop(1,['#b44678','#63549e','#35898e'][choice]);
       ctx.fillStyle=quilt;ctx.strokeStyle='#ffe4a9';ctx.lineWidth=6;
       ctx.beginPath();ctx.roundRect(.53*w,.49*h,.36*w,.36*h,h*.09);ctx.fill();ctx.stroke();
       ctx.fillStyle='#fff3c2';ctx.font='bold '+h*.07+'px serif';ctx.fillText('☾   ✧   ★   ✧',.58*w,.66*h);
       ctx.font='bold '+h*.039+'px serif';ctx.fillText('♡      ✦      ♡      ✦      ♡',.61*w,.77*h);
       show('study694-bear',.49*w,.52*h,.14*w,.28*h);
      }else{
       if(liveTea){
        dressed(ctx,stage.querySelector('[data-role755="resident"]'),area,.16*w,.07*h,.32*w,.79*h);
        if(g)dressed(ctx,stage.querySelector('[data-role755="guest"]'),area,.52*w,.07*h,.32*w,.79*h);
       }else show('tea1004-ribbon-seat',.16*w,.13*h,.32*w,.72*h);
       if(g&&!liveTea)show(extra.at(-1),.52*w,.13*h,.32*w,.72*h);
       show('tea-631-table',.28*w,.52*h,.44*w,.44*h);
       show(extra[liveTea?1:2],.43*w,.43*h,.14*w,.17*h);
      }
     }else if(piece&&liveItem){
      const [px,py,pw,ph]=area(piece),center=px+pw/2;
      const height=Math.min(.82*h,Math.max(.44*h,ph*1.2)),width=height*.64;
      const left=center>w/2?px-width*.88:px+pw-width*.12;
      dressed(ctx,stage.querySelector('[data-role755="resident"]'),area,Math.max(0,Math.min(w-width,left)),Math.max(0,Math.min(h-height,py+ph-height)),width,height);
     }else if(piece&&(role&&ribbon||action==='mity')){
      const [x,y,bw,bh]=area(piece),cx=x+bw/2;
      const [width,height,foot,dx]=({nap:[1.06,.68,.85,0],sit:[.74,1.14,.92,0],piano:[1.12,1.15,1,0],mirror:[.95,1.26,1.1,.57],hug:[1,1.22,1,.58],mity:[.86,.8,.88,0]})[action];
      const ww=bw*width,hh=bh*height;
      show(extra[0],Math.max(0,Math.min(w-ww,cx-ww/2+(cx>w/2?-dx:dx)*bw)),Math.max(0,Math.min(h-hh,y+foot*bh-hh)),ww,hh);
     }else if(pose&&ribbon){
      const resident=stage.querySelector('[data-role755="resident"]');show(pose,...area(resident));
     }
     frame(ctx,w,h,style,stamps);done=true;
    }catch(e){if(valid()&&seq===ticket)report('えが よみこめなかったよ。もういちど ためしてね。')}
   }
   function reset(){tools.querySelector('.keys1417')?.remove();piece=null;pose='';action='normal';choice=0;stamp=''}
   function keys(){
    const row=el('div','keys1417');
    for(const [i,note] of ['ド','レ','ミ','ファ','ソ'].entries()){
     row.append(button(note,()=>{
      if(typeof HMAudio==='undefined'||!HMAudio.enabled()){report('まほうの おとを オンに すると きこえるよ。');return}
      try{
       const A=window.AudioContext||window.webkitAudioContext;
       const c=HMAudio.ctx||(HMAudio.ctx=new A());
       if(c.state==='suspended')c.resume().catch(()=>{});
       const osc=c.createOscillator(),gain=c.createGain(),now=c.currentTime;
       osc.frequency.value=[523.25,587.33,659.25,698.46,783.99][i];
       gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.07,now+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+.75);
       osc.connect(gain);gain.connect(c.destination);HMAudio.active.push(osc);
       osc.onended=()=>{HMAudio.active=HMAudio.active.filter(o=>o!==osc);osc.disconnect();gain.disconnect()};
       osc.start();osc.stop(now+.8);report('♪ '+note+'　'+(g?friends[g][0]+'「もう いっかい！」':'いい おと！'));
      }catch{report('おとを ならせなかったよ。')}
     }));
    }
    tools.prepend(row);tools.scrollTop=0;
   }
   function select(node){
    reset();piece=node;action=kind(node.dataset.roomItem);
    if(!ribbon&&!['mity','fish','light','box'].includes(action))action='look';
    report((names[action]||'')+' '+label(node));draw();
    if(action==='piano')keys();
    if(['box','light'].includes(action)&&typeof HMAudio!=='undefined')HMAudio.play(action==='box'?'moon':'heart');
   }
   function save(){
    if(!done){report('えを よみなおすね。もういちど おしてね。');draw();return}
    const seq=ticket;
    try{
     canvas.toBlob(blob=>{
      if(!valid()||seq!==ticket)return;
      if(!blob){report('ほぞん できなかったよ。');return}
      const url=URL.createObjectURL(blob),a=el('a','');
      a.download='heart-mineral-'+f+'-'+Date.now()+'.png';a.href=url;box.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);report('ほぞんを はじめたよ。ダウンロードを みてね。');
     },'image/png');
    }catch{report('ほぞん できなかったよ。えを ながおし してね。')}
   }
   function menu(key){
    tab=key;tools.replaceChildren();stamp='';
    Array.from(bar.children).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));
    const add=(text,fn)=>tools.append(button(text,fn));
    if(key==='items'||key==='friends'){
     const mode=button('',()=>{keep=!keep;labelMode();draw()});
     function labelMode(){mode.textContent=keep?'いまの ふく ✓':'ポーズの ふく';mode.setAttribute('aria-pressed',String(keep))}
     labelMode();tools.append(mode);
    }
    if(key==='items'){
     report('あそびたい かぐを えらんでね。');
     if(action==='piano')keys();
     for(const item of pieces)add(itemName(item),()=>select(item));
     if(!pieces.length)report('もようがえで かぐを おいてね。');
     add('もとの へや',()=>{reset();draw()});
    }else if(key==='friends'){
     if(!g){
      report('おともだちを よんで いっしょに あそぼう！');
      add('おともだちを よぶ',()=>{close();invite()});return;
     }
     const who=friends[g][0];
     report(who+'と なにして あそぶ？');
     for(const [i,name] of ['ケーキ','クッキー','くだもの'].entries()){
      add('おちゃかい・'+name,()=>{reset();action='tea';choice=i;draw();report(who+'「'+name+'、はんぶんこ しよう！」')});
     }
     for(const [i,name] of ['ばら','つき','ミント'].entries()){
      add('パジャマ・'+name,()=>{reset();action='party';choice=i;draw();report(who+'「'+['ひみつの おはなし、しよう？','ほしを かぞえて みようよ。','あしたも いっしょに あそぼうね。'][i]+'」')});
     }
     add('すきな かぐ',()=>{
      const favorite=pieces.find(n=>themes[friends[g][1]][1].includes(origin(n.dataset.roomItem)));
      if(favorite)select(favorite);else report(who+'「'+themes[friends[g][1]][0]+'の かぐが すき！」');
     });
    }else{
     report('この えが しゃしんに なるよ。');
     add('PNG ほぞん',save);
     add('えだけ みる',()=>{box.classList.add('clean1417');canvas.focus()});
     add('いまの ふく',()=>{keep=true;reset();draw();report('きがえた ふくで さつえい！')});
     if(ribbon)for(const [name,id] of [['にっこり','ribbon-casual-joy'],['ウインク','ribbon-casual-wink'],['ポーズ','ch-ribbon-casual-pose'],['ぎゅっ','ribbon-casual-hug']]){
      add('ふだんぎ・'+name,()=>{reset();pose=id;draw();report('ポーズの ときは ふだんぎだよ。')});
     }
     for(const [i,name] of ['なし','ハート','ほし','ゆき'].entries())add('わく・'+name,()=>{style=i;draw()});
     for(const sym of ['♥','★','✿'])add('スタンプ '+sym,()=>{stamp=sym;report('えを タッチして '+sym+' を おこう！')});
     add('１つ もどす',()=>{stamps.pop();draw()});
    }
   }
   canvas.tabIndex=0;canvas.setAttribute('aria-label','おへやの しゃしん。えだけの ときは タッチで もどる');
   canvas.onclick=e=>{
    if(box.classList.contains('clean1417')){box.classList.remove('clean1417');return}
    if(!valid()||!done)return;
    const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(tab==='items'){
     const b=stage.getBoundingClientRect();
     const hit=pieces.filter(n=>{const q=n.getBoundingClientRect();return x*b.width>=q.left-b.left&&x*b.width<=q.right-b.left&&y*b.height>=q.top-b.top&&y*b.height<=q.bottom-b.top});
     const top=hit.sort((a,b)=>Number(getComputedStyle(b).zIndex)-Number(getComputedStyle(a).zIndex))[0];
     if(top)select(top);return;
    }
    if(!stamp)return;
    if(stamps.length>=16){report('スタンプは １６こ までだよ。');return}
    stamps.push([stamp,Math.min(.96,Math.max(.04,x)),Math.min(.93,Math.max(.07,y))]);draw();
   };
   box.onkeydown=e=>{if(e.key==='Escape'){if(box.classList.contains('clean1417'))box.classList.remove('clean1417');else close()}};
   for(const [key,name] of [['items','かぐで あそぶ'],['friends','おともだち'],['camera','しゃしん']]){
    if(key==='friends'&&!ribbon)continue;
    const b=button(name,()=>menu(key));b.dataset.key=key;bar.append(b);
   }
   bar.append(button('とじる',close));msg.setAttribute('role','status');
   box.setAttribute('role','dialog');box.setAttribute('aria-label','おへやの あそび');
   for(const n of rest)n.inert=true;
   box.append(bar,preview,tools,msg);panel.append(box);menu('items');bar.firstElementChild.focus();
   if(piece)select(piece);else draw();
  }
  for(const node of pieces){
   node.setAttribute('role','button');node.tabIndex=0;
   node.setAttribute('aria-label',catalog.find(x=>x.id===node.dataset.roomItem)?.name||'かぐ');
   node.addEventListener('click',()=>open(node));
   node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(node)}});
  }
 }
 return {dressed,mount,period,themes,kind,comment,frame,fit,backdrop};
})();
if(typeof module!=='undefined')module.exports=HMRoom1417;
