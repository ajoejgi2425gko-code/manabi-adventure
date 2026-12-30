/* Friendship activities. The campaign owns bonds and inventory. Personal messages live with the active profile. */
const HMFriends1423=(()=>{
 const ranks=['おともだち','なかよし','だいのなかよし','しんゆう','ずっとしんゆう'];
 const cast={
  aqua:['いずみ','bg-pond-after','art729-aqua-cheer','かいがら あつめ','なみの おまもり','pond','いっしょに なみの おとを きかない？','ひみつの いりえに、ふたりの なまえを つけたの。','いりえで ひろった かいがらを みせたいな！','どんなに うみが ひろくても、きみの こえは すぐに わかるよ。','なみが ひくと、すなの うえに ちいさな ほしが のこったよ。','こがねいろの さかなに あったよ。つぎは いっしょに さがそうね。','ribbon'],
  flare:['ひろば','bg-ball','art729-flare-joy','リズムダンス','ほのおの リボン','lantern','あたらしい ステップ、いっしょに やろう！','ほんとうは ぶたいに でる まえ、ひざが ふるえるんだ。','ふたりだけの ダンスを つくりに きたよ！','ころんでも わらって おきられるのは、きみが となりに いるからだよ！','あさから くるっと まわったら、ねこも まねしたよ！','あしたは てびょうしに あわせて おどってみようよ。','shell'],
  flora:['はなばたけ','bg-forest','art730-flora-joy','ブーケづくり','はなびらの ブローチ','tree','おはなを いっしょに つみに いかない？','まいあさ、おはなに きみの おはなしを しているの。','ふたりで そだてた おはなが さいたよ！','きみが くれた やさしさ、こんどは わたしが たくさん さかせるね。','つぼみに あさつゆが ひとつ。まるで ほうせきみたい。','ちょうちょが おはなの あいだを おさんぽしていたよ。','page'],
  luna:['つきの にわ','bg-castle-night','art745-luna-cheer','おつきさまの えあわせ','つきの しおり','dream','おつきさまの カード、いっしょに めくろう？','うれしかった ことだけを かく ノートが あるの。きみの ことばも あるよ。','きのうの ゆめの つづき、きいてくれる？','なにも いわなくても、となりに いるだけで ほっとするの。ずっと いっしょね。','こんやの つきは ふねの かたち。どこへ いくのかしら。','ゆめの なかで きみに あったよ。ふたりで そらを とんだの。','seed'],
  stella:['ほしの おか','bg-star-after','art730-stella-joy','せいざつなぎ','ほしくずの ティアラ','star','ふたりで ほしを つないで みましょう！','じつは、いちばんぼしを みるたびに きみの ことを おもうの。','ふたりだけの せいざを みつけたわ！','はなれていても おなじ ほしが みえるわ。これからも ずっと しんゆうね。','ほしの ちずに あたらしい しるしを かいたよ。','おしろの まどから ながれぼしが みえたわ。きみも みた？','amber']
 };
 // Each response is valid and becomes part of the next conversation.
 const chats={
  aqua:[
   ['あめの ひ、なにして あそぶ？','みずたまりを ぴょん！','ちいさな にじが できたね！','まどべで えほん','あめの おとを ききながら よもう。','かさを ならべる','おそろいの しずくが おちてくるよ。'],
   ['すいえいが にがてな こに、どう おしえよう？','てを つなぐ','そばに いると あんしん できるね。','あしから ゆっくり','あせらずに できるね！','みずあそびから','たのしむ ことが いちばんだね。']],
  flare:[
   ['おまつりの いしょう、どれに しよう？','あかい マント','まわると ほのおみたいだね！','きんの くつ','あしもとから きらきらだ！','ピンクの リボン','ふたりで おそろいに しよう！'],
   ['ダンスで しっぱいして、くやしいな。','すこし やすもう','おみずを のんだら ほっとしたよ。','いっしょに れんしゅう','ふたりなら もういちど できそう！','できた ところも あったよ','そうだね。さいしょの ジャンプは だいせいこう！']],
  flora:[
   ['ことりの おうち、どこに おこうかな？','きの えだ','はっぱが やねに なるね。','まどの そば','あさの うたが きこえそう！','おはなの そば','いい かおりで ねむれそうね。'],
   ['おはなに げんきが ないの。どうしよう？','つちを みよう','かわいているね。おみずを あげよう。','ひかげに うつそう','ひざしが つよかったのね。','いっしょに ようすを みよう','ひとりで しんぱいしなくて いいのね。']],
  luna:[
   ['ねむれない よる、どうしてる？','ほしを かぞえる','わたしも いっしょに かぞえるね。','ぬいぐるみを だく','ふわふわで あったかいね。','すきな ほんを よむ','つづきは ゆめで よめるかも。'],
   ['みんなの まえで おはなしするの、きんちょうしちゃう。','わたしも きんちょうするよ','わたしだけじゃ ないのね。','いっしょに れんしゅうしよう','まず きみに きいて ほしいな。','となりに いるよ','きみの かおを みたら おちつきそう。']],
  stella:[
   ['ほしの ちずに、なにを かきこむ？','おしろ','かえる ばしょが すぐ わかるね。','ひみつの みち','ふたりで たんけんしましょう。','ハート','ここを まちあわせに しましょう！'],
   ['みんなの おねがいが ちがうの。どう きめたら いい？','じゅんばんに きこう','だいじな ことが わかりそうね。','まぜて みよう','あたらしい あそびが できそう！','こうたいで えらぼう','みんなの たのしみが ふえるわね。']]
 };
 const tomorrow={
aqua:['いりえに ふねを うかべよう。なにで つくる？','おおきな はっぱ','しずくの おきゃくさんが のったよ！','かいがら','ちいさな カニに ぴったり！','こおり','とける まえに しゅっぱつ！'],
flare:['おどりの さいごの ポーズ、どうする？','てで ハート','ふたりで おおきな ハートに しよう！','ウインク','せえのっ！ あれ、りょうめ とじちゃった！','くるっと おじぎ','スカートが おはなみたいに ひらいたよ！'],
flora:['おはなの みち、どこまで つくる？','いずみまで','アクアを よびに いこう！','おしろまで','まいごに なっても かえれるね。','まあるく ひとまわり','おにわが はなかんむりに なったね！'],
luna:['つきの ふねに のったら どこへ いこう？','くもの うえ','まくらは いらないね。','ほしの うみ','きらきらの さかなが はねたよ。','リボンの おへや','そっと まどを あけておいてね。'],
stella:['あたらしい せいざに なまえを つけましょう。','ミティざ','ほら、みみが ぴょこんと みえるわ！','リボンざ','まんなかの ほしは ピンクね。','しんゆうざ','いちばん ちかい ふたつの ほしが わたしたちね。']
 };
 for(const f of Object.keys(chats))chats[f].push(tomorrow[f]);
 const dailyTopic=()=>day()%2?0:2;
 const gifts={shell:'ひかる かいがら',seed:'にじの たね',page:'ほしの がくふ',amber:'きんいろの いし',ribbon:'つきの リボン'};
 const ranksAt=n=>Math.max(0,Math.min(4,Math.floor(n/5)));
 const available=f=>Object.hasOwn(cast,f)&&HMLife.available(hmState(),f);
 const bond=f=>hmState().life.bonds[f]||0;
 const day=()=>hmState().life.day;
 const data=f=>s.friends1423?.[f]||{};
 const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const name=f=>HMKingdomData.friends[f].name;
 const journal=f=>Array.isArray(data(f).mail)?data(f).mail.filter(x=>x&&typeof x.id==='string'&&typeof x.text==='string').slice(0,32):[];
 const stamp=(id,text)=>({id,text});
 function mail(f){
  const row=cast[f],letters=journal(f);
  const id='day'+day();
  if(!letters.some(x=>x.id===id))letters.unshift(stamp(id,row[10+(day()-1)%2]));
  return letters.slice(0,32);
 }
 function changes(f,fields){
  return {...s.friends1423,[f]:{...data(f),...fields}};
 }
 function gift(f,item){
  if(!available(f)||!Object.hasOwn(gifts,item))return s.friends1423;
  const n=number(data(f).sent)+1;
  const letter=stamp('gift'+n,gifts[item]+'を ありがとう！ '+(HMKingdomData.friends[f].gift===item?'だいすきな ものを おぼえていて くれたのね！':'たいせつに するね。'));
  letter.present=!data(f).returned;
  return changes(f,{sent:n,lastGift:item,mail:[letter,...mail(f)].slice(0,32)});
 }
 function sendGift(f,item,next){
  const owner=s,had=Object.hasOwn(owner,'friends1423'),old=owner.friends1423;
  owner.friends1423=gift(f,item);
  if(hmCommit865(next))return true;
  if(had)owner.friends1423=old;else delete owner.friends1423;return false;
 }
 function commit(f,fields,points=0,item=null){
  if(!available(f))return false;
  const n=hmState(),delta={friends1423:changes(f,fields)};
  if(points||item){
   const campaign={...s.hmCampaign};
   if(points)campaign.life={...n.life,bonds:{...n.life.bonds,[f]:Math.min(20,bond(f)+points)}};
   if(item){
    const items={...n.kingdom.items};if(!Object.hasOwn(gifts,item)||items[item]>=9999)return false;
    items[item]=(items[item]||0)+1;campaign.kingdom={...n.kingdom,items};
   }
   delta.hmCampaign=campaign;
  }
  return commitFields1399(delta);
 }
 function reply(f,id,i){
  const letters=mail(f),letter=letters.find(x=>x.id===id);
  if(!letter||letter.answer!==undefined||![0,1].includes(i))return false;
  const surprise=id==='play'&&!data(f).surprise;
  const present=letter.present&&!data(f).returned,item=surprise?HMKingdomData.friends[f].gift:present?cast[f][12]:null;
  return commit(f,{mail:letters.map(x=>x===letter?{...x,answer:i,got:item}:x),surprise:surprise||!!data(f).surprise,returned:present||!!data(f).returned},0,item);
 }
 function complete(f,kind,choice){
  const row=cast[f],p=data(f),letters=mail(f),points=kind==='game'?2:1;
  const fields={};
  if(kind==='forever'){
   if(bond(f)<20||p.badge)return false;
   fields.badge=true;letters.unshift(stamp('forever',row[9]));
  }else if(kind==='game'){
   fields.wins=number(p.wins)+1;
   if(!p.wins)letters.unshift(stamp('play',row[3]+'、いっしょに あそべて うれしかったよ！'));
  }else{
   if(!['talk','advice'].includes(kind)||![0,1,2].includes(choice))return false;
   fields.turn=number(p.turn)+1;fields.last=choice;
   fields.topic=kind==='advice'?1:dailyTopic();
   if(fields.topic&&!p.advised)fields.advised=true;
   if(fields.advised)letters.unshift(stamp('talk','そうだんに のってくれて ありがとう！ '+chats[f][1][choice*2+2]));
  }
  fields.mail=letters.slice(0,32);
  return commit(f,fields,kind==='forever'?0:points);
 }
 const E=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const img=src=>Object.assign(E('img'),{src:'assets/'+src+'.webp',alt:'',draggable:false});
 function button(t,fn){
  const b=E('button','',t);b.type='button';b.onclick=()=>{if(b.isConnected&&!b.disabled)fn()};return b;
 }
 function hello(f){
  const r=ranksAt(bond(f)),row=cast[f];
  return ['リボン、こんにちは！ '+row[6],'リボンちゃん！ また あえて うれしいな。'+row[6],'リボンちゃん、ふたりだけの ひみつ、きいてくれる？','しんゆうの リボンへ。'+row[8],'ずっと しんゆうの リボン！ '+row[9]][r];
 }
 function entry(detail,f){
  if(!available(f))return;
  detail.querySelector('.corner1423')?.remove();
  const box=E('section','corner1423'),owner=s;
  const jump=page=>()=>{if(owner===s)open(f,page)};
  const next=ranksAt(bond(f));
  box.append(E('strong','',ranks[next]+' ♡ '+(next===4?'20':('あと '+((next+1)*5-bond(f))+' で '+ranks[next+1]))),
   button('ふたりの じかん',jump('home')),button('あそぶ',jump('game')),
   button('そうだん',jump('advice')),button('おてがみ '+mail(f).filter(x=>x.answer===undefined).length,jump('mail')));
  const meter=detail.querySelector('.bondPanel896');if(meter)meter.after(box);else detail.prepend(box);
 }
 function door(nav,live){
  const ids=Object.keys(cast).filter(available);
  if(!ids.length||s.roomFriend736)return;
  const d=day(),id=ids[(d-1)%ids.length];
  if(ids.some(k=>data(k).visit===d))return;
  const b=button(name(id)+'が きたよ！',()=>{if(live()&&!s.roomFriend736)open(id,'door',b)});
  b.className='knock1423';nav.prepend(b);
 }
 function open(f,page='home',knock=null){
  const panel=app.querySelector('.hmPanel'),owner=s;
  if(!panel||!available(f)||panel.querySelector('.buddy1423'))return;
  const row=cast[f],box=E('section','buddy1423'),top=E('div','top1423'),title=E('strong'),stage=E('div','stage1423'),side=E('div','side1423'),line=E('div','line1423'),actions=E('div','actions1423');
  const rest=[...panel.children].filter(x=>!x.inert),origin=document.activeElement;
  const live=()=>owner===s&&box.isConnected&&available(f)&&!document.hidden&&matchMedia('(orientation: landscape)').matches;
  let serial=0,changed=false;
  function close(refresh=true){
   serial++;stopStoryVoice611();box.remove();rest.forEach(x=>x.inert=false);
   if(owner!==s)return;
   if(refresh&&changed&&panel.querySelector('.friends734')){
    hmFriendClub();app.querySelector('[data-friend734="'+f+'"]')?.click();
   }else origin?.focus();
  }
  const btn=(text,fn)=>button(text,()=>{if(live())fn()});
  const add=(text,fn)=>{const b=btn(text,fn);actions.append(b);return b};
  const say=t=>{line.textContent=t;if(s.storyAutoVoice611!==false)speak(t,name(f))};
  const warn=()=>line.textContent='ほぞん できなかったよ。もういちど おしてね。';
  const go=fn=>{close(false);fn()};
  const back=btn('‹ もどる',()=>page==='home'||page==='door'?close():show('home'));
  top.append(back,title,btn('よみあげ',()=>speak(line.textContent,name(f))),btn('とじる',()=>close()));
  box.setAttribute('role','dialog');box.setAttribute('aria-label',name(f)+'と ふたりの じかん');
  box.onkeydown=e=>{if(e.key==='Escape')close()};
  line.setAttribute('role','status');side.append(line,actions);box.append(top,stage,side);rest.forEach(x=>x.inert=true);panel.append(box);back.focus();
  function begin(label,joy=false){
   serial++;stopStoryVoice611();actions.replaceChildren();actions.scrollTop=0;stage.replaceChildren();stage.className='stage1423';
   stage.style.backgroundImage='url("assets/'+row[1]+'.webp")';
   const art=joy?img(row[2]):img(friendLook552(f).replace(/\.webp$/,''));
   art.className='guest1423';art.alt=name(f);stage.append(art);
   title.textContent=name(f)+'　♡ '+bond(f)+'　'+label;
  }
  function reward(kind,choice,answer){
   const before=bond(f);
   let done=false;
   function saveResult(){
    if(done||!live())return;
    if(!complete(f,kind,choice)){
     begin('もういちど');warn();add('ほぞんする',saveResult);return;
    }
    done=true;changed=true;page='result';begin(ranks[ranksAt(bond(f))],true);
    say(answer);
    const increase=bond(f)-before;
    if(increase)actions.append(E('strong','gain1423','♡ なかよし ＋'+increase));
    if(ranksAt(before)!==ranksAt(bond(f)))actions.append(E('strong','gain1423','✦ '+ranks[ranksAt(bond(f))]+'に なったよ！'));
    if(kind==='forever')badge();
    if(kind==='game')add('もういちど あそぶ',()=>show('game'));
    if(bond(f)===20&&!data(f).badge)add('ずっと しんゆうの あかし',()=>show('forever'));
    add('ふたりの じかんへ',()=>show('home'));add('おてがみ',()=>show('mail'));
   }
   saveResult();
  }
  function badge(){
   const pin=E('div','badge1423');pin.append(img('accessory-'+row[5]),E('strong','',row[4]));stage.append(pin);
  }
  function letter(id){
   const item=mail(f).find(x=>x.id===id);if(!item)return show('mail');
   page='letter';begin('おてがみ',true);
   const choices=item.id==='talk'?['いつでも きくよ！','いっしょに やってみよう！']:item.id.startsWith('day')?['もっと きかせて！','つぎは いっしょに いこうね！']:['わたしも うれしいよ！','また いっしょに あそぼうね！'];
   say(item.text);
   if(item.answer===undefined){
    if((item.present&&!data(f).returned)||(id==='play'&&!data(f).surprise))actions.append(E('strong','gain1423','♡ おへんじを すると プレゼントが あるよ！'));
    for(let i=0;i<2;i++)add(choices[i],()=>{
     if(!reply(f,id,i)){warn();return}
     changed=true;letter(id);
    });
   }else{
    actions.append(E('p','answer1423','リボン「'+choices[item.answer]+'」'));
    if(item.got&&Object.hasOwn(gifts,item.got))actions.append(E('strong','gain1423','♡ '+gifts[item.got]+'を もらったよ！'));
   }
   add('ほかの おてがみ',()=>show('mail'));
  }
  function show(next){
   page=next;const p=data(f),level=ranksAt(bond(f));
   begin(ranks[level]);
   if(page==='door'){
    say('リボン、あそびに きたよ！ '+(level>=3?row[8]:row[6]));
    const visit=fn=>{if(!commit(f,{visit:day()})){warn();return}knock?.remove();fn()};
    if(HMRoomGuests.available(hmState(),f))add('おへやに どうぞ',()=>{
     if(s.roomFriend736)return;
     const previous=owner.friends1423;owner.friends1423=changes(f,{visit:day()});
     if(hmGuestVisit(f)===true)close(false);else{owner.friends1423=previous;warn()}
    });
    else actions.append(E('small','','ゆうじょうの たからものを かざると おへやに よべるよ。'));
    add('いっしょに あそぶ',()=>visit(()=>show(level>=3?'outing':'game')));
    add('また こんど',()=>visit(()=>close()));return;
   }
   if(page==='mail'){
    say('リボンに おてがみを かいたよ。');
    for(const item of mail(f))add((item.answer===undefined?'♡ ':'✓ ')+(item.id.startsWith('gift')?'おくりものの おれい':item.id.startsWith('day')?item.id.slice(3)+'にちめの おてがみ':item.id==='play'?'あそんだ きねん':item.id==='talk'?'そうだんの おれい':'しんゆうの やくそく'),()=>letter(item.id));
    add('ゆうじょうの おてがみへ',()=>go(()=>hmLetterBox(f)));return;
   }
   if(page==='talk'||page==='advice'){
    const i=page==='advice'?1:dailyTopic(),q=chats[f][i];
    say(q[0]);for(let j=0;j<3;j++)add(q[1+j*2],()=>reward(page,j,q[2+j*2]));return;
   }
   if(page==='game'){
    stage.classList.add('play1423');
    const ticket=serial;
    game(f,stage,actions,line,btn,()=>live()&&serial===ticket,()=>reward('game',null,['きらきらの かいがら、ふたりの たからものだね！','ふたりの ステップ、ぴったりだったよ！','ふたりの ブーケ、きみの おへやに かざりたいな。','おつきさまも わらっているね。','ふたりの せいざが できたわ！'][Object.keys(cast).indexOf(f)]));return;
   }
   if(page==='secret'&&level>=2){
    say(row[7]);add('おしえてくれて ありがとう',()=>{begin('ひみつ',true);say('リボンちゃんに はなせて よかった。');add('いっしょに あそぶ',()=>show('game'))});return;
   }
   if(page==='outing'&&level>=3){
    begin(row[0],true);say(row[8]);
    const ribbon=img('ch-ribbon-casual');ribbon.className='host1423';stage.classList.add('duo1423');stage.prepend(ribbon);
    add(row[3]+'を しよう！',()=>show('game'));
    add('ふたりで おちゃかい',()=>go(()=>teaStart357(f)));
    add('また こんど',()=>show('home'));return;
   }
   if(page==='forever'&&level===4){
    begin('ずっと しんゆう',true);stage.classList.add('duo1423');
    const ribbon=img('ch-ribbon-casual');ribbon.className='host1423';stage.prepend(ribbon);
    say(row[9]);if(p.badge){badge();add('ふたりの じかんへ',()=>show('home'))}
    else add('ずっと しんゆうだよ！',()=>reward('forever',null,'やくそくの しるしに、'+row[4]+'を うけとってね。'));return;
   }
   page='home';say(hello(f));
   if(level===4)add('ずっと しんゆうの あかし',()=>show('forever'));
   if(level>=3)add(row[0]+'へ おでかけ',()=>show('outing'));
   if(level>=2)add('ふたりの ひみつ',()=>show('secret'));
   add(row[3],()=>show('game'));add('おしゃべり',()=>show('talk'));add('そうだんを きく',()=>show('advice'));add('おてがみ',()=>show('mail'));
   if(number(p.turn)&&integerChoice(p.last)){
    const q=chats[f][p.topic||0];
    add('まえの おはなし',()=>say('「'+q[1+p.last*2]+'」って いってくれたね。'+q[2+p.last*2]));
   }
  }
  show(page);
 }
 const integerChoice=i=>[0,1,2].includes(i);
 function shuffle(a){
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
 }
 function game(f,stage,actions,line,btn,live,finish){
  const field=E('div','field1423 '+f),progress=E('strong','gain1423'),tray=E('div','tray1423');
  stage.append(field);actions.append(progress,tray);
  const tell=t=>line.textContent=t;
  const control=(t,fn)=>{const b=btn(t,fn);tray.append(b);return b};
  const point=(text,x,y,fn)=>{
   const b=btn(text,fn);b.style.left=x+'%';b.style.top=y+'%';field.append(b);return b;
  };
  let ended=false;
  const end=()=>{if(ended||!live())return;ended=true;finish()};
  const score=(i,n)=>progress.textContent='♡ '+i+' / '+n;
  function after(ms,fn){
   if(!live())return;
   let last=0,total=0;
   function frame(time){
    if(!field.isConnected||ended)return;
    if(live()){
     if(last)total+=Math.min(90,time-last);
     last=time;
     if(total>=ms){fn();return}
    }else last=0;
    requestAnimationFrame(frame);
   }
   requestAnimationFrame(frame);
  }
  if(f==='aqua'){
   let found=0;
   const shells=['🐚','🦪','🪸'],inks=['#ffd5e6','#c1f2ff','#eee2ff'];
   function tide(){
    field.replaceChildren();score(found,6);
    const ids=shuffle([0,1,2,0,1,2]),target=ids[Math.floor(Math.random()*6)];
    tell('アクアと おなじ '+shells[target]+' を ２つ あつめよう！');
    ids.forEach((id,i)=>{
     const b=point(shells[id],18+i%3*32,30+Math.floor(i/3)*43,()=>{
      if(id!==target){tell('アクア「'+shells[target]+' を さがしてみて！」');return}
      b.disabled=true;b.textContent='✦';score(++found,6);
      if(found===6)end();else if(found%2===0)after(450,tide);
     });
     b.style.setProperty('--shell',inks[id]);b.setAttribute('aria-label',['まきがい','しんじゅがい','さんご'][id]);
    });
   }
   tide();return;
  }
  if(f==='flare'){
   const steps=['ひだり','ジャンプ','みぎ'],icons=['◀','★','▶'];
   const moves=shuffle([0,1,2]);let at=0,watching=false;
   const dancer=stage.querySelector('.guest1423');
   function flash(i){
    pads.forEach((b,j)=>b.classList.toggle('lit1423',j===i));
    dancer.style.transform=['translateX(-8%) rotate(-6deg)','translateY(-10%)','translateX(8%) rotate(6deg)',''][i];
   }
   function demo(){
    if(watching)return;watching=true;at=0;score(0,moves.length);tell('フレアの おてほんを みてね！');
    let i=0;
    function beat(){
     if(i===moves.length){watching=false;tell('こんどは リボン！ '+moves.map(x=>icons[x]).join(' '));return}
     flash(moves[i++]);after(440,()=>{flash(3);after(150,beat)});
    }
    beat();
   }
   const pads=steps.map((t,i)=>{
    const b=point(icons[i],18+i*32,53,()=>{
     if(watching)return;
     if(moves[at]!==i){tell('つぎは '+steps[moves[at]]+' だよ！');return}
     flash(i);after(220,()=>{if(!watching)flash(3)});score(++at,moves.length);
     if(at===moves.length){if(at===5)return end();moves.push(Math.floor(Math.random()*3));demo()}
    });
    b.setAttribute('aria-label',t);return b;
   });
   control('もういちど みる',demo);demo();return;
  }
  if(f==='flora'){
   const flowers=['✿','❀','✾','✽'],ink=['#d33c75','#74479d','#d48719','#138675'];
   const pos=[[49,26],[28,41],[69,42],[50,55],[16,64],[82,66]];
   const bunch=[];
   function plant(i){
    const [x,y]=pos[bunch.length],stem=E('i','stem1423'),petal=E('span','petal1423',flowers[i]);
    stem.style.transform='rotate('+Math.atan2(x-50,92-y)+'rad)';
    petal.style.left=x+'%';petal.style.top=y+'%';petal.style.color=ink[i];
    field.append(stem,petal);bunch.push(i);score(bunch.length,6);
   }
   function choose(){
    tray.replaceChildren();tell('フローラと こうたいで おはなを えらぼう！');
    flowers.forEach((t,i)=>{
     const b=control(t,()=>{
      plant(i);plant((i+1+bunch.length)%4);
      if(bunch.length===6){
       tray.replaceChildren();tell('リボンを むすんで できあがり！');
       for(const col of ['ピンク','みずいろ'])control(col,()=>{
        tray.replaceChildren();const bow=E('b','bow1423','🎀');if(col==='みずいろ')bow.style.filter='hue-rotate(230deg)';field.append(bow);control('フローラに わたす',end);
       });
      }
     });
     b.style.setProperty('--petal',ink[i]);b.setAttribute('aria-label',['ばら','すみれ','たんぽぽ','ミント'][i]);
    });
   }
   score(0,6);choose();return;
  }
  if(f==='luna'){
   const deck=shuffle(['☾','★','♥','☾','★','♥']);let first=-1,done=0,busy=false;
   score(0,3);tell('おなじ えを ２まい めくろう！');
   const cards=deck.map((mark,i)=>{
    const b=point('？',18+i%3*32,28+Math.floor(i/3)*45,()=>{
     if(busy||first===i)return;
     b.textContent=mark;
     if(first<0){first=i;return}
     const other=cards[first];first=-1;
     if(other.textContent===mark){
      b.disabled=other.disabled=true;score(++done,3);tell('ルーナ「ぴったりね！」');if(done===3)end();
     }else{busy=true;after(820,()=>{other.textContent=b.textContent='？';busy=false})}
    });return b;
   });
   control('ルーナの ヒント',()=>{
    if(busy)return;
    const i=deck.findIndex((v,j)=>!cards[j].disabled&&j!==first&&(first<0||v===deck[first]));
    if(i<0)return;busy=true;cards[i].textContent=deck[i];after(950,()=>{cards[i].textContent='？';busy=false});
   });return;
  }
  const points=shuffle([[[17,38],[37,19],[59,39],[81,20],[79,65],[50,82],[17,70]],[[15,65],[34,38],[53,64],[81,35],[82,77],[46,85],[18,28]]])[0];
  let i=0;score(0,points.length);tell('１から じゅんばんに。ステラと こうたいだよ！');
  const sky=E('canvas','sky1423');sky.width=600;sky.height=440;field.append(sky);const c=sky.getContext('2d');
  function link(j){
   if(j!==i){tell('つぎは '+(i+1)+' の ほしだよ！');return}
   const [x,y]=points[i];c.strokeStyle='#ffefa1';c.lineWidth=6;c.shadowBlur=14;c.shadowColor='#ffe991';
   if(i){c.beginPath();c.moveTo(points[i-1][0]*6,points[i-1][1]*4.4);c.lineTo(x*6,y*4.4);c.stroke()}
   stars[i].disabled=true;stars[i].textContent='★';score(++i,points.length);
   if(i===points.length){tell('ふたりの せいざが ひかったよ！');control('ステラと みる',end)}
   else if(i%2===1){tell('ステラが '+(i+1)+' を つなぐよ！');after(500,()=>link(i))}
   else tell('つぎは '+(i+1)+' の ほしを タッチ！');
  }
  const stars=points.map(([x,y],j)=>point(String(j+1),x,y,()=>{if(i%2===0)link(j)}));
 }
 return {entry,door,open,sendGift,ranksAt,mail,reply,complete,game,cast,chats,hello};
})();
