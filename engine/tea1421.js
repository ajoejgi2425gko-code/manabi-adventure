/* Tea party studio. A draft belongs to one teaMemory361, not a global profile. */
const HMTea1421=(()=>{
 const themes=['いつもの おちゃかい','おたんじょうび','ほしぞら','おはなばたけ','パジャマ','みんなで ぶとうかい'];
 const backgrounds=['tea-623','ball','castle-night','forest','dream-after','ball'];
 const drinks=['いちごミルク','ハーブティー','レモンティー','ぶどうジュース'];
 const colors=['さくら','そら','すみれ','ミント'],palette=['#fe8eb5','#80cef4','#b39bec','#77dcbf'];
 const flowers=['バラ','キャンドル','ほしの はな','しろい はな'];
 // drink, cloth, ornament, delighted portrait, surprised portrait
 const tastes={
  mity:[0,0,0,'mity-excited','mity-surprised'],
  aqua:[1,1,3,'art729-aqua-cheer','ch-aqua-casual-surprise683'],
  flare:[2,0,1,'art729-flare-joy','ch-flare-surprised'],
  flora:[1,3,0,'art730-flora-joy','ch-flora-surprised'],
  luna:[3,2,1,'art745-luna-cheer','ch-luna-surprised'],
  stella:[2,1,2,'art730-stella-joy','ch-stella-surprised']
 };
 const chats={
  mity:[
   ['ふわふわの くも、なにに みえる？','わたあめ','ぱくっ！ あれれ、おくちで きえちゃった！','まくら','はんぶんこして おひるねしよう。'],
   ['ちいさく なれたら、どこで あそぶ？','カップの なか','くるくる まわる おふねだね！','おはなの なか','ちょうちょさんも よんで いい？']],
  aqua:[
   ['うみの なかに おうちを つくるなら？','しんじゅの おしろ','まどに きらきらの かいがらを かざろう！','イルカの おうち','あさは イルカと およいで がっこうに いけるね！','ほうせきの おうち','ひかりが ゆれて、にじの もように なりそう！'],
   ['なみのおとが きこえるよ。どうする？','うたってみる','なみが おへんじ してくれた！','みみを すます','ちいさな あわの おとも きこえたね。']],
  flare:[
   ['こんどの ダンス、はじめの ポーズは？','くるっと まわる','スカートが おはなみたいに ひらくよ！','ジャンプ！','せーのっ！ ふたりの いき、ぴったりだね！'],
   ['おまつりの よるに なにを する？','たいこを たたく','トントコトン！ あしが かってに うごいちゃう！','はなびを みる','あっ、ハートの はなびだよ！']],
  flora:[
   ['おにわに だれが あそびに きたと おもう？','こうさぎ','あの あしあと、ぴょんって はねているね！','ことり','みて、えだの うえに ちいさな おうちが あるよ。'],
   ['おはなを つんだら なにを つくる？','かんむり','リボンの かみに そっと のせるね。','はなたば','いい かおり。ふたりで おくりものに しよう！']],
  luna:[
   ['つきまで とんで いくなら？','くもの ふね','しずかに すすめば、ほしの うたが きこえそう。','まほうの ほうき','まあ、もう おしろが あんなに ちいさいわ！'],
   ['ゆめの とびらを あけると なにが ある？','ひみつの としょかん','ほんの なかへ あそびに いけるのね。','ぎんの みずうみ','つきが ふたつ。ひとつは みずに うつっているのね。']],
  stella:[
   ['ふたりだけの せいざに なまえを つけよう！','リボンざ','まんなかの ほしが むすびめね！','ティーカップざ','あまのがわから ミルクを そそぎましょう。'],
   ['ながれぼしに なにを おねがいする？','また あいたい','わたしも おなじことを おもっていたの！','みんなの えがお','すてき！ まずは わたしたちから、にっこり！']]
 };
 const fresh=()=>({theme:0,cloth:0,cup:0,plate:0,pot:0,flower:0,drink:null,frame:1,dress:false,room:false,marks:[],made:false,recipe:HMBake359.start(),mix:0,tool:0,kind:0,chat:null});
 function likes(f,d){
  const [drink,cloth,flower]=tastes[f];
  return d.drink===drink||d.clothSet&&d.cloth===cloth||d.flowerSet&&d.flower===flower||d.food===HMTea358.guests[f][0];
 }
 function finish(r,m){
  if(!r?.finished||!m||m.owner!==s||m.saved||r!==teaRun357||m!==teaMemory361)return;
  const d=m.party??=fresh(),f=r.friend;
  const favorite=likes(f,{...d,food:r.served[0]});
  const bonus=favorite||m.baked?2:1;
  const changes={hmTeaMemory361:HMMemory361.add(s.hmTeaMemory361,{friend:f,outfit:m.outfit,baked:m.baked})};
  let old,next;
  if(f==='mity'){
   old=mityBond1413(s);next=Math.min(Number.MAX_SAFE_INTEGER,old+bonus);changes.mityBond1413=next;
  }else{
   const life=hmState().life;old=life.bonds[f]||0;next=Math.min(20,old+bonus);
   changes.hmCampaign={...s.hmCampaign,life:{...life,bonds:{...life.bonds,[f]:next}}};
  }
  if(commitFields1399(changes)){m.saved=true;d.gain=next-old}
 }
 const E=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 function oval(c,x,y,w,h,fill,stroke){
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
  if(stroke){c.lineWidth=3;c.strokeStyle=stroke;c.stroke()}
 }
 function symbol(c,t,x,y,size,color){
  c.fillStyle=color;c.font='bold '+size+'px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)
 }
 function shine(c,x,y,r,color){
  const g=c.createRadialGradient(x-r*.33,y-r*.45,1,x,y,r);
  g.addColorStop(0,'#fff');g.addColorStop(.42,color);g.addColorStop(1,'#a83560');
  oval(c,x,y,r,r,g);
 }
 function dessert(c,d,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  const base=['#ffb4c8','#965236','#fff0a2'][d.kind];
  oval(c,0,22,185,177,'#aa653b','#eba253');oval(c,0,12,181,176,'#fff1d7');
  oval(c,0,0,182,176,base,'#ffdb89');
  for(let i=0;i<36;i++){const a=i*Math.PI/18;oval(c,165*Math.cos(a),159*Math.sin(a),15,14,'#fffaf1','#f8daa9')}
  for(const [tool,a,b] of d.marks){
   c.save();c.translate(a,b);
   if(tool===0){
    for(let i=0;i<6;i++){c.rotate(Math.PI/3);oval(c,8,0,11,8,'#fffdf8','#f7e0d2')}
    oval(c,0,0,9,9,'#fff');
   }else if(tool===1){
    shine(c,0,1,20,'#ff4462');symbol(c,'✦',0,-15,24,'#50985c');
    for(const i of [-8,0,8])oval(c,i,5,1.5,2.5,'#ffefa0');
   }else if(tool===2){
    c.rotate(-.25);c.fillStyle='#542635';c.fillRect(-21,-14,42,28);
    for(const i of [-18,1]){c.fillStyle='#995440';c.fillRect(i,-11,16,22);c.fillStyle='#e3a482';c.fillRect(i,-11,16,3)}
   }else symbol(c,tool===3?'★':'♥',0,0,40,tool===3?'#ffe36c':'#e33d86');
   c.restore();
  }
  c.restore();
 }
 function scene(c,d,r,images){
  const fit=(key,...rect)=>HMRoom1417.fit(c,images[key],...rect);
  function porcelain(key,x,y,w,h){
   const choice=d[key];
   c.save();c.filter='hue-rotate('+[0,217,287,163][choice]+'deg)';fit(key,x,y,w,h);c.restore();
   const cx=x+w*(key==='pot' ? .53 : .46),cy=y+h*.62;
   oval(c,cx,cy,w*.113,w*.098,palette[choice],'#cb8c39');
   symbol(c,['♥','✦','☾','✿'][choice],cx,cy,w*.145,'white');
  }
  const bg=images.bg,k=Math.max(1080/bg.naturalWidth,720/bg.naturalHeight);
  c.drawImage(bg,(1080-bg.naturalWidth*k)/2,(720-bg.naturalHeight*k)/2,bg.naturalWidth*k,bg.naturalHeight*k);
  if(d.room){
   HMRoom1417.backdrop(c,bg,[0,0,1080,490],'wall',d.pattern);
   HMRoom1417.backdrop(c,images.floor,[0,490,1080,230],'floor',d.floorPattern);
  }
  if(d.theme===1||d.theme===5){
   for(let i=0;i<12;i++){
    const x=45+i*90,y=30+40*Math.abs(Math.sin(i*.86));
    c.beginPath();c.moveTo(x-40,y-20);c.lineTo(x+40,y-20);c.lineTo(x,y+36);c.fillStyle=palette[i%4];c.fill();symbol(c,'♥',x,y,23,'white');
   }
  }
  if(d.theme===2||d.theme===3)for(let i=0;i<23;i++)symbol(c,d.theme===2?'✦':'✿',35+i*46,30+i*57%130,20+i%4*7,d.theme===2?'#fffacc':'#ffbacc');
  const cast=Object.keys(images).filter(n=>n.startsWith('person'));
  const w=1020/cast.length;
  cast.forEach((key,i)=>{
   const tiny=key==='personmity',h=tiny?260:cast.length>4?435:510;
   fit(key,30+i*w,cast.length>4?440-h:494-h+34,w,h);
  });
  const fabric=c.createLinearGradient(0,396,0,720);
  fabric.addColorStop(0,'#fff8e8');fabric.addColorStop(.36,palette[d.cloth]);fabric.addColorStop(1,'#fff1fa');
  oval(c,540,672,720,280,fabric,'#eabc63');
  for(let i=0;i<27;i++){const x=i*42,y=401+83*((x-540)/540)**2;symbol(c,'✧',x,y+8,25,'#be8039')}
  oval(c,540,607,410,83,'#fff8f187','#ffebc3');
  for(const x of [178,540,902]){
   oval(c,x,606,128,51,palette[d.plate],'#bc7e35');oval(c,x,603,115,43,'#fffaf1','#eab967');
  }
  for(const x of [327,753]){
   oval(c,x,534,75,22,palette[d.cup],'#d39a45');porcelain('cup',x-61,436,122,104);
   if(d.drink!==null)oval(c,x,463,35,7,['#ffb6b5','#88b453','#ffb734','#803c83'][d.drink],'#ffdc92');
  }
  oval(c,540,505,92,24,palette[d.pot],'#b98240');porcelain('pot',449,353,182,158);
  for(const x of [84,996]){
   if(d.flower===1){c.fillStyle='#fff3ba';c.fillRect(x-12,395,24,84);shine(c,x,383,14,'#ffca44')}
   else{
    oval(c,x,462,30,36,'#ffefdf','#edb769');
    for(let i=0;i<5;i++)symbol(c,d.flower===2?'★':'✿',x-35+i*17,405+Math.abs(i-2)*15,46,['#ff5381','','#ffe771','#fff'][d.flower]);
   }
  }
  for(const f of r.served){
   if(f==='cake'&&d.made){dessert(c,d,540,589,.48);continue}
   fit(f,({cookie:178,cake:540,fruit:902})[f]-105,478,210,155);
  }
  if(d.theme===1&&r.served.includes('cake')){c.fillStyle='#fc75a3';c.fillRect(533,485,14,54);shine(c,540,475,10,'#ffbe42')}
  if(d.theme===4)for(let i=0;i<12;i++)symbol(c,i%3?'✧':'☾',55+i*87,52+Math.sin(i)*22,39,'#fff4b2');
  if(d.theme===3)for(let i=0;i<20;i++)symbol(c,'✿',i*56,675+Math.sin(i)*12,36,palette[i%4]);
  HMRoom1417.frame(c,1080,720,d.frame,[]);
 }
 function paths(d,r,seats){
  const p={bg:'assets/bg-'+backgrounds[d.theme]+'.webp'};
  if(d.room){
   const finish=roomAdapter753('ribbon').read().finish;
   p.bg=roomFinishArt1201('wall',finish.wall);p.floor=roomFinishArt1201('floor',finish.floor);
   d.pattern=/^wallpattern/.test(finish.wall);d.floorPattern=/^floorpattern/.test(finish.floor);
  }
  for(const id of ['cup','pot',...r.served])p[id]='assets/tea-627-'+id+'.png';
  const group=d.theme===5?teaGuests357().filter(f=>f!==r.friend):[];
  for(const f of ['ribbon',r.friend,...group]){
   const host=f==='ribbon',key='person'+f;
   if(f==='mity')p[key]=teaGuest650(f,true);
   else if(d.theme===4)p[key]=host?(HMDress644.read(s.hmDressOwned644).includes(4)?'assets/dress644-4.webp':seats[0]):'assets/'+friendLooks552[f][3];
   else if(d.dress||d.theme===5)p[key]=host?(currentCustomLook1220()?teaRibbon650():sprites240[outfit240()]):'assets/'+friendLook552(f);
   else p[key]=seats[host?0:1];
  }
  return p;
 }
 function stamp(d,x,y){
  if(Math.hypot(x,y)>143||d.marks.length>=150)return;
  const last=d.marks.at(-1);
  if(last&&last[0]===d.tool&&Math.hypot(last[1]-x,last[2]-y)<(d.tool?38:12))return;
  d.marks.push([d.tool,x,y]);
 }
 function kitchen(canvas,d,add,report,again,serve,live){
  const c=canvas.getContext('2d'),recipe=d.recipe;
  canvas.width=540;canvas.height=480;
  canvas.setAttribute('aria-label',recipe.done?'ケーキを かざる':'ボウルで まぜる');
  canvas.className='kitchen1421';
  function redraw(){
   c.clearRect(0,0,540,480);
   oval(c,270,250,225,222,'#ffdca3','#b6803c');oval(c,270,241,220,217,'#fffaf3','#ffe191');
   if(recipe.done){dessert(c,d,270,236,1.08);return}
   oval(c,270,240,195,190,'#ffe2eb','#da9d80');
   if(recipe.mixed.length)oval(c,270,240,167,164,d.mix>=1?'#ffdfa2':'#fff1c3');
   recipe.mixed.forEach((id,i)=>{
    for(let j=0;j<4;j++){
     const a=i*2.1+j*.18+d.mix*8;
     oval(c,270+Math.cos(a)*80,240+Math.sin(a)*80,44*(1-d.mix),36*(1-d.mix),{flour:'#fff',egg:'#ffb126',berry:'#ef4981'}[id]);
    }
   });
   symbol(c,d.mix>=1?'♡':'↻',270,240,84,'#b13c73');
  }
  let pointer=null,angle=null,previous=null;
  function touch(e){
   if(!live()||e.pointerId!==pointer||!canvas.isConnected)return;
   const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*540/rect.width-270,y=(e.clientY-rect.top)*480/rect.height-236;
   if(recipe.done){
    const px=x/1.08,py=y/1.08;
    if(d.tool===0&&previous){
     const [a,b]=previous,n=Math.min(40,Math.ceil(Math.hypot(px-a,py-b)/13));
     for(let j=1;j<n;j++)stamp(d,a+(px-a)*j/n,b+(py-b)*j/n);
    }
    previous=[px,py];stamp(d,px,py);if(d.marks.length>=150)report('いっぱいだよ。もどす ことも できるよ。')}
   else if(recipe.mixed.length===3&&Math.hypot(x,y)>25){
    const a=Math.atan2(y,x);
    if(angle!==null)mix(Math.min(.65,Math.abs(Math.atan2(Math.sin(a-angle),Math.cos(a-angle))))/(Math.PI*3));
    angle=a;
   }
   redraw();
  }
  canvas.onpointerdown=e=>{if(pointer!==null||!live()||!canvas.isConnected)return;pointer=e.pointerId;canvas.setPointerCapture(pointer);touch(e)};
  canvas.onpointermove=touch;
  canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{if(e.pointerId===pointer)pointer=angle=previous=null};
  let bake;
  function mix(n){
   d.mix=Math.min(1,d.mix+n);bake.disabled=d.mix<1;
   report(d.mix>=1?'ふんわり！ やいて みよう！':'くるくる まぜよう！ '+Math.floor(d.mix*100)+'％');redraw();
  }
  if(!recipe.done){
   if(recipe.mixed.length<3){
    report('ざいりょうを ボウルに いれよう！');
    HMBake359.ingredients.forEach((id,i)=>{
     const b=add(['こむぎこ','たまご','いちご'][i],()=>{d.recipe=HMBake359.add(recipe,id);again()});
     b.disabled=recipe.mixed.includes(id);
    });
   }else{
    add('スプーンで まぜる',()=>mix(.25));
    bake=add('ケーキを やく',()=>{if(d.mix>=1){d.recipe=HMBake359.bake(recipe);again()}});
    mix(0);
   }
  }else{
   report(d.tool===0?'ケーキを なぞって クリームを しぼろう！':'ケーキを タッチして '+['','いちご','チョコ','ほし','ハート'][d.tool]+'を のせよう！');
   add(['いちご','チョコ','レモン'][d.kind]+' ケーキ ›',()=>{d.kind=(d.kind+1)%3;again()});
   ['クリーム','いちご','チョコ','ほし','ハート'].forEach((word,i)=>{
    add(word,()=>{d.tool=i;again()}).setAttribute('aria-pressed',String(d.tool===i));
   });
   add('ひとつ もどす',()=>{d.marks.pop();redraw()});
   add('おまかせの かざり',()=>{for(let j=0;j<10;j++)stamp(d,110*Math.cos(.628*j),110*Math.sin(.628*j));redraw()});
   add('テーブルへ はこぶ',serve).classList.add('main1421');
  }
  redraw();
 }
 function mount(panel,r,m){
  if(!r||m?.owner!==s||!panel||panel.querySelector('.party1421'))return;
  const tea=panel.querySelector('.tea622'),stage=tea?.querySelector('.teaStage622'),controls=tea?.querySelector('.sceneTeaControls714');
  if(!stage||!controls)return;
  const d=m.party??=fresh(),f=r.friend,name=teaName357(f);
  const seats=[...stage.querySelectorAll(':scope > img')].map(im=>im.getAttribute('src'));
  const root=E('section','party1421'),nav=E('nav'),view=E('div','view1421'),side=E('div','side1421'),note=E('div','note1421'),tools=E('div','tools1421');
  const food=controls.querySelector('.teaFood622'),chat=controls.querySelector('.teaChat695'),speech=controls.querySelector('.teaSpeech622'),quick=controls.querySelector('.teaBake695');
  const end=[...controls.querySelectorAll('button.teaFriend700,button[onclick="teaMenu357()"]')];
  const live=()=>m===teaMemory361&&m.owner===s&&teaRun357===r&&root.isConnected&&!document.hidden&&matchMedia('(orientation:landscape)').matches;
  const btn=(t,fn)=>{const b=E('button','',t);b.type='button';b.onclick=()=>{if(live()&&b.isConnected&&!b.disabled)fn()};return b};
  const add=(t,fn)=>{const b=btn(t,fn);tools.append(b);return b};
  const report=t=>{note.textContent=t};
  const say=t=>{if(s.storyAutoVoice611!==false)speak(t,name)};
  const imageCache=new Map();
  function image(path){
   if(!imageCache.has(path)){
    const im=new Image();im.src=path;
    imageCache.set(path,im.decode().then(()=>im).catch(err=>{imageCache.delete(path);throw err}));
   }
   return imageCache.get(path);
  }
  const pages=[['serve','おやつ'],['table','かざる'],['chat','おはなし'],['party','パーティー'],['photo','しゃしん']];
  const back=panel.querySelector('.teaBack739'),home=panel.querySelector('.teaTop1049');
  if(back)nav.append(back);
  for(const [id,title] of pages){const b=btn(title,()=>show(id));b.dataset.page=id;nav.append(b)}
  if(home)nav.append(home);
  note.setAttribute('role','status');side.append(note,tools);root.append(nav,view,side);tea.replaceChildren(root);
  let ticket=0;
  function show(page){
   const seq=++ticket;
   tools.replaceChildren();tools.scrollTop=0;view.replaceChildren();note.replaceChildren();
   nav.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.page===page)));
   const canvas=E('canvas');view.append(canvas);canvas.width=1080;canvas.height=720;
   canvas.setAttribute('aria-label',name+'と '+themes[d.theme]);
   if(page==='bake'){
    kitchen(canvas,d,add,report,()=>show('bake'),()=>{d.made=true;m.baked=true;teaServe357('cake')},live);
    add('おやつへ もどる',()=>show('serve'));return;
   }
   let done=false;
   const sources=paths(d,r,seats);
   Promise.all(Object.entries(sources).map(async([key,path])=>[key,await image(path)])).then(entries=>{
    if(seq!==ticket||!canvas.isConnected)return;
    scene(canvas.getContext('2d'),d,r,Object.fromEntries(entries));done=true;
   }).catch(()=>{if(seq===ticket&&canvas.isConnected){report('えを よみこめなかったよ。');tools.prepend(btn('もういちど よむ',()=>show(page)))}});
   const cycle=(label,key,values)=>add(label+'・'+values[d[key]]+' ›',()=>{
    d[key]=(d[key]+1)%values.length;
    if(key==='cloth'||key==='flower')d[key+'Set']=true;
    show(page);
   });
   function face(happy){
    const im=E('img','face1421');
    im.src=f==='mity'&&HMMityGrowth913.stage(careRead512(s.care512))===2?'assets/mity913-fairy.webp':'assets/'+tastes[f][happy?3:4]+'.webp';
    im.alt=name;view.append(im);
    if(happy)for(let i=0;i<5;i++){const spark=E('i','spark1421',i%2?'♥':'✦');spark.style.left=(55+9*i)+'%';spark.style.animationDelay=i*.11+'s';view.append(spark)}
   }
   if(page==='serve'){
    const favorite=r.served.at(-1)===HMTea358.guests[f][0]||d.made&&r.served.at(-1)==='cake';
    if(favorite||r.finished&&d.gain===2)face(true);
    if(speech)note.append(speech);
    if(d.made&&r.served.at(-1)==='cake')tools.append(E('strong','','♡ てづくりの ケーキ、ありがとう！'));
    if(!r.finished){
     if(!r.served.includes('cake')){
      add('♡ ケーキを つくる',()=>show('bake')).classList.add('main1421');
      if(quick){quick.textContent='かんたん ケーキ';tools.append(quick)}
     }
     if(food)tools.append(food);
     tools.append(E('p','',name+'に おやつを どうぞ　'+r.served.length+' / 3'));
     if(d.drink===null)add('のみものを えらぶ',()=>show('table'));
    }else{
     if(!m.saved)add('ほぞんを やりなおす',()=>{finish(r,m);show('serve')});
     tools.append(E('strong','',m.saved?(d.gain?'♡ なかよし ＋'+d.gain:'♡ なかよし まんたん！'):'ほぞん できなかったよ。'));
     add('きねん さつえい',()=>show('photo'));tools.append(...end);
    }
   }
   if(page==='table'){
    const [drink,cloth,flower]=tastes[f];
    report(name+'「'+drinks[drink]+'と '+colors[cloth]+'いろ、それに '+flowers[flower]+'が すき！」');
    cycle('クロス','cloth',colors);cycle('カップ','cup',colors);cycle('おさら','plate',colors);cycle('ポット','pot',colors);cycle('かざり','flower',flowers);
    for(const [i,t] of drinks.entries())add(t,()=>{d.drink=i;show('table');const line=drink===i?'わあ、だいすきな '+t+'！':'ありがとう！ いっしょに のもうね。';report(name+'「'+line+'」');say(line)}).setAttribute('aria-pressed',String(d.drink===i));
    if(likes(f,d))face(true);
   }
   if(page==='chat'){
    report(name+'と おはなししよう！');
    for(const [i,row] of chats[f].entries()){
     add(row[0],()=>{d.chat=[i,0];show('chat');say(row[0])});
    }
    if(d.chat){
     const [i,j]=d.chat,row=chats[f][i];report(name+'「'+row[j]+'」');face(j===2||j===6);
     for(let k=1;k<row.length;k+=2)add(row[k],()=>{d.chat=[i,k+1];show('chat');say(row[k+1])}).setAttribute('aria-pressed',String(j===k+1));
     add('もういちど きく',()=>speak(row[j],name));
    }
    if(chat)tools.append(chat);
   }
   if(page==='party'){
    const pajamas=HMDress644.read(s.hmDressOwned644).includes(4);
    report(['どんな おちゃかいに する？',name+'、おたんじょうび おめでとう！','きらきらの ほしを さがそう！','はなびらが ひらひら！',pajamas?'パジャマで ゆめの おはなし。':'リボンの ほしの パジャマは おみせに あるよ。','なかまと いっしょに かんぱい！'][d.theme]);
    for(const [i,t] of themes.entries())add(t,()=>{d.theme=i;d.room=false;d.frame=[1,1,2,1,3,2][i];show(page)}).setAttribute('aria-pressed',String(i===d.theme));
    add('おへやの かべと ゆか',()=>{d.room=!d.room;show(page)}).setAttribute('aria-pressed',String(d.room));
   }
   if(page==='photo'){
    report('ふくや わくを えらんで ぱちり！');
    cycle('わく','frame',['なし','ハート','ほし','ゆき']);
    if(d.theme!==4&&d.theme!==5)add(d.dress?'すわる':'きせかえの ふく',()=>{d.dress=!d.dress;show(page)});
    add('しゃしんを ほぞん',()=>{
     if(!done){report('えを よんでいるよ。すこし まってね。');return}
     try{
      canvas.toBlob(blob=>{
       if(seq!==ticket||!live())return;
       if(!blob){report('ほぞん できなかったよ。');return}
       const a=E('a'),url=URL.createObjectURL(blob);
       a.href=url;a.download='heart-mineral-tea-'+Date.now()+'.png';tools.append(a);a.click();a.remove();
       setTimeout(()=>URL.revokeObjectURL(url),60000);report('ほぞんを はじめたよ。ダウンロードを みてね。');
      },'image/png');
     }catch{report('もういちど ためしてね。')}
    }).classList.add('main1421');
    add('おやつへ もどる',()=>show('serve'));
   }
  }
  show('serve');
 }
 return {mount,fresh,finish,paths,stamp,scene,chats,tastes,kitchen,themes};
})();
if(typeof module!=='undefined')module.exports=HMTea1421;
