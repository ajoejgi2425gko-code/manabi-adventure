/* Tea party studio. A draft belongs to one teaMemory361, not a global profile. */
const HMTea1421=(()=>{
 const themes=['いつもの おちゃかい','おたんじょうび','ほしぞら','おはなばたけ','パジャマ','みんなで ぶとうかい'];
 const backgrounds=['tea-623','ball','castle-night','forest','dream-after','ball'];
 const drinks=['いちごミルク','ハーブティー','レモンティー','ぶどうジュース','りんごジュース'];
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
 // Keep recipes as bounded, editable drawing instructions. No bitmap data in profiles.
 const recipes=['ケーキ','クッキー','パフェ','アイス','こうちゃ','ジュース'];
 const slots=['cake','cookie','fruit','fruit',null,null];
 const flavors=['いちご','チョコ','バニラ','ミント','ぶどう'];
 const scoops=['#ff91b9','#a55b41','#fff0ae','#88dcca','#bd90ec'];
 const liquid=['#ff99bf','#92c368','#f7a53c','#8850ae','#ffc746'];
 const stamps=['クリーム','いちご','チョコ','ほし','ハート'];
 const wishes={
  mity:[0,3,5],aqua:[6,1,4],flare:[3,0,2],flora:[2,4,0],luna:[1,6,5],stella:[0,2,3]
 };
 const asks=['いちごを ３つ のせた ケーキが たべたいな！','ほしの クッキーを やいてくれる？','３だんの パフェを いっしょに たべよう！','アイスを ふたつ かさねて ほしいな！','こうちゃを いれて いっしょに ひとやすみしよう！','ジュースを つくって かんぱいしよう！'];
 function request(f){
  const n=s.teaVisits1422?.[f],list=wishes[f];
  return list[Number.isSafeInteger(n)&&n>=0?n%list.length:0];
 }
 function invitation(f,btn=(text,onclick,cls)=>Object.assign(E('button',cls,text),{type:'button',onclick})){
  const owner=s,b=btn('♡ おちゃかいの おさそい',()=>{if(b.isConnected&&owner===s&&teaGuests357().includes(f))teaStart357(f)},'invite1422');
  b.append(E('small','',teaName357(f)+'「'+promptFor(f,request(f))+'」'));return b;
 }
 function nextInvitation(){
  const available=teaGuests357(),previous=HMMemory361.read(s.hmTeaMemory361)[0]?.friend;
  return invitation(available[(available.indexOf(previous)+1)%available.length]);
 }
 function reply(r,m,food){
  const art=m?.party?.plates?.[food];
  if(art?.type===2||art?.type===3){
   const reactions={
    mity:['パフェの てっぺん、ひとくち ちょうだい！','ひんやり！ おくちで とけちゃった！'],
    aqua:['パフェの なかに きれいな しまもようが みえるね。','なみの あわみたいに なめらかだね！'],
    flare:['パフェの いちばん したまで いっきに たべちゃいそう！','つめたーい！ ダンスの あとに ぴったり！'],
    flora:['パフェが おはなばたけみたいね。','アイスが つぼみみたいで かわいい！'],
    luna:['パフェを すくうたびに あじが かわるのね。','まるい おつきさまを たべているみたい。'],
    stella:['ほうせきみたいな パフェね！','まあるい アイスに ほしを かざりたいわ！']
   };
   return reactions[r.friend][art.type-2];
  }
  return HMTea358.reply(r.friend,food,false);
 }
 function promptFor(f,q){return q===6?colors[tastes[f][1]]+'いろの カップで おちゃを のみたいな！':asks[q]}
 function matches(d){
  if(d.wish===6)return d.cup===tastes[d.guest][1]&&d.cupSet;
  const a=d.works[d.wish];if(!a)return false;
  return [()=>a.marks.filter(p=>p[0]===1).length>=3,()=>a.shape===1,()=>a.layers.length>=3,()=>a.layers.length>=2,()=>true,()=>true][d.wish]();
 }
 const blank=type=>({type,kind:0,shape:0,cut:false,layers:[],marks:[],tool:1,stir:0});
 const integer=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
 function validArt(a){
  return !!a&&integer(a.type,5)&&integer(a.kind,2)&&integer(a.shape,2)&&Array.isArray(a.layers)&&a.layers.length<=5&&a.layers.every(n=>integer(n,4))&&
   Array.isArray(a.marks)&&a.marks.length<=150&&a.marks.every(p=>Array.isArray(p)&&p.length===3&&integer(p[0],4)&&p.slice(1).every(Number.isFinite)&&Math.hypot(p[1],p[2])<=144)&&
   (a.type===0||a.type===1&&a.cut===true||a.type===2&&a.layers.length>=2||a.type===3&&a.layers.length>=1&&a.layers.length<=3||a.type>=4&&a.kind<=1&&a.stir===3);
 }
 function copyArt(a){
  return {type:a.type,kind:a.kind,shape:a.shape,cut:a.cut===true,stir:a.stir,layers:[...a.layers],marks:a.marks.map(([t,x,y])=>[t,Math.round(x*10)/10,Math.round(y*10)/10])};
 }
 function book(){
  const raw=s.teaBook1422;
  const read=(v,n)=>Array.isArray(v)?v.filter(validArt).slice(0,n).map(copyArt):[];
  return {latest:read(raw?.latest,6),stars:read(raw?.stars,18),likes:{...raw?.likes}};
 }
 function remember(a,f,star=false){
  if(!validArt(a))return false;
  const b=book(),art=copyArt(a);
  b.latest=[art,...b.latest.filter(x=>x.type!==art.type)];
  if(star){
   const key=JSON.stringify(art);
   b.stars=b.stars.filter(x=>JSON.stringify(x)!==key);
   if(b.stars.length>=18)return false;
   b.stars.unshift(art);
  }
  if(f&&Object.hasOwn(wishes,f)&&(wishes[f].includes(a.type)||slots[a.type]===HMTea358.guests[f][0]||a.type>=4&&drinkId(a)===tastes[f][0]))b.likes[f]=(b.likes[f]|0)|(1<<a.type);
  return commitFields1399({teaBook1422:b});
 }
 function cutter(c,shape){
  c.beginPath();
  if(shape===0)c.arc(0,0,169,0,Math.PI*2);
  if(shape===1)for(let i=0;i<10;i++){
   const a=Math.PI*i/5-Math.PI/2,r=i%2?100:190;
   c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
  }
  if(shape===2){c.moveTo(0,161);c.bezierCurveTo(-300,-36,-116,-221,0,-103);c.bezierCurveTo(116,-221,300,-36,0,161)}
  c.closePath();
 }
 function treat(c,a,x,y,k){
  if(!a.type)return dessert(c,a,x,y,k);
  c.save();c.translate(x,y);c.scale(k,k);
  if(a.type===1){
   cookie(c,a);
  }else if(a.type===2||a.type>=4){
   const glass=()=>{c.beginPath();c.moveTo(-127,-144);c.lineTo(127,-144);c.lineTo(81,145);c.lineTo(-81,145);c.closePath()};
   oval(c,0,155,103,16,'#fff9e0','#c89e48');
   glass();c.fillStyle='#fffaffb0';c.fill();c.save();c.clip();
   if(a.type===2){
    a.layers.forEach((n,i)=>{
     c.fillStyle=scoops[n];c.fillRect(-130,93-53*i,260,54);
     oval(c,0,93-53*i,121,13,scoops[n],'#fff6e1');
     for(let j=-2;j<=2;j++)symbol(c,i%2?'✦':'♥',j*32,119-i*53,20,'#fff3de');
    });
   }else{
    c.fillStyle=liquid[drinkId(a)];c.fillRect(-130,-100,260,250);
    for(let i=0;i<7;i++)shine(c,Math.sin(i*2+a.stir)*72,101-i*31,13,'#ffea8b');
    c.strokeStyle='#b67541';c.lineWidth=11;c.beginPath();c.moveTo(0,22);c.lineTo(Math.sin(a.stir*2)*104,-186);c.stroke();
   }
   c.fillStyle='#ffffff83';c.fillRect(-76,-145,14,290);c.restore();glass();c.strokeStyle='#cd9747';c.lineWidth=7;c.stroke();
   oval(c,0,-144,127,17,'#ffffff77','#dba64b');
  }else{
   oval(c,0,122,132,36,'#ffc266','#b7653d');
   a.layers.forEach((n,i)=>{
    const b=a.layers.length===1?0:[-59,59,0][i],h=i===2?-81:56;
    shine(c,b,h,82,scoops[n]);for(let j=-2;j<=2;j++)oval(c,b+28*j,h+52,17,14,scoops[n]);
   });
   c.fillStyle='#f2bbdc';c.beginPath();c.moveTo(-143,108);c.lineTo(143,108);c.lineTo(95,174);c.lineTo(-95,174);c.fill();
   symbol(c,'♡  ✦  ♡',0,137,34,'#af4376');
  }
  toppings(c,a);c.restore();
 }
 function drinkId(a){return a.type===4?a.kind+1:a.kind?3:4}
 function workshop(canvas,a,add,report,refresh,complete,live){
  const c=canvas.getContext('2d');canvas.width=540;canvas.height=480;canvas.className='kitchen1421';
  canvas.setAttribute('aria-label',recipes[a.type]+'を つくる');
  function draw(){
   c.clearRect(0,0,540,480);oval(c,270,240,230,215,'#fff8eb','#dbac52');treat(c,a,270,240,1);
  }
  function tap(e){
   if(!live()||!canvas.isConnected)return;
   const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*540/b.width-270,y=(e.clientY-b.top)*480/b.height-240;
   if(a.type===1&&!a.cut){a.cut=true;refresh();return}
   if(a.type>=4){stir();return}
   if(a.type===1){c.save();c.translate(270,240);cutter(c,a.shape);const inside=c.isPointInPath(x+270,y+240);c.restore();if(!inside)return}
   stamp(a,x,y);draw();
  }
  canvas.onpointerdown=tap;
  const stir=()=>{if(a.stir<3){a.stir++;refresh()}};
  const option=(label,selected,fn)=>add(label,()=>{fn();refresh()}).setAttribute('aria-pressed',String(selected));
  if(a.type===1&&!a.cut){
   report('かたを えらんで きじを タッチ！');
   ['まる','ほし','ハート'].forEach((t,i)=>option(t,a.shape===i,()=>a.shape=i));
   add(['バター','ココア','いちご'][a.kind]+'あじ ›',()=>{a.kind=(a.kind+1)%3;refresh()});
   add('かたを ぬく',()=>{a.cut=true;refresh()});
  }else if(a.type>=4){
   report(a.stir===3?'おいしく できたよ！':'スプーンで まぜよう　'+a.stir+' / 3');
   (a.type===4?['ハーブティー','レモンティー']:['りんごジュース','ぶどうジュース']).forEach((label,i)=>option(label,a.kind===i,()=>{a.kind=i;a.stir=0}));
   add('くるくる まぜる',stir).disabled=a.stir===3;
  }else{
   if(a.type===2||a.type===3){
    const max=a.type===2?5:3;
    report(a.type===2?'すきな あじを ２〜５だん かさねよう！':'すきな アイスを ３つまで すくおう！');
    flavors.forEach((label,i)=>{add(label,()=>{a.layers.push(i);refresh()}).disabled=a.layers.length>=max});
    add('１だん もどす',()=>{a.layers.pop();refresh()}).disabled=!a.layers.length;
   }else report('かざりを えらんで クッキーを タッチ！');
   toolsForMarks();
  }
  function toolsForMarks(){
   stamps.forEach((label,i)=>option('＋ '+label,a.tool===i,()=>a.tool=i));
   add('かざりを もどす',()=>{a.marks.pop();draw()});
  }
  if(validArt(a))add(a.type>=4?'カップに そそぐ':'テーブルへ はこぶ',complete).classList.add('main1421');
  add('つくりなおす',()=>{Object.assign(a,blank(a.type));refresh()});
  draw();
 }
 function likes(f,d){
  const [drink,cloth,flower]=tastes[f];
  return d.drink===drink||d.clothSet&&d.cloth===cloth||d.flowerSet&&d.flower===flower||d.food===HMTea358.guests[f][0];
 }
 function finish(r,m){
  if(!r?.finished||!m||m.owner!==s||m.saved||r!==teaRun357||m!==teaMemory361)return;
  const d=m.party??=fresh(),f=r.friend;
  const favorite=likes(f,{...d,food:r.served[0]});
  const bonus=(favorite||m.baked||d.thanked||(d.works&&matches(d)))?2:1;
  const changes={hmTeaMemory361:HMMemory361.add(s.hmTeaMemory361,{friend:f,outfit:m.outfit,baked:m.baked})};
  const visits=s.teaVisits1422?.[f];
  changes.teaVisits1422={...s.teaVisits1422,[f]:Number.isSafeInteger(visits)&&visits>=0?(visits+1)%3:1};
  let old,next;
  if(f==='mity'){
   old=mityBond1413(s);next=Math.min(Number.MAX_SAFE_INTEGER,old+bonus);changes.mityBond1413=next;
  }else{
   const p=s.friends1423?.[f]||{};changes.friends1423={...s.friends1423,[f]:{...p,teas1473:(Number.isSafeInteger(p.teas1473)?p.teas1473:0)+1}};
   const life=hmState().life;old=life.bonds[f]||0;next=Math.min(HMLife.bondMax,old+bonus);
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
 // All sizes are in recipe coordinates. Keep the same silhouette for cutting and hit testing.
 function glaze(c,r,colors){
  const g=c.createLinearGradient(-r*.45,-r,r*.45,r);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  return g;
 }
 function jewel(c,heart,x,y,size){
  c.save();if(x||y)c.translate(x,y);c.scale(size/190,size/190);
  cutter(c,heart?2:1);c.lineJoin='round';
  c.fillStyle=glaze(c,175,heart?['#ffedf9','#ff77ab','#ce185d','#ff92bb']:['#fffffa','#fff280','#e58c25','#ffed7c']);
  c.fill();c.lineWidth=18;c.strokeStyle='#b96725';c.stroke();
  c.lineWidth=10;c.strokeStyle='#ffed9a';c.stroke();
  oval(c,-54,-59,23,15,'#fffafa');c.restore();
 }
 function cookie(c,a){
  const shape=a.cut?a.shape:0;
  const dough=[['#fff1bf','#f9c066','#b55b25'],['#e9ad83','#a45639','#572a20'],['#ffe2d3','#ff9994','#bf5240']][a.kind];
  c.lineJoin='round';
  c.save();c.translate(0,9);cutter(c,shape);c.fillStyle=dough[2];c.fill();c.restore();
  cutter(c,shape);c.fillStyle=glaze(c,180,dough);c.fill();
  c.strokeStyle=dough[2];c.lineWidth=7;c.stroke();c.clip();
  for(let i=1;i<68;i++){
   const r=19*Math.sqrt(i);
   oval(c,Math.cos(i*2.4)*r,Math.sin(i*2.4)*r,2.8,2,i%2?'#74341544':'#ffefbc88');
  }
  c.save();c.scale(.89,.89);cutter(c,a.shape);
  c.lineWidth=13;c.strokeStyle='#97421677';c.stroke();
  c.lineWidth=8;c.strokeStyle=a.cut?'#fffbec':'#fff';c.stroke();
  c.restore();
  if(a.cut){
   c.save();c.scale(.8,.8);cutter(c,shape);c.lineCap='round';
   c.setLineDash([.5,17]);c.lineWidth=6;c.strokeStyle='#fff6bd';c.stroke();c.restore();
  }
 }
 function dessert(c,d,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  const icing=[['#fff0f5','#ffb6ce','#ea6996'],['#d69978','#964934','#522035'],['#fffef1','#ffeba5','#edac56']][d.kind];
  oval(c,0,20,188,176,glaze(c,180,['#fff4cc','#ecaa56','#ad5324']),'#dc893c');
  oval(c,0,12,187,176,'#fff1d7');
  oval(c,0,0,184,176,glaze(c,176,icing),'#ffdb89');
  oval(c,0,0,149,143,'#ffffff12','#fff5cf');
  for(let i=0;i<32;i++){
   c.save();c.rotate(i*Math.PI/16);c.translate(0,-165);
   oval(c,0,0,18,16,glaze(c,16,['#fff','#fff4e6','#eab18e']));
   oval(c,-4,-4,10,6,'#fffdf5');
   if(i%4===0)jewel(c,true,0,0,14);
   else oval(c,0,0,5,5,glaze(c,5,['#fff6bc','#e89932']));
   c.restore();
  }
  toppings(c,d);c.restore();
 }
 function toppings(c,d){
  for(const [tool,a,b] of d.marks){
   c.save();c.translate(a,b);
   if(tool===0){
    for(let i=0;i<6;i++){c.rotate(Math.PI/3);oval(c,8,0,11,8,'#fffdf8','#f7e0d2')}
    oval(c,0,0,9,9,'#fff');
   }else if(tool===1){
    c.beginPath();c.moveTo(0,22);c.bezierCurveTo(-9,22,-36,-20,0,-16);c.bezierCurveTo(36,-20,9,22,0,22);
    c.fillStyle=glaze(c,19,['#ffb6ac','#ff375b','#b81639']);c.fill();
    for(const i of [-1,0,1])oval(c,8*i,-15+3*Math.abs(i),7,4,'#69a65e');
    oval(c,-9,-6,4,3,'#ffdfd2');
    for(const i of [-8,0,8])oval(c,i,5,1.5,2.5,'#ffefa0');
   }else if(tool===2){
    c.rotate(-.25);c.fillStyle='#542635';c.fillRect(-21,-14,42,28);
    for(const i of [-18,1]){c.fillStyle='#995440';c.fillRect(i,-11,16,22);c.fillStyle='#e3a482';c.fillRect(i,-11,16,3)}
   }else jewel(c,tool===4,0,0,21);
   c.restore();
  }
 }
 // Serve the actual recipe. Keep the intact version for photographs and the book.
 const place={cake:540,cookie:178,fruit:902};
 function dish(c,d,f,images,bites=0){
  const a=d.plates?.[f],x=place[f];
  c.save();
  if(bites){
   const edge=x+104-53*bites;
   c.beginPath();c.moveTo(x-129,460);c.lineTo(edge,460);
   for(let j=0;j<8;j++)c.quadraticCurveTo(edge-21,473+j*26,edge,486+j*26);
   c.lineTo(x-129,680);c.closePath();c.clip();
  }
  if(a)treat(c,a,x,574,.49);
  else if(f==='cake'&&d.made)dessert(c,d,540,589,.48);
  else HMRoom1417.fit(c,images[f],x-105,478,210,155);
  c.restore();
 }
 function enjoy(c,d,r,images,action,time){
  const sip=action==='drink',x=place[action],head=images.smile;
  const bite=Math.min(2,Math.floor(time/710)),portion=sip?0:bite+Number(time-bite*710>145);
  const phase=sip?Math.max(0,Math.min(1,(time-1030)/790)):Math.min(1,(time-bite*710)/710);
  const lift=Math.sin(phase*Math.PI*.98);
  scene(c,d,r,images,{action,portion,time,lift});
  const chew=time>=(sip?1660:440)&&lift<.83;
  const y=178+(chew?Math.sin(time*.032)*5:0);
  c.save();oval(c,857,y,137,137,'#fff5e0','#e4b54c');c.clip();
  const size=Math.min(head.naturalWidth,head.naturalHeight,head.naturalHeight*(r.friend==='mity' ? .95 : .46));
  c.drawImage(head,(head.naturalWidth-size)/2,0,size,size,720,y-137,274,274);
  c.restore();
  const rise=Math.min(1,phase*1.7),fall=Math.max(0,(phase-.65)/.35),u=rise-fall;
  if(!sip){
   c.save();c.translate(x+(848-x)*u,558-337*u-Math.sin(u*Math.PI)*65);c.rotate(-.6);
   c.fillStyle='#bd7d38';c.fillRect(-6,0,12,114);oval(c,0,0,26,38,'#fff0bf','#c6893c');
   if(phase<.63){shine(c,0,0,22,action==='cookie'?'#e8a94e':'#ff97b1');symbol(c,'♥',0,0,20,'#fff')}
   c.restore();
  }else if(time>=1030){
   c.save();c.translate(753+99*u,492-251*u);c.rotate(-u*.48);
   HMRoom1417.fit(c,images.cup,-78,-56,156,112);c.restore();
  }
  if(time>1800)for(let i=0;i<7;i++){
   const z=(time-1800)/850;
   symbol(c,i%2?'✦':'♥',678+i*59,335-z*206+Math.sin(i)*27,29+z*19,i%2?'#ffe065':'#ff4799');
  }
  symbol(c,time>=2070?'おいしい！':sip?(time<1030?'とくとく…':'ごくっ！'):'もぐもぐ…',847,362,34,'#872553');
 }
 function playback(canvas,d,r,images,action,live){
  const c=canvas.getContext('2d');
  if(!action||typeof requestAnimationFrame!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches){scene(c,d,r,images);return}
  let last=0,elapsed=0;
  function draw(now){
   if(!canvas.isConnected||teaRun357!==r)return;
   if(!live()){last=0;requestAnimationFrame(draw);return}
   if(last)elapsed+=Math.min(90,now-last);
   last=now;
   if(elapsed>=2700){scene(c,d,r,images,action==='drink'?null:{action,portion:3});return}
   enjoy(c,d,r,images,action,elapsed);requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
 }
 function scene(c,d,r,images,motion=null){
  const fit=(key,...rect)=>HMRoom1417.fit(c,images[key],...rect);
  function porcelain(key,x,y,w,h){
   const choice=d[key];
   if(choice===0){fit(key,x,y,w,h);return}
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
   c.save();c.translate(x,606);
   oval(c,0,0,128,51,glaze(c,52,['#fff9de',palette[d.plate],'#fff6ea']),'#bc7e35');
   oval(c,0,-3,115,43,'#fffaf1','#eab967');
   for(let n=-5;n<=5;n++)oval(c,122*Math.sin(n*.26),46*Math.cos(n*.26),3,3,'#fffbef');
   jewel(c,true,0,47,12);c.restore();
  }
  for(const x of [327,753]){
   oval(c,x,534,75,22,palette[d.cup],'#d39a45');
   if(motion?.action==='drink'&&x===753&&motion.time>=1030)continue;
   porcelain('cup',x-61,436,122,104);
   if(d.drink!==null){
    const fill=motion?.action==='drink'&&x===753?Math.max(0,Math.min(1,(motion.time-350)/550)):1;
    oval(c,x,463,35*fill,7*fill,liquid[d.drink],'#ffdc92');
   }
  }
  oval(c,540,505,92,24,palette[d.pot],'#b98240');
  if(motion?.action==='drink'&&motion.time<1030){
   const t=motion.time,v=Math.max(0,Math.min(1,t/330,(1030-t)/220));
   c.save();c.translate(540+107*v,432-118*v);c.rotate(.67*v);c.scale(-1,1);porcelain('pot',-91,-79,182,158);c.restore();
   if(t>=330&&t<842){
    c.beginPath();c.moveTo(723,332);c.quadraticCurveTo(752,342,753,463);c.strokeStyle=liquid[d.drink];c.lineWidth=9;c.stroke();
   }
  }else porcelain('pot',449,353,182,158);
  for(const x of [84,996]){
   if(d.flower===1){c.fillStyle='#fff3ba';c.fillRect(x-12,395,24,84);shine(c,x,383,14,'#ffca44')}
   else{
    oval(c,x,462,30,36,'#ffefdf','#edb769');
    for(let i=0;i<5;i++)symbol(c,d.flower===2?'★':'✿',x-35+i*17,405+Math.abs(i-2)*15,46,['#ff5381','','#ffe771','#fff'][d.flower]);
   }
  }
  for(const f of r.served)dish(c,d,f,images,motion?.action===f?motion.portion:0);
  if(d.theme===1&&r.served.includes('cake')&&!(motion?.action==='cake'&&motion.portion)){c.fillStyle='#fc75a3';c.fillRect(533,485,14,54);shine(c,540,475,10,'#ffbe42')}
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
  d.guest=f;d.wish??=request(f);d.works??={};d.plates??={};d.drafts??={};
  let active=1,selected=null;
  const thanks={mity:'うわあ！ おねがい、かなったよ！',aqua:'おぼえていて くれたのね。うれしい！',flare:'やったあ！ おどりたく なっちゃう！',flora:'ありがとう。おはなみたいに えがおに なるね！',luna:'ふふっ、ゆめが かなったわ。',stella:'すてき！ おほしさまに おねがいした とおりだわ！'};
  function celebrate(){
   if(!d.thanked&&matches(d)){d.thanked=true;say(thanks[f])}
  }
  function deliver(a,again){
   if(!live()||!validArt(a))return;
   const slot=slots[a.type];
   if(!remember(a,f)){report('ほぞん できなかったよ。もういちど はこんでね。');return}
   const art=copyArt(a);
   d.works[a.type]=art;d.action=slot||'drink';
   if(slot)d.plates[slot]=art;else d.drink=drinkId(art);
   if(a.type===0){d.made=true;m.baked=true}
   if(!again)delete d.drafts[a.type];
   if(slot&&!r.served.includes(slot)&&!r.finished){teaServe357(slot);return}
   show('serve');
  }
  function startMaker(type){
   if(type===0){show('bake');return}
   active=type;d.drafts[type]??=blank(type);show('make');
  }
  function saveStar(a){
   if(!validArt(a))return;
   if(remember(a,null,true))report('♡ おきにいりに のこしたよ！');
   else report(book().stars.length>=18?'いっぱいだよ。ずかんで おきにいりを へらしてね。':'ほぞん できなかったよ。もういちど ためしてね。');
  }
  function library(){
   const b=book(),shelf=E('div','shelf1422');view.replaceChildren(shelf);
   const liked=b.likes[f]|0;
   report('レシピ '+b.latest.length+' / 6　♡ '+b.stars.length+' / 18');
   function card(a,i,star){
    const tile=btn('',()=>{if(!a){startMaker(i);return}selected={art:a,star};show('detail')});
    tile.className='tile1422';
    const pic=E('canvas');pic.width=240;pic.height=210;
    if(a)treat(pic.getContext('2d'),a,120,107,.51);
    else symbol(pic.getContext('2d'),'？',120,105,90,'#ce93ad');
    tile.append(pic,E('strong','',(star?'♡ ':'')+recipes[i]));shelf.append(tile);
   }
   recipes.forEach((_,i)=>card(b.latest.find(a=>a.type===i),i,false));
   b.stars.forEach(a=>card(a,a.type,true));
   tools.append(E('strong','',name+'の すきな おやつ'),E('p','',recipes.filter((t,i)=>liked&(1<<i)).join('・')||'すきな ものを つくると ここに のるよ！'));
   add('おかしを つくる',()=>show('menu'));add('おやつへ',()=>show('serve'));
  }
  function detail(canvas){
   const {art,star}=selected;
   canvas.width=540;canvas.height=480;canvas.className='kitchen1421';treat(canvas.getContext('2d'),art,270,240,1.08);
   report(recipes[art.type]+'　'+(art.layers.length?art.layers.map(i=>flavors[i]).join('・'):art.type>=4?drinks[drinkId(art)]:'かざり '+art.marks.length+'こ'));
   add('これを もういちど だす',()=>deliver(art,true)).classList.add('main1421');
   if(!star)add('♡ おきにいりに のこす',()=>saveStar(art));
   else{
    const remove=add('♡ を はずす',()=>{
     if(!remove.dataset.confirm){remove.dataset.confirm='yes';remove.textContent='ほんとうに はずす？';return}
     const b=book();b.stars=b.stars.filter(a=>JSON.stringify(a)!==JSON.stringify(art));
     if(commitFields1399({teaBook1422:b}))show('book');else report('もういちど ためしてね。');
    });
   }
   add('かざりを かえる',()=>{
    if(art.type===0){
     Object.assign(d,{kind:art.kind,marks:copyArt(art).marks,recipe:{mixed:[...HMBake359.ingredients],done:true},mix:1});
    }else d.drafts[art.type]={...copyArt(art),tool:1};
    startMaker(art.type);
   });
   add('ずかんへ',()=>show('book'));
  }
  const pages=[['serve','おやつ'],['menu','つくる'],['book','ずかん'],['table','かざる'],['chat','おはなし'],['party','パーティー'],['photo','しゃしん']];
  const back=panel.querySelector('.teaBack739'),home=panel.querySelector('.teaTop1049');
  if(back)nav.append(back);
  for(const [id,title] of pages){const b=btn(title,()=>show(id));b.dataset.page=id;nav.append(b)}
  if(home)nav.append(home);
  note.setAttribute('role','status');side.append(note,tools);root.append(nav,view,side);tea.replaceChildren(root);
  let ticket=0,previousPage='';
  function show(page){
   const seq=++ticket,scroll=previousPage===page?tools.scrollTop:0;previousPage=page;
   tools.replaceChildren();tools.scrollTop=0;view.replaceChildren();note.replaceChildren();
   nav.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.page===page)));
   const canvas=E('canvas');view.append(canvas);canvas.width=1080;canvas.height=720;
   canvas.setAttribute('aria-label',name+'と '+themes[d.theme]);
   if(page==='menu'){
    const grid=E('div','shelf1422');view.replaceChildren(grid);
    report('つくりたい ものを えらぼう！');
    recipes.forEach((title,i)=>{
     const b=btn('',()=>startMaker(i));b.className='tile1422';
     const pic=E('canvas');pic.width=240;pic.height=210;
     const a=Object.assign(blank(i),{shape:1,cut:true,layers:[0,3,2],marks:[[1,0,0],[3,44,-45],[0,-54,27]]});
     treat(pic.getContext('2d'),a,120,107,.51);b.append(pic,E('strong','',title));grid.append(b);
    });
    tools.append(E('p','',name+'「'+promptFor(f,d.wish)+'」'));
    add('ずかんへ',()=>show('book'));add('おやつへ',()=>show('serve'));return;
   }
   if(page==='book'){library();return}
   if(page==='detail'){detail(canvas);return}
   if(page==='make'){
    const a=d.drafts[active];
    workshop(canvas,a,add,report,()=>show('make'),()=>deliver(a),live);
    if(validArt(a))add('♡ のこす',()=>saveStar(a));
    add('つくる ものを かえる',()=>show('menu'));tools.scrollTop=scroll;return;
   }
   if(page==='bake'){
    const art=()=>({...blank(0),marks:d.marks,kind:d.kind});
    kitchen(canvas,d,add,report,()=>show('bake'),()=>deliver(art()),live);
    if(d.recipe.done){
     add('♡ のこす',()=>saveStar(art()));
     add('つくりなおす',()=>{Object.assign(d,{marks:[],recipe:HMBake359.start(),kind:0,mix:0,tool:0});show('bake')});
    }
    add('おやつへ もどる',()=>show('serve'));tools.scrollTop=scroll;return;
   }
   let done=false;
   const sources=paths(d,r,seats);
   const action=d.action;d.action=null;
   if(action)sources.smile=f==='mity'&&HMMityGrowth913.stage(careRead512(s.care512))===2?'assets/mity913-fairy.webp':'assets/'+tastes[f][3]+'.webp';
   Promise.all(Object.entries(sources).map(async([key,path])=>[key,await image(path)])).then(entries=>{
    if(seq!==ticket||!canvas.isConnected)return;
    playback(canvas,d,r,Object.fromEntries(entries),action,live);done=true;
   }).catch(()=>{if(seq===ticket&&canvas.isConnected){report('えを よみこめなかったよ。');tools.prepend(btn('もういちど よむ',()=>show(page)))}});
   const cycle=(label,key,values)=>add(label+'・'+values[d[key]]+' ›',()=>{
    d[key]=(d[key]+1)%values.length;
    if(key==='cloth'||key==='flower'||key==='cup')d[key+'Set']=true;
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
    if((!action||typeof requestAnimationFrame==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches)&&(favorite||r.finished&&d.gain===2||d.thanked))face(true);
    celebrate();
    if(d.thanked)tools.append(E('strong','thanks1422',name+'「'+thanks[f]+'」'));
    else add('♡ '+name+'「'+promptFor(f,d.wish)+'」',()=>d.wish===6?show('table'):startMaker(d.wish)).classList.add('wish1422');
    if(speech)note.append(speech);
    if(d.made&&!d.thanked&&r.served.at(-1)==='cake')tools.append(E('strong','','♡ てづくりの ケーキ、ありがとう！'));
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
   if(page==='serve'&&(r.served.length||d.drink!==null)){
    if(r.served.length)add('おかわり',()=>{d.action=r.served.at(-1);show('serve')});
    if(d.drink!==null)add('もう いっぱい',()=>{d.action='drink';show('serve')});
   }
   if(page==='table'){
    const [drink,cloth,flower]=tastes[f];
    report(name+'「'+drinks[drink]+'と '+colors[cloth]+'いろ、それに '+flowers[flower]+'が すき！」');
    cycle('クロス','cloth',colors);cycle('カップ','cup',colors);cycle('おさら','plate',colors);cycle('ポット','pot',colors);cycle('かざり','flower',flowers);
    for(const [i,t] of drinks.entries())add(t,()=>{d.drink=i;d.action='drink';show('table');const line=drink===i?'わあ、だいすきな '+t+'！':'ありがとう！ いっしょに のもうね。';report(name+'「'+line+'」');say(line)}).setAttribute('aria-pressed',String(d.drink===i));
    if(d.thanked||matches(d)){
     celebrate();report(name+'「'+thanks[f]+'」');
    }
    if(!action&&(likes(f,d)||d.thanked))face(true);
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
  if(!d.action&&r.served.length&&d.seen!==r.served.length)d.action=r.served.at(-1);
  d.seen=r.served.length;
  show('serve');
 }
 return {nextInvitation,reply,invitation,blank,validArt,book,remember,request,matches,enjoy,treat,mount,fresh,finish,paths,stamp,scene,chats,tastes,kitchen,themes};
})();
if(typeof module!=='undefined')module.exports=HMTea1421;
