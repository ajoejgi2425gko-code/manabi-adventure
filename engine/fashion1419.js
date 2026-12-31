/* Photo cards store the outfit recipe, never a bitmap or a user-provided URL. */
const HMFashion1419=(()=>{
 const events=[
  ['アクア','いずみの おちゃかい','みずべで おちゃに しよう。どんな ふくで くる？','bg-pond-after','ch-aqua-casual-joy',2],
  ['ミティ','もりの ピクニック','ピンクの おはなを さがしに いこう！','bg-forest','mity-excited',1],
  ['ルーナ','ほしぞら さんぽ','いっしょに ながれぼしを さがさない？','bg-castle-night','ch-luna-casual',3],
  ['ステラ','おしろの ダンス','すきな ドレスで おどりましょう！','bg-ball','ch-stella-casual',1]
 ];
 const seasons=['ふゆ','はる','なつ','あき'],names=['ふだんぎ','ハートの ふく','ほしの ドレス','つきの ドレス','おはなの ドレス'];
 const special=['おはなの ワンピース','あおい おでかけふく','むらさきの ドレス','ほしの パジャマ','ピンクの おちゃかいふく','しろと きんの ドレス','みつあみの ふだんぎ','まほうがっこうの せいふく','はなあかりの ドレス','ふたつぼしの ドレス'];
 const colors={pink:'ピンク',blue:'みずいろ',purple:'むらさき',green:'みどり',p:'ピンク',b:'みずいろ',l:'むらさき'};
 const marks={pond:'しずく',dream:'つき',tree:'おはな',star:'ほし',lantern:'ほのお'};
 const pending=new WeakMap(),last=new WeakMap(),limit=24;
 const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 function button(label,fn){const b=el('button','',label);b.type='button';b.onclick=()=>{if(b.isConnected)fn()};return b}
 function describe(card){
  const data=card?.look,a=HMLook355.read(data?.hmLooks355,dressOwned314()?5:4,HMRewards310.owned(hmState()))[0];
  if(!a)return null;
  const raw=data.hmLookCustom1220?.[0],v=customLook1220(raw);
  if(raw&&!v)return null;
  const layout=data.hmLookLayout520?.[0],layers=[];
  let src=sprites240[a.outfit],title=names[a.outfit],detail='';
  if(v?.kind==='dress'){src=HMDress644.items.find(d=>d.id===v.id).art;title=special[v.id-1]}
  else if(v?.kind==='coord'){src=HMCoord706.art(v.code);title=colors[v.code[0]]+'の ふく';detail=colors[v.code[1]]+'の スカートに '+colors[v.code[2]]+'の くつ'}
  else if(layout){
   const add=(file,x,y,width)=>{if([x,y,width].every(Number.isFinite)&&x>=0&&x<=100&&y>=0&&y<=100&&width>0&&width<=32)layers.push({file:'assets/'+file+'.webp',x,y,width})};
   for(const k of new Set(Array.isArray(layout.order)?layout.order:[])){
    if(!lookColorKeys1219.includes(k)||!HMRewards310.owned(hmState()).includes(k))continue;
    const c=data.hmLookColors1219?.[0]?.[k],tint=lookColorValues1219.includes(c)&&c!=='original',p=layout.positions?.[k];
    add('accessory-'+k+(tint?'-color1218-'+c:''),p?.[0],p?.[1],15*layout.scales?.[k]);
    detail=(tint?colors[c]+'の ':'')+marks[k]+'の かざり';
   }
   if(layout.ears?.active===true)for(const side of ['left','right']){
    const p=layout.ears[side];add('ear774-'+side,p?.[0],p?.[1],4*p?.[2]);detail||='イヤリング';
   }
  }
  return {a,src,title,detail,layers};
 }
 function praise(d,i){
  const item=d.detail||d.title;
  return [item+'、みずに うつって きらきら！',item+'、とっても にあうよ！',item+'、ほしあかりに はえるね。',item+'、ダンスに ぴったりね！'][i];
 }
 // Use the same ownership and art tables as the wardrobe and shop.
 function catalog(){
  const owned=HMDress644.read(s.hmDressOwned644);
  return [
   ...sprites240.slice(0,5).map((src,i)=>({key:'base'+i,base:i,src,title:names[i],owned:i<4||dressOwned314(),price:i===4?HMDress314.price:null})),
   ...HMDress644.items.map(({id,art,price})=>({key:'dress'+id,id,src:art,title:special[id-1],price,owned:owned.includes(id)}))
  ];
 }
 function acquire(item){
  if(!item.owned)return item.id?dressRoom644(item.id):hmDressShop314();
  if(!item.id)return choose240(item.base);
  if(wardrobeCommit815(['hmDressActive644','hmRoomCoord638'],()=>{s.hmDressActive644=item.id;delete s.hmRoomCoord638}))playRoom();
 }
 function hint(item){
  if(item.price===null)return 'はじめから つかえるよ';
  if(item.id===10)return 'おはなしの プレゼント';
  if(item.id===9)return 'ぼうけんの プレゼント';
  if(item.id===8)return 'まほうがっこうの プレゼント';
  if(item.price===0)return 'おみせの プレゼント';
  return 'おみせ・'+item.price+' ジュエル';
 }
 // The shop has already committed both the purchase and the outfit before presenting the receipt.
 function reveal(stage,controls,leave){
  const owner=s,art=stage.querySelector('img');
  if(!art||stage.querySelector('.chest1420'))return;
  const chest=el('div','chest1420');chest.setAttribute('aria-hidden','true');
  chest.append(el('i'),el('b','','♥'));
  stage.classList.add('reveal1420');stage.append(chest);
  for(let i=0;i<10;i++){
   const star=el('span','ray1420',i%2?'✧':'✦');star.style.setProperty('--a',i*36+'deg');
   star.setAttribute('aria-hidden','true');stage.append(star);
  }
  const tryOn=button('いますぐ きてみる',()=>{if(owner===s&&stage.isConnected)leave()});
  tryOn.className='main783';
  controls.prepend(tryOn);
 }
 const themes=[
  ['ふだんぎ','base0',0,1,1],['まほう','base1',1,2,2],
  ['おさんぽ','dress2',2,1,1],['パジャマ','dress4',3,2,3],
  ['おひめさま','dress3',4,3,2],['おちゃかい','dress5',7,0,1]
 ];
 function pairInfo(pair){
  if(!pair||!Number.isInteger(pair.theme)||!themes[pair.theme]||typeof pair.who!=='string'||!Object.hasOwn(friendLooks552,pair.who))return null;
  const [title,key,slot,bg,frame]=themes[pair.theme],who=pair.who;
  // Flora follows the original wardrobe order. Stella has extra outfits appended later.
  const file=(slot<2||who==='flora')?friendLooks552[who][slot]:friendOutfits703[who]?.find(row=>row[2]===slot-1)?.[0];
  const index=friendLooks552[who].indexOf(file),item=catalog().find(d=>d.key===key);
  if(!file||index<0||!item)return null;
  return {title,item,index,bg,frame,src:'assets/'+file,name:HMKingdomData.friends[who].name};
 }
 function paired(who,theme){
  const pair={who,theme},info=pairInfo(pair);
  if(!info?.item.owned||!friendAllowed552(who))return null;
  const card=current(null),item=info.item;
  card.pair=pair;card.bg=info.bg;card.frame=info.frame;
  // A posed photo never changes either wardrobe until the player chooses to wear it.
  if(item.id)card.look.hmLookCustom1220[0]={kind:'dress',id:item.id};
  else{
   card.look.hmLookCustom1220[0]=null;
   card.look.hmLooks355[0].outfit=item.base;
   card.look.hmLookLayout520[0]=snapshotLayout1419(item.base);
  }
  return card;
 }
 function validPair(card){
  if(card.pair===undefined)return true;
  const info=pairInfo(card.pair);
  return card.event===null&&info?.item.owned&&describe(card)?.src===info.item.src;
 }
 function current(i,date=new Date()){
  return {look:captureLook1419({},0),event:i,bg:i??1,frame:events[i]?.[5]??1,season:Math.floor((date.getMonth()+1)%12/3)};
 }
 const valid=c=>c&&[null,0,1,2,3].includes(c.event)&&[0,1,2,3].includes(c.bg)&&[0,1,2,3].includes(c.frame)&&[0,1,2,3].includes(c.season)&&!!describe(c)&&validPair(c);
 function album(){return Array.isArray(s.hmAlbum1419)?s.hmAlbum1419.filter(valid).slice(0,limit):[]}
 function store(cards){return cards.length<=limit&&cards.every(valid)&&wardrobeCommit815(['hmAlbum1419'],()=>{s.hmAlbum1419=cards})}
 function wear(card){
  if(!valid(card))return false;
  const match=card.pair&&pairInfo(card.pair);
  if(match&&!friendAllowed552(card.pair.who))return false;
  return applyLook1419(card.look,0,describe(card).a,match?{who:card.pair.who,index:match.index}:null);
 }
 function paint(canvas,card){
  const d=describe(card),match=card.pair&&pairInfo(card.pair),ev=match||events[card.event],key=Symbol();canvas.job=key;
  const paths=['assets/'+events[card.bg][3]+'.webp',d.src,...d.layers.map(l=>l.file)];
  if(ev)paths.push(match?match.src:'assets/'+ev[4]+'.webp');
  return Promise.all(paths.map(src=>{const im=new Image();im.src=src;return im.decode().then(()=>im)})).then(images=>{
   if(key!==canvas.job||!canvas.isConnected)return false;
   const [bg,body]=images,w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
   const scale=Math.max(w/bg.width,h/bg.height);
   ctx.drawImage(bg,(w-bg.width*scale)/2,(h-bg.height*scale)/2,bg.width*scale,bg.height*scale);
   if(ev)HMRoom1417.fit(ctx,images.at(-1),w*.53,h*(card.event===1 ? .47 : .09),w*.36,h*(card.event===1 ? .46 : .84));
   const k=Math.min(h*.88/body.height,w*(ev ? .41 : .76)/body.width),bw=k*body.width,bh=k*body.height,x=w*(ev ? .31 : .5)-bw/2,y=h*.94-bh;
   ctx.drawImage(body,x,y,bw,bh);
   d.layers.forEach((l,i)=>{const im=images[i+2],u=bw*l.width/100,v=u*im.height/im.width;ctx.drawImage(im,x+bw*l.x/100-u/2,y+bh*l.y/100-v/2,u,v)});
   HMRoom1417.frame(ctx,w,h,card.frame,[]);return true;
  });
 }
 function sparkle(stage,text){
  const glow=el('div','magic1419');glow.setAttribute('role','status');
  const gem=el('b','gem1419','♥');gem.setAttribute('aria-hidden','true');glow.append(gem);
  for(let i=0;i<12;i++){const star=el('i','',i%3?'✦':'♥');star.setAttribute('aria-hidden','true');star.style.setProperty('--a',i*30+'deg');glow.append(star)}
  glow.append(el('strong','',text));stage.append(glow);setTimeout(()=>glow.remove(),1550);
 }
 function mount(panel,stage,f){
  const owner=s,rail=panel.querySelector('.closetTabs761');
  if(!rail)return;
  const state=last.get(owner)||{},ribbon=f==='ribbon';
  const d=ribbon?describe(current(null)):null;
  const signature=ribbon?JSON.stringify([d.src,d.layers.map(l=>l.file)]):JSON.stringify([friendLook552(f),Object.keys(friendJewels553(f)),s.hmJewelColors1218?.[f]]);
  if(state[f]&&signature!==state[f])sparkle(stage,ribbon?(d.detail||d.title)+'、うれしいな！':'すてき！ にあうね！');
  state[f]=signature;last.set(owner,state);
  if(!ribbon)return;
  rail.classList?.add('rail1419');
  function open(mode){
   if(s!==owner||!panel.isConnected||panel.querySelector('.fashion1419'))return;
   const box=el('section','fashion1419'),head=el('header'),main=el('div','book1419'),note=el('div','note1419');
   const rest=[...panel.children].filter(n=>!n.inert),trigger=document.activeElement;
   const close=()=>{box.remove();for(const n of rest)n.inert=false;trigger?.focus()};
   const live=()=>s===owner&&box.isConnected;
   const btn=(label,fn)=>button(label,()=>{if(live())fn()});
   let who;
   const tabs=[['invite','おさそい'],['catalog','ずかん'],['pair','おそろい'],['photo','さつえい'],['album','アルバム']];
   box.setAttribute('role','dialog');box.setAttribute('aria-label','おしゃれ');note.setAttribute('role','status');
   box.onkeydown=e=>{if(e.key==='Escape')close()};
   head.append(btn('‹ もどる',close),...tabs.map(([key,label])=>btn(label,()=>show(key))));
   box.append(head,main,note);rest.forEach(n=>n.inert=true);panel.append(box);
   function show(page,duo=null){
    main.replaceChildren();main.scrollTop=0;note.textContent='';main.className='book1419 '+page;
    tabs.forEach(([key],i)=>head.children[i+1].setAttribute('aria-pressed',String(page===key)));
    if(page==='catalog'){
     const list=catalog(),count=list.filter(d=>d.owned).length;
     note.textContent='リボンの ふく　'+count+' / '+list.length+' ちゃく　'+(count===list.length?'ぜんぶ そろったよ！':'かげを タッチすると おみせへ いけるよ。');
     for(const item of list){
      const b=btn('',()=>acquire(item)),im=el('img');
      b.className='outfit1420'+(item.owned?'':' shadow1420');im.src=item.src;im.alt='';
      b.append(im,el('strong','',item.title),el('small','',hint(item)),el('span','',item.owned?'♡ きてみる':'おみせへ ›'));
      main.append(b);
     }
     return;
    }
    if(page==='pair'){
     const friends=Object.keys(friendLooks552).filter(friendAllowed552);
     if(!friends.length){
      main.className='book1419 empty1420';
      note.textContent='ものがたりで なかまに あったら いっしょに とれるよ！';
      main.append(btn('ひとりで さつえい',()=>show('photo')));return;
     }
     if(!friends.includes(who))who=friends[0];
     const choose=el('div','friends1420'),grid=el('div','themes1420');
     for(const f of friends){
      const b=btn(HMKingdomData.friends[f].name,()=>{who=f;show('pair')});
      b.setAttribute('aria-pressed',String(f===who));choose.append(b);
     }
     themes.forEach((_,i)=>{
      const info=pairInfo({who,theme:i});if(!info)return;
      const b=btn('',()=>{
       if(!info.item.owned)return acquire(info.item);
       const photo=paired(who,i);if(photo)show('photo',photo);
      });
      const im=el('img'),friend=el('img');im.src=info.item.src;friend.src=info.src;im.alt=friend.alt='';
      if(!info.item.owned)im.className='locked1420';
      b.append(im,friend,el('strong','',info.title),el('small','',info.item.owned?'いっしょに とる ›':hint(info.item)));
      grid.append(b);
     });
     main.append(choose,grid);note.textContent='ふたりで きたい ふくを えらんでね。かげの ふくは おみせへ。';return;
    }
    if(page==='invite'){
     note.textContent='すきな ふくを えらんで、いっしょに しゃしんを とろう！';
     events.forEach(([who,title,line,,face],i)=>{
      const b=btn('',()=>{pending.set(owner,i);close();playRoom()});
      const img=el('img');img.src='assets/'+face+'.webp';img.alt='';
      b.append(img,el('strong','',who+'の '+title),el('span','',line),el('small','','ふくを えらぶ ›'));main.append(b);
     });return;
    }
    const cards=album();
    if(page==='album'){
     note.textContent=cards.length?cards.length+' / '+limit+' まい　すきな コーデを もういちど！':'「さつえい」で はじめの １まいを とろう！';
     if(!cards.length)main.append(btn('さつえいへ ›',()=>show('photo')));
     cards.forEach((card,i)=>{
      const item=el('article'),cv=el('canvas'),erase=btn('けす',()=>{
       if(erase.dataset.ask!=='yes'){erase.dataset.ask='yes';erase.textContent='ほんとうに けす？';return}
       if(store(cards.filter((_,j)=>j!==i)))show('album');else note.textContent='けせなかったよ。もういちど ためしてね。';
      });
      const match=card.pair&&pairInfo(card.pair);
      cv.width=384;cv.height=240;item.append(cv,el('strong','',seasons[card.season]+'・'+(match?match.name+'と '+match.title:events[card.event]?.[1]||describe(card).title)),btn(match?'ふたりで きる':'この ふくを きる',()=>{
       if(wear(card)){close();playRoom()}else note.textContent='きがえられなかったよ。もういちど ためしてね。';
      }),erase);main.append(item);
      paint(cv,card).catch(()=>{if(item.isConnected)cv.replaceWith(btn('えを よみなおす',()=>show('album')))});
     });return;
    }
    const card=duo||current(pending.get(owner)??null),match=duo&&pairInfo(card.pair),ev=events[card.event],cv=el('canvas'),tools=el('div','tools1419');
    cv.width=960;cv.height=600;
    const save=btn('アルバムに のこす',()=>{
     if(save.disabled)return;
     if(cards.length>=limit){note.textContent='いっぱいだよ。アルバムで １まい けしてね。';return}
     if(!store([card,...cards])){note.textContent='ほぞん できなかったよ。もういちど ためしてね。';return}
     pending.delete(owner);close();playRoom();panelSaved();
    });
    function panelSaved(){const stage=app.querySelector('.wardrobe774 .dressStage284');if(stage)sparkle(stage,'アルバムに のこしたよ！')}
    function draw(){
     save.disabled=true;
     note.textContent=match?match.name+'「おそろいの '+match.title+'、うれしいね！」':ev?ev[0]+'「'+praise(describe(card),card.event)+'」':'すきな ばしょと わくを えらぼう！';
     paint(cv,card).then(ok=>{if(ok)save.disabled=false}).catch(()=>{if(cv.isConnected)note.textContent='えを よめなかったよ。ばしょを えらびなおしてね。'});
    }
    const cycle=(key,list)=>{const b=btn('',()=>{card[key]=(card[key]+1)%list.length;b.textContent=list[card[key]]+' ›';draw()});b.textContent=list[card[key]]+' ›';return b};
    tools.append(el('strong','',match?match.name+'と '+match.title:ev?.[1]||'きょうの コーデ'),cycle('bg',['いずみ','もり','よぞら','おしろ']),cycle('frame',['わくなし','ハート','ほし','ゆき']),save);
    if(match)tools.append(btn('ふたりで きる',()=>{
     if(wear(card)){close();playRoom()}else note.textContent='きがえられなかったよ。もういちど ためしてね。';
    }),btn('えらびなおす',()=>show('pair')));
    if(ev)tools.append(btn('ひとりで とる',()=>{pending.delete(owner);show('photo')}));
    main.append(cv,tools);draw();
   }
   show(mode);head.firstChild.focus({preventScroll:true});
  }
  const i=pending.get(owner);
  if(i!==undefined){
   const caption=stage.querySelector('.dressCaption284 span');
   if(caption)caption.textContent=events[i][1]+' に いこう！';
  }
  const entry=button(i===undefined?'♡ おさそい':events[i][0]+'と さつえい',()=>open(i===undefined?'invite':'photo'));
  entry.className='invite1419';rail.prepend(entry);
  if(i===undefined)rail.append(button('さつえい',()=>open('photo')));
  rail.append(button('ずかん',()=>open('catalog')),button('おそろい',()=>open('pair')));
  rail.append(button('アルバム',()=>open('album')));
 }
 return {mount,catalog,reveal,paired,pairInfo,describe,wear,store,current,album,events,praise,paint};
})();
