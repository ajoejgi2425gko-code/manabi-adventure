/* Photo cards store the outfit recipe, never a bitmap or a user-provided URL. */
const HMFashion1419=(()=>{
 const events=[
  ['アクア','いずみの おちゃかい','みずべで おちゃに しよう。どんな ふくで くる？','bg-pond-after','ch-aqua-casual-joy',2],
  ['ミティ','もりの ピクニック','ピンクの おはなを さがしに いこう！','bg-forest','mity-excited',1],
  ['ルーナ','ほしぞら さんぽ','いっしょに ながれぼしを さがさない？','bg-castle-night','ch-luna-casual',3],
  ['ステラ','おしろの ダンス','すきな ドレスで おどりましょう！','bg-ball','ch-stella-casual',1]
 ];
 const seasons=['ふゆ','はる','なつ','あき'],names=['ふだんぎ','ハートの ふく','ほしの ドレス','つきの ドレス','おはなの ドレス'];
 const special=['おはなの ワンピース','あおい おでかけふく','むらさきの ドレス','ほしの パジャマ','ピンクの おちゃかいふく','しろと きんの ドレス'];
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
 function current(i,date=new Date()){
  return {look:captureLook1419({},0),event:i,bg:i??1,frame:events[i]?.[5]??1,season:Math.floor((date.getMonth()+1)%12/3)};
 }
 const valid=c=>c&&[null,0,1,2,3].includes(c.event)&&[0,1,2,3].includes(c.bg)&&[0,1,2,3].includes(c.frame)&&[0,1,2,3].includes(c.season)&&!!describe(c);
 function album(){return Array.isArray(s.hmAlbum1419)?s.hmAlbum1419.filter(valid).slice(0,limit):[]}
 function store(cards){return cards.length<=limit&&cards.every(valid)&&wardrobeCommit815(['hmAlbum1419'],()=>{s.hmAlbum1419=cards})}
 function wear(card){return valid(card)&&applyLook1419(card.look,0,describe(card).a)}
 function paint(canvas,card){
  const d=describe(card),ev=events[card.event],key=Symbol();canvas.job=key;
  const paths=['assets/'+events[card.bg][3]+'.webp',d.src,...d.layers.map(l=>l.file)];
  if(ev)paths.push('assets/'+ev[4]+'.webp');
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
   const tabs=[['invite','おさそい'],['photo','さつえい'],['album','アルバム']];
   box.setAttribute('role','dialog');box.setAttribute('aria-label','おしゃれ');note.setAttribute('role','status');
   box.onkeydown=e=>{if(e.key==='Escape')close()};
   head.append(btn('‹ もどる',close),...tabs.map(([key,label])=>btn(label,()=>show(key))));
   box.append(head,main,note);rest.forEach(n=>n.inert=true);panel.append(box);
   function show(page){
    main.replaceChildren();main.scrollTop=0;note.textContent='';main.className='book1419 '+page;
    tabs.forEach(([key],i)=>head.children[i+1].setAttribute('aria-pressed',String(page===key)));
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
      cv.width=384;cv.height=240;item.append(cv,el('strong','',seasons[card.season]+'・'+(events[card.event]?.[1]||describe(card).title)),btn('この ふくを きる',()=>{
       if(wear(card)){close();playRoom()}else note.textContent='きがえられなかったよ。もういちど ためしてね。';
      }),erase);main.append(item);
      paint(cv,card).catch(()=>{if(item.isConnected)cv.replaceWith(btn('えを よみなおす',()=>show('album')))});
     });return;
    }
    const card=current(pending.get(owner)??null),ev=events[card.event],cv=el('canvas'),tools=el('div','tools1419');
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
     note.textContent=ev?ev[0]+'「'+praise(describe(card),card.event)+'」':'すきな ばしょと わくを えらぼう！';
     paint(cv,card).then(ok=>{if(ok)save.disabled=false}).catch(()=>{if(cv.isConnected)note.textContent='えを よめなかったよ。ばしょを えらびなおしてね。'});
    }
    const cycle=(key,list)=>{const b=btn('',()=>{card[key]=(card[key]+1)%list.length;b.textContent=list[card[key]]+' ›';draw()});b.textContent=list[card[key]]+' ›';return b};
    tools.append(el('strong','',ev?.[1]||'きょうの コーデ'),cycle('bg',['いずみ','もり','よぞら','おしろ']),cycle('frame',['わくなし','ハート','ほし','ゆき']),save);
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
  rail.append(button('アルバム',()=>open('album')));
 }
 return {mount,describe,wear,store,current,album,events,praise,paint};
})();
