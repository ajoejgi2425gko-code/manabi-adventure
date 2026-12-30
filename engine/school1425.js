/* Magic school. Regular practice remains the source of course scores.
   Requests use their own saved checkpoint, separate from exam and practice logs. */
const HMStudy1425=(()=>{
 'use strict';
 const friends={
 aqua:['アクア','art729-aqua-cheer','みずの りょうを くらべよう。','ひとしずくずつ たしかめよう。','いずみが きらきらだよ！'],
 flare:['フレア','art729-flare-joy','すうじを よく みてね！','ひとつずつ やってみよう！','その ちょうし！ ひかりが はじけたよ！'],
 flora:['フローラ','art730-flora-joy','どこが ちがうか みつけよう。','ちいさな ところも みてね。','おはなが ひらいたよ！'],
 luna:['ルーナ','art745-luna-cheer','ゆっくり よんでみようね。','ことばを ひとつずつ みてね。','すてき！ つきも わらってるよ。'],
 stella:['ステラ','art730-stella-joy','かたちに ちゅうもくしてね。','ひとつずつ ゆびで たどってね。','ほしが また ひとつ ひかったわ！']
 };
 const themes=[
 ['おかしやさん','flare','bakery779','クッキー','🍪','おみせに ならべる クッキーを つくろう！','やきたての クッキーが ならんだよ！'],
 ['おちゃかい','luna','bg-ball','カップ','☕','おきゃくさんが くる まえに じゅんびしよう。','さあ、おちゃかいの はじまりね。'],
 ['まほうの くすり','aqua','bg-pond-after','しずく','💧','いずみの しずくで はなを さかせよう！','みて！ いずみに はなが さいたよ！'],
 ['ほうせきやさん','stella','bg-star-after','ほうせき','💎','ティアラの ほうせきを えらびましょう。','ほうせきが ひかって ティアラに なったわ。'],
 ['おしろの なぞ','luna','bg-castle-night','かぎ','🔑','とびらを あける なぞを とこう。','とびらが ひらいたよ。おしろへ ようこそ！'],
 ['まいごの ようせい','flora','bg-forest','おはな','🌸','おはなで ようせいの かえりみちを つくろう。','ようせいが おうちに ついたよ！ ありがとう。']
 ];
 const ranks=['まほうがっこうの しんにゅうせい','みならい まほうつかい','いちにんまえの まほうつかい','じょうきゅう まほうつかい','クリスタリアの だいまほうつかい'];
 const goals=[0,5,15,35,65],rank=n=>goals.filter(x=>x<=n).length-1;
 const read=()=>s.school1425||{},num=x=>Number.isSafeInteger(x)&&x>0?x:0;
 const E=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const art=(file,cls='')=>Object.assign(E('img',cls),{alt:'',src:'assets/'+file,draggable:false});
 const play=()=>!document.hidden&&matchMedia('(orientation: landscape)').matches;
 function button(t,fn){
  const owner=s,b=E('button','',t);b.type='button';
  b.onclick=()=>{if(s===owner&&b.isConnected&&!b.disabled&&play())fn()};return b;
 }
 function subject(z){
  const key=z.k,tab=z.studyTab691||z.course995?.t;
  if(typeof schoolGroup416==='function'&&schoolGroup416("start('"+key+"')")==='language')return 'lang';
  return ['lang','science','social','english'].includes(tab)?tab:'math';
 }
 function companion(z){
  const t=subject(z),tag=z.k+' '+(units[z.k]?.[1]||'');
  return t==='lang'?'luna':t==='science'||/植物|しょくぶつ|花|いきもの/.test(tag)?'flora':
   /水|かさ|リットル|容積|体積|[mL]L|book10\b/.test(tag)?'aqua':
   /図形|ずけい|角|形|めんせき|面積|かたち|星|三角|円/.test(tag)?'stella':'flare';
 }
 function addScore(state,k,label,subject,solo,day){
  const old=state.records?.[k]||{},recent=[...(old.recent||[]),solo?1:0].slice(-10);
  const medal=!!old.medal||(recent.length>=5&&recent.reduce((a,b)=>a+b,0)*5>=4*recent.length);
  const recovered=!!old.recovered||!!(solo&&old.waiting&&old.waiting!==day);
  const record={label,subject,solo:num(old.solo)+Number(solo),guided:num(old.guided)+Number(!solo),recent,medal,recovered,
   waiting:solo?old.waiting===day?day:null:day,last:day};
  return {...state,stars:num(state.stars)+Number(solo),records:{...state.records,[k]:record},
   award:!old.medal&&medal?'たんげん メダル':!old.recovered&&recovered?'にがてを こくふく！':''};
 }
 // Called inside the same rollback boundary as the original answer.
 function record(z){
  if(!z||z.preview||z.q.game||z.q.gamePractice||z.k==='trace'||!units[z.k])return;
  const old=read(),solo=!z.miss&&!z.hints,streak=solo?(z.i?num(z.run1425):0)+1:0;
  z.run1425=streak;
  const next=addScore(old,'unit:'+z.k,units[z.k][1],subject(z),solo,today());
  z.best1425=streak>num(old.best)&&streak>1;
  next.best=Math.max(streak,num(old.best));s.school1425=next;
 }
 const dayKey=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 const grade=g=>Math.max(1,Math.min(6,Number.parseInt(g,10)||1));
 function challenge(day,g,state){
  const id=day%6,level=grade(g),recent=state.records?.['quest:'+grade(g)+':'+id]?.recent||[];
  const stretch=recent.length>=3&&recent.slice(-3).every(Boolean);
  return {day,id,level,stretch,i:0,assisted:false,score:0};
 }
 // Each page is a worked step. Ten-frame beads use the same operands as the problem.
 function math(a,op,b){
  const sum=a+b,ans=op==='+'?sum:op==='-'?a-b:op==='×'?a*b:a/b;
  let steps=[];
  if(op==='+'&&a>0&&a<10&&b<=10&&sum>10){
   const take=10-a,rest=b-take;
   steps=[['まず '+a+' を 10に しよう。あと '+take+'こ だよ。',a,b,0],
    [b+' を '+take+' と '+rest+' に わけるよ。',a,b,take],
    [a+' ＋ '+take+' で 10。のこりは '+rest+'こ。',10,rest,0,take],
    ['10 ＋ '+rest+' ＝ '+sum+' だね！',10,rest,0,take]];
  }else if(op==='+'||op==='-'){
   const plus=op==='+',n=b%10;
   if(a<=20&&b<=20&&ans<=20){
    steps=[[a+'こ から はじめよう。',a,0,0],[plus?b+'こ ふやすよ。':b+'こ とりのぞくよ。',plus?a:ans,plus?b:0,0,0,plus?0:b],['ぜんぶで '+ans+'こ だね。',ans,0,0]];
   }else{
    const mid=plus?a+b-n:a-b+n;
    steps=[['まず '+b+' を '+(b-n)+' と '+n+' に わけよう。'],[a+' '+op+' '+(b-n)+' ＝ '+mid],[mid+' '+op+' '+n+' ＝ '+ans]];
   }
  }else{
   const count=b,each=op==='×'?a:ans;
   steps=[[(op==='×'?a+'こずつ '+b+'くみ。':a+'こを '+b+'くみに おなじ かずずつ わけよう。')],
    [each+' × '+count+' ＝ '+each*count,0,0,0,0,0,each,count],[(op==='×'?'ぜんぶで ':'ひとくみ ')+ans+'こ だよ。']];
  }
  return {a,op,b,ans,steps};
 }
 function parse(q){
  const t=String(q.t||'').normalize('NFKC').trim().replace(/\s*は\?$/,''),m=t.match(/^(\d{1,3})\s*([+＋−×÷-])\s*(\d{1,3})\s*(?:=\s*)?[?□]?\s*$/);
  if(!m)return null;
  const a=+m[1],b=+m[3],op=m[2].replace('−','-');
  if(op==='÷'&&!b)return null;
  const x=math(a,op,b);return x.ans>=0&&Number.isInteger(x.ans)&&x.ans===Number(q.c)?x:null;
 }
 function question(run){
  const {day,id,i,level:g,stretch}=run,seed=Math.floor(day/6)*7+id*3+i*5+(stretch?11:0);
  const noun=themes[id][3],u=seed%4;
  let a,b,op;
  if(g===1){a=6+u;b=stretch?8-seed%3:3+seed%6;op=i===1?'-':'+';if(op==='-')b=Math.min(a-1,b)}
  else if(g===2){a=21+seed%29;b=11+seed%10;op=i===0?(seed%2?'+':'-'):'×';if(op==='×'){a=2+seed%8;b=2+(seed*3)%8}}
  else if(g===3){b=2+seed%8;a=(3+seed%7)*b;op=i===1?'×':'÷';if(op==='×')a=11+seed%12}
  else {b=3+seed%7;a=(10+(g-4)*20+seed%19)*b;op=i===1?'×':'÷';if(op==='×')a=12+seed%23+(g-4)*30}
  if(i===1&&g>=4){
   const n=3+u+(stretch?3:0),j=4+seed%5;
   const [text,ans,icon,steps]=g===4?
    ['たて '+n+'cm、よこ '+j+'cmの かみに '+noun+'の えを かくよ。かみの めんせきは なんcm²？',n*j,'▥　'+n+' × '+j,['たてと よこを かけるよ。',n+' × '+j+' ＝ '+n*j+' cm²']]:
    g===5?[noun+'が '+n+'こ、'+(n+2)+'こ、'+(n+4)+'こ。へいきんは なんこ？',n+2,'◆　◆　◆',['ぜんぶで '+(3*n+6)+'こ。３くみに ならそう。',(3*n+6)+' ÷ 3 ＝ '+(n+2)]]:
    [noun+'を ２：３に わけるよ。ぜんぶで '+(n*5)+'こ。すくない ほうは なんこ？',n*2,'●● ｜ ◆◆◆',['２ ＋ ３ で ５つぶん。',n*5+' ÷ 5 ＝ '+n+'。１つぶんは '+n+'こ。',n+' × 2 ＝ '+n*2]];
   const opts=[ans-1,ans,ans+1];for(let m=0;m<seed%3;m++)opts.push(opts.shift());
   return {text,ans,opts,icon,steps:steps.map(t=>[t])};
  }
  const x=math(a,op,b),delta=stretch?2:1;
  const opts=[x.ans,x.ans+delta,Math.max(0,x.ans-delta)];
  if(opts[2]===x.ans)opts[2]=x.ans+delta+1;
  for(let n=0;n<seed%3;n++)opts.push(opts.shift());
  const text=op==='+'?a+'こに '+b+'こ たすと なんこ？':op==='-'?a+'こから '+b+'こ つかうと のこりは なんこ？':op==='×'?a+'こずつ '+b+'くみ。ぜんぶで なんこ？':a+'こを '+b+'くみに おなじ かずずつ わけると、ひとくみ なんこ？';
  return {...x,text:noun+'が あるよ。'+text,opts};
 }
 const subjects={math:'さんすう',lang:'こくご',science:'りか',social:'しゃかい',english:'えいご'};
 const puzzles=[
 [
 ['クッキーを「はんぶんこ」。ふたりで どう わける？','おなじ かずずつ','ぜんぶ ひとりに','すきなだけ','🍪🍪 ｜ 🍪🍪','ふたつに おなじ かずずつ わけるよ。'],
 ['パンを やく「まえ」に するのは？','こなを こねる','やけた パンを きる','やけた パンを うる','こな → きじ → パン','じゅんばんを たどろう。きじを つくってから やくよ。'],
 ['「やきたてなので、いい においが する」。りゆうは？','やきたてだから','つめたいから','うれたから','やきたて → いい におい','「なので」の まえに りゆうが あるよ。']
 ],
 [
 ['「カップ（　）あらう」。はいる もじは？','を','へ','わ','☕ → あらう','なにを あらうのかな？ カップを あらう、だね。'],
 ['「あまい ケーキを たべる」。あまいのは？','ケーキ','おちゃ','カップ','あまい → 🍰','「あまい」は すぐ うしろの ことばを くわしく するよ。'],
 ['「おちゃは ある。しかし カップが ない」。たりないのは？','カップ','おちゃ','どちらも','おちゃ ○　カップ ×','「しかし」の あとに ちゅうもくしよう。']
 ],
 [
 ['しずくを いれたよ。おみずが いちばん おおいのは？','💧💧💧','💧','💧💧','１ ＜ ２ ＜ ３','おなじ おおきさの しずくを かぞえよう。'],
 ['１リットルは なんミリリットル？','1000','100','10','500 ＋ 500 ＝ 1000','500ミリリットルの ボトル ２ほんで １リットルだよ。'],
 ['１リットルの ４ぶんの１は なんミリリットル？','250','400','25','1000 ÷ 4 ＝ 250','１リットルを 1000ミリリットルに なおして ４つに わけよう。']
 ],
 [
 ['さんかくの ほうせきは どれ？','△','□','○','△','まっすぐな せんが ３ぼん。かども ３つだよ。'],
 ['しかくけいの へんは なんぼん？','４ほん','３ぼん','５ほん','□','うえ、みぎ、した、ひだり。まわりを たどってみて。'],
 ['さんかくけいの ３つの かくを たすと？','180ど','90ど','360ど','△ → ─','３つの かどを つめて ならべると まっすぐに なるよ。']
 ],
 [
 ['かぎは「はこの なか」。どこを さがす？','はこを あける','そらを みる','はこの した','📦 → 🔑','「なか」だから ふたを あけよう。'],
 ['「あかの あとに あお」。さいしょの いろは？','あか','あお','きいろ','🔴 → 🔵','あおは あと。あかが さきだよ。'],
 ['ほしは つきの まえ、ハートは つきの あと。まんなかは？','つき','ほし','ハート','★ → ☾ → ♥','まえと あとを やじるしで つなごう。']
 ],
 [
 ['あさがおの ねっこは どこに のびる？','つちの なか','そらの うえ','はなの なか','🌱','ねは つちの なかで みずを すうよ。'],
 ['はなに きた チョウの あしは なんぼん？','６ぽん','４ほん','８ぽん','３ ＋ ３ ＝ ６','こんちゅうの あしは むねに さゆう ３ぼんずつ あるよ。'],
 ['ひかりが あたった とき、みどりの はで つくられるものは？','でんぷん','すな','しお','☀ → 🌿 → でんぷん','はは ひかりを うけて、でんぷんなどの ようぶんを つくるよ。']
 ]];
 function puzzle(run){
  const group=run.id,tier=run.level===1?0:run.level<5?1:2;
  const [text,ans,b,c,icon,why]=puzzles[group][tier],opts=[ans,b,c];
  for(let j=0;j<(run.day+group+tier)%3;j++)opts.push(opts.shift());
  return {text,ans,opts,steps:[[friends[themes[group][1]][2]],[why]],icon,subject:['lang','lang','math','math','lang','science'][group]};
 }
 const lessons=['けいさん','ことば','みずの りょう','かたち',null,'しぜん'];
 function classProblem(r){
  if(r.id===0)return question({...r,day:r.day+6});
  const tier=r.level<=1?0:r.level<5?1:2;
  if(r.i===2){
   const [text,ans,b,c,icon,why]={
    1:['「あさ、ことりが なく」。いつ なくの？','あさ','よる','おひる','☀　ことり','「いつ」は じかんを さがそう。'],
    2:['おなじ コップで ３ばいと ４はい。あわせて？','７はい','６ぱい','８はい','３ ＋ ４','３に ４を たそう。'],
    3:['まっすぐな へんが ないのは？','○','△','□','○','まるは ずっと まがって いるね。'],
    5:['ヒマワリの はなが さいた あと、つぎの はるに まけるのは？','たね','はなびら','くき','🌻 → たね','たねから また めが でるよ。']
   }[r.id];
   const opts=[b,ans,c];for(let j=0;j<r.day%3;j++)opts.push(opts.shift());
   return {text,ans,opts,icon,steps:[['いっしょに たしかめよう。'],[why]],subject:r.id===1?'lang':r.id===5?'science':'math'};
  }
  const data={
   1:[
    [['「りんご」は なんもじ？','３','２','４','り・ん・ご','ひとつずつ くぎろう。'],['「ねこ」の さいごの もじは？','こ','ね','い','ね → こ','うしろの もじを みてね。']],
    [['「ふわふわの くも」。ふわふわなのは？','くも','あめ','そら','ふわふわ → くも','どんな くもかな？'],['「ミティが とぶ」。だれが とぶ？','ミティ','アクア','リボン','ミティ → とぶ','「が」の まえを よもう。']],
    [['「しかし」の あとに くるのは？','はんたいの はなし','おなじ ことの くりかえし','たとえだけ','あめだ。しかし、あつい。','まえから おもいうかべた ことと ちがう はなしだよ。'],['「れんしゅうした。だから できた」。けっかは？','できた','れんしゅうした','わすれた','れんしゅう → できた','「だから」の あとが けっかだよ。']]
   ],
   2:[
    [['おなじ コップで ２はいと ５はい。おおいのは？','５はい','２はい','おなじ','●●　／　●●●●●','おなじ コップなら はいすうで くらべよう。'],['３はいに １ぱい たすと？','４はい','２はい','３はい','💧💧💧 ＋ 💧','３から ひとつ すすもう。']],
    [['１リットルは なんデシリットル？','10','100','１','１L ＝ 10dL','１デシリットルが 10こで １リットルだよ。'],['１リットルの はんぶんは なんデシリットル？','５','２','50','10 ÷ ２','10デシリットルを はんぶんに するよ。']],
    [['0.3リットルは なんミリリットル？','300','30','３','1000 × 0.3','１リットルの 10ぶんの３だね。'],['２リットルの 25パーセントは なんミリリットル？','500','250','50','2000 ÷ ４','25パーセントは ４ぶんの１だよ。']]
   ],
   3:[
    [['しかくいのは どれ？','□','△','○','□','かどが ４つだね。'],['まるいのは どれ？','○','□','△','○','ころころ ころがるよ。']],
    [['さんかくけいの へんの かずは？','３','４','５','△','３ぼんの せんで かこむよ。'],['せいほうけいの へんの ながさは？','ぜんぶ おなじ','ぜんぶ ちがう','１ぽんだけ みじかい','□','４ほんとも ぴったり かさなるよ。']],
    [['ちょっかくが ふたつで なんど？','180ど','90ど','360ど','90 ＋ 90','まっすぐな かくに なるよ。'],['１しゅうの かくどは？','360ど','180ど','270ど','90 × ４','ちょっかく ４つぶんだよ。']]
   ],
   5:[
    [['あさがおの たねを まいたよ。つぎに でるのは？','め','はな','み','🌰 → 🌱','まず ちいさな めが でるよ。'],['あさがおの つぼみが ひらくと？','はな','ね','たね','🌱 → 🌸','きれいな はなが さくね。']],
    [['しょくぶつが つちから みずを すうのは？','ね','はな','み','💧 → 🌱','つちの なかに のびているよ。'],['ねから はへ みずを はこぶ とおりみちが あるのは？','くき','はなびら','たね','ね → くき → は','はと ねを つなぐ ところだよ。']],
    [['はから みずが すいじょうきに なって でることは？','じょうさん','はつが','じゅふん','🌿 → すいじょうき','はの きこうから みずが でていくよ。'],['たねが めを だすのに ひつような ３つは？','みず・くうき・てきした おんど','つち・ひりょう・ひかり','しお・さとう・すな','💧 ＋ くうき ＋ おんど','インゲンマメの はつがを おもいだそう。']]
   ]
  };
  const [text,ans,b,c,icon,why]=data[r.id][tier][r.i],opts=[ans,b,c];
  for(let j=0;j<(r.day+r.id+r.i)%3;j++)opts.push(opts.shift());
  return {text,ans,opts,icon,steps:[[friends[themes[r.id][1]][2]],[why]],subject:r.id===1?'lang':r.id===5?'science':'math'};
 }
 const slot=r=>r.lesson?'lesson'+r.id:'run';
 function chooseClass(g,refresh){
  const d=modal(app,'なかまと じゅぎょう'),grid=E('div','class1425');
  lessons.forEach((title,id)=>{
   if(!title)return;
   const f=themes[id][1],r=read()['lesson'+id],n=r?.day===dayKey()?r.i:0;
   const b=button('',()=>{d.close();quest(g,refresh,id)});
   b.append(art('ch-'+f+'-casual.webp'),E('strong','',friends[f][0]),E('span','',title),E('small','',n===3?'★ クリア！':n+' / 3'));grid.append(b);
  });
  d.body.append(grid);
 }
 const current=r=>r.lesson?classProblem(r):r.i===2?puzzle(r):question(r);
 function attempt(r,value){
  if(!r||!Number.isInteger(r.i)||r.i<0||r.i>=3||r.day!==dayKey()||read()[slot(r)]!==r)return null;
  const x=current(r),right=value===x.ans;
  if(value!==null&&!x.opts.includes(value))return null;
  if(!right)return {...read(),[slot(r)]:{...r,assisted:true}};
  const solo=!r.assisted,score=r.score+Number(solo),key=r.lesson?'lesson:':r.i===2?'clue:':'quest:';
  const state=addScore(read(),key+r.level+':'+r.id,r.level+'ねん・'+(r.lesson?lessons[r.id]:themes[r.id][0]+(r.i===2?'・なぞ':'・けいさん')),x.subject||'math',solo,today());
  return {...state,[slot(r)]:{...r,score,i:r.i+1,assisted:false},clears:num(state.clears)+Number(!r.lesson&&r.i===2)};
 }
 function promote(){
  const state=read(),r=num(state.rank)+1;
  if(r>=goals.length||rank(num(state.stars))<r)return false;
  const change={school1425:{...state,rank:r}};
  if(r===3)change.hmDressOwned644=[...new Set([...HMDress644.read(s.hmDressOwned644),8])];
  return commitFields1399(change);
 }
 function modal(parent,label,back){
  const owner=s,root=E('section','magic1425'),head=E('header'),body=E('div','body1425'),name=E('strong','',label);
  const live=()=>owner===s&&root.isConnected;
  const old=[...parent.children].filter(c=>!c.inert),prev=document.activeElement;
  const close=()=>{if(!live())return;stopStoryVoice611();root.remove();old.forEach(c=>c.inert=false);prev?.focus?.()};
  const leave=()=>{if(live()&&play()&&(!back||back()!==false))close()};
  const exit=button('‹ もどる',leave);
  head.append(exit,name);root.setAttribute('role','dialog');root.setAttribute('aria-label',label);root.setAttribute('aria-modal','true');
  root.append(head,body);old.forEach(c=>c.inert=true);parent.append(root);
  root.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();leave()}};exit.focus();
  return {body,close,live,name,root,head};
 }
 function visual(parent,x){
  let i=0;
  const dialog=modal(parent,'いっしょに かんがえよう');
  const {body,name}=dialog;
  function draw(){
   name.textContent='おしえて　'+(i+1)+' / '+x.steps.length;
   const [t,a,b,take,moved,removed,each,count]=x.steps[i],board=E('div','board1425'),side=E('div','side1425');
   function gems(n,k,off=0,drop=0){
    const row=E('div','beads1425');
    for(let j=0;j<n+drop;j++)row.append(E('i',j>=n?'gone1425':j<k?'take1425':j>=n-off?'move1425':'','◆'));
    board.append(row);
   }
   if(each&&count&&each*count<=40&&count<=6&&each<=10)for(let j=0;j<count;j++)gems(each,0);
   else if(Number.isInteger(a)&&!each){gems(a,0,moved,removed);if(b)gems(b,take)}
   else board.append(E('strong','',i&&x.icon?x.icon:x.op?x.a+' '+x.op+' '+x.b+' ＝ '+(i===x.steps.length-1?x.ans:'？'):x.text));
   side.append(E('p','',t),button('よみあげ',()=>speak(t,'ミティ')));
   if(i)side.append(button('まえへ',()=>{i--;draw()}));
   if(i<x.steps.length-1)side.append(button('つぎへ ›',()=>{i++;draw()}));
   else side.append(button('といてみる',dialog.close));
   body.replaceChildren(board,side);
  }
  draw();
 }
 function stars(stage,n){
  const burst=E('div','burst1425');burst.setAttribute('aria-hidden','true');
  for(let j=0;j<Math.min(14,4+2*n);j++){
   const b=E('i','',j%2?'✦':'♥');b.style.setProperty('--a',j*137+'deg');burst.append(b);
  }
  stage.querySelector('.burst1425')?.remove();stage.append(burst);burst.onanimationend=e=>{if(e.target===burst)burst.remove()};
 }
 function worked(q,k){
  const basic=parse(q);if(basic)return basic;
  const text=String(q.t||''),v=(text.match(/\d+/g)||[]).map(Number),[a,b,c]=v;
  const guide=(ans,icon,...steps)=>String(q.c)===String(ans)?{text,ans,icon,steps:steps.map(x=>[x])}:null;
  if(k==='frac45'&&b>0&&b===v[3]&&b<=20&&a+c<=b)
   return guide((a+c)+'/'+b,'●'.repeat(a)+'◆'.repeat(c)+'○'.repeat(b-a-c),'おなじ おおきさに わけた ものを たすよ。',a+' ＋ '+c+' ＝ '+(a+c)+'。したの '+b+' は そのまま。',(a+c)+' / '+b);
  if(k==='area45'&&v.length===2)return guide(a*b,'▤　'+a+' × '+b,'たてと よこの ながさを みよう。','たて × よこ で ひろさが わかるよ。',a+' × '+b+' ＝ '+a*b+' cm²');
  if(k==='angle45'&&a>0&&a<90)return guide(90-a,'∟ 90°','ちょっかくは 90ど。','つかった '+a+'どを ひこう。','90 − '+a+' ＝ '+(90-a)+' ど');
  if(k==='avg45'&&v.length===3)return guide((a+b+c)/3,'◆　◆　◆','まず ぜんぶ たそう。',a+' ＋ '+b+' ＋ '+c+' ＝ '+(a+b+c),'３つに わけるよ。'+(a+b+c)+' ÷ 3 ＝ '+(a+b+c)/3);
  if(k==='volume45'&&v.length===3)return guide(a*b*c,'▤ × '+c,'いちばん したの だんの ひろさを もとめよう。',a+' × '+b+' ＝ '+a*b,'たかさを かけるよ。'+a*b+' × '+c+' ＝ '+a*b*c+' cm³');
  if(k==='ratio45'&&a>0&&b>0){
   let m=a,n=b;while(n)[m,n]=[n,m%n];
   return guide(a/m+'：'+b/m,'÷ '+m+'　　÷ '+m,'どちらも わりきれる いちばん おおきい かずを さがそう。',a+' ÷ '+m+' ＝ '+a/m+'、'+b+' ÷ '+m+' ＝ '+b/m,a/m+'：'+b/m);
  }
  if(k==='circle45'&&a>0&&text.includes('3.14')){
   const ans=Number((a*a*3.14).toFixed(2));
   return guide(ans,'◯　'+a+' cm','はんけいと はんけいを かけてから、3.14を かけよう。',a+' × '+a+' ＝ '+a*a,a*a+' × 3.14 ＝ '+ans+' cm²');
  }
  return null;
 }
 function practice(panel,z){
  if(z.preview||z.q.game||z.q.gamePractice||z.k==='trace')return;
  const stage=panel.querySelector('.rehearsal712'),face=stage?.querySelector('.teacherPortrait782'),line=stage?.querySelector('.teacher739');
  if(!line||!face)return;
  const f=companion(z),[name,joy,ready,again,happy]=friends[f],q=z.q;
  face.src='assets/'+(z.locked?joy:'ch-'+f+'-casual')+'.webp';face.alt=name;
  const n=num(z.run1425);
  const message=z.locked?(z.best1425?'しんきろく！ '+n+'もん れんぞく！':n>1?n+'もん れんぞく！ '+happy:n?happy:'やりかたを たしかめたね！'):(z.hints||z.miss?again:ready);
  line.textContent=name+'「'+message+'」';
  if(z.locked){
   panel.querySelector('.help1425')?.remove();
   if(z.effect1425!==q){z.effect1425=q;stars(stage,n)}
   if(read().award&&!panel.querySelector('.award1425'))panel.querySelector('#next')?.append(E('strong','award1425','✦ '+read().award));
   return;
  }
  const plan=worked(q,z.k);
  if(!plan||panel.querySelector('.help1425'))return;
  const help=button('◆ おしえて',()=>{
   if(session!==z||z.q!==q||z.locked)return;
   hint();if(session===z&&!z.locked&&panel.isConnected)visual(panel,plan);
  });
  help.className='help1425';panel.querySelector('.practiceControls712 .choices')?.after(help);
 }
 function report(host){
  const d=modal(app,'まほうの せいちょう'),{body,head}=d;
  const state=read(),level=Math.min(4,num(state.rank)),st=num(state.stars),left=goals[level+1]-st;
  const show=()=>{
   const cover=E('div','board1425'),rows=E('div','side1425');
   cover.append(art(level>=3?'school1425-dress.png':'ribbon-magic-cheer.webp'),E('strong','',ranks[level]),E('span','','★ '+st+(level===4?'　おめでとう！':left<=0?'　しんきゅう！':'　あと '+left+'こ')));
   const entries=Object.values(state.records||{});
   const status=E('p','', 'ひとりで せいかいすると ★１こ。れんぞく きろく '+num(state.best)+'もん');
   if(level<4&&left<=0){
    rows.append(button('しんきゅうしきへ',()=>{
     if(!promote()){status.textContent='ほぞん できなかったよ。もういちど おしてね。';return}
     host?.();const now=level+1;
     cover.replaceChildren(art(now===2?'school1425-desk.png':now>=3?'school1425-dress.png':'ribbon-magic-cheer.webp'),E('strong','',ranks[now]));stars(cover,5);
     const lines=['','れんしゅうの せいかが ひかったね！','ほしの つくえを もらったよ！ もようがえで かざろう。','まほうがっこうの せいふくを もらったよ！ きせかえで きてね。','みんなの じまんの だいまほうつかいだよ！'];
     rows.replaceChildren(E('h3','','しんきゅう おめでとう！'),E('p','',lines[now]),button('よみあげ',()=>speak(lines[now],'レイディ先生')),button('きろくへ',()=>{d.close();report(host)}));
    }));
   }
   rows.append(status,E('small','','★15　ほしの つくえ　／　★35　がっこうの せいふく'));
   for(const [id,name] of Object.entries(subjects)){
    const group=entries.filter(r=>r.subject===id);if(!group.length)continue;
    rows.append(E('strong','',name+'　★ '+group.reduce((t,r)=>t+r.solo,0)+'　🏅 '+group.filter(r=>r.medal).length));
   }
   if(!entries.length)rows.append(E('p','','れんしゅうで ほしを あつめよう！'));
   for(const item of entries)if(item.medal||item.recovered)rows.append(E('div','', (item.medal?'🏅 ':'')+item.label+(item.recovered?'　にがてを こくふく！':'')));
   body.replaceChildren(cover,rows);
  };
  function parent(){
   const list=E('div','side1425 parent1425');
   list.append(E('h3','','保護者向け　取り組みの記録'),E('p','','今回の更新以降の通常練習、仲間との授業、クエストを集計。自力は初回ヒントなしの正答、サポートはヒント利用または誤答後に解き終えた数です。未完了・確認テスト・体験ゲームは含みません。'),
   E('p','','メダルは直近10問のうち5問以上に取り組み、自力正答が8割以上で獲得。克服はサポート利用後、別の日に同じ項目で自力正答した記録です。称号は学習量の目安で、学年修了の認定ではありません。'));
   for(const type of ['unit:','lesson:','quest:','clue:']){
    list.append(E('strong','',type==='unit:'?'通常練習':type==='lesson:'?'仲間との授業':type==='quest:'?'クエストの計算':'クエストの謎解き'));
    const group=Object.entries(state.records||{}).filter(([id])=>id.startsWith(type));
    if(!group.length)list.append(E('small','','まだ記録がありません'));
    for(const [,r] of group)list.append(E('p','',subjects[r.subject]+'　'+r.label+'　自力 '+r.solo+' ／ サポート '+r.guided+'　直近 '+r.recent.reduce((a,b)=>a+b,0)+' / '+r.recent.length+'　最終 '+r.last+(r.waiting?'　復習候補':'')+(r.recovered?'　克服済み':'')));
   }
   body.replaceChildren(list);
  }
  head.append(button('きろく',show),button('保護者の方へ',parent));show();
 }
 function quest(g,refresh,lesson=null){
  if(studyLimitReached709())return studyLimitScreen709();
  const now=globalThis.studyNow1403||Date.now,owner=s;
  let began=now(),timer,locked=false;
  const elapsed=()=>Math.max(0,Math.floor((now()-began)/1000));
  function persist(next){
   const seconds=elapsed(),patch={school1425:next};
   if(seconds)patch.logs=[...s.logs,{date:today(),k:'school1425',n:0,c:0,seconds,source:'quest1425'}];
   if(!commitFields1399(patch)){warning.textContent='ほぞん できなかったよ。もういちど おしてね。';return false}
   began+=seconds*1000;warning.textContent='';refresh();return true;
  }
  function finish(){
   if(timer&&elapsed()&&!persist(read()))return false;
   clearInterval(timer);timer=null;return true;
  }
  const d=modal(app,'きょうの クエスト',finish),{body,head}=d,warning=E('strong','warn1425');
  warning.setAttribute('role','alert');head.append(warning);
  function check(){
   if(!d.live()){clearInterval(timer);return false}
   if(studyLimitReached709(elapsed())||dayKey()!==run.day){
    if(!finish())return false;
    d.close();if(studyLimitReached709())studyLimitScreen709();else refresh();return false;
   }
   return s===owner;
  }
  const key=lesson===null?'run':'lesson'+lesson;
  let run=read()[key];
  if(run?.day!==dayKey()){
   run=challenge(dayKey(),g,read());
   if(lesson!==null)run={...run,id:lesson,lesson:true};
  }
  function begin(){
   if(read()[key]!==run&&!persist({...read(),[key]:run})){body.replaceChildren(button('もういちど',begin));return}
   run=read()[key];
   if(run.i<3)timer=setInterval(check,1000);
   draw();
  }
  function draw(){
   const [title,f,bg,thing,icon,intro,end]=themes[run.id],[name,joy,,retry,happy]=friends[f];
   const field=E('div','board1425 scene1425'),side=E('div','side1425'),done=run.i>=3;
   d.name.textContent=(run.lesson?lessons[run.id]:title)+'　'+run.level+'ねん　'+Math.min(3,run.i+1)+' / 3';
   field.style.backgroundImage='url("assets/'+(done?['bg-ball','bg-tea-623','bg-garden-partial1241','bg-castle-night','bg-ball','bg-pond-after'][run.id]:bg)+'.webp")';
   field.append(art((done?joy:'ch-'+f+'-casual')+'.webp'),E('strong','',name+'「'+(done?run.lesson?happy:end:run.i===0?run.lesson?'いっしょに やってみよう！':intro:run.i===1?happy:'さいごの なぞだよ！')+'」'));
   field.append(E('span','loot1425',done?['🍪🍪🍪','🍰🫖☕','🌷🌷🌷','💎👑💎','🗝️🏰','🌷🧚🌷'][run.id]:icon.repeat(run.i)));
   body.replaceChildren(field,side);
   if(done){
    clearInterval(timer);timer=null;
    side.append(E('h3','',run.score===3?'ぜんもん せいかい！':run.lesson?'じゅぎょう クリア！':'クエスト クリア！'),E('p','','★ じぶんで '+run.score+'もん　♡ いっしょに '+(3-run.score)+'もん'),button('きろくを みる',()=>{d.close();report(refresh)}),button('がっこうへ',d.close));
    if(run.score===3)side.prepend(art("sprite879/gem.webp","pose1425"));
    stars(field,5);return;
   }
   const x=current(run),msg=E('p','',run.assisted?retry:x.text),answers=E('div','answers1425');
   side.append(E('strong','',x.text),answers,msg);msg.setAttribute('role','status');
   if(!run.assisted)msg.textContent='';
   function submit(value){
    if(locked||!check())return;
    const next=attempt(run,value);if(!next)return;
    locked=true;
    if(!persist(next)){locked=false;return}
    run=read()[key];locked=false;
    if(value===null){msg.textContent=retry;visual(d.root,x);return}
    if(value!==x.ans){msg.textContent=retry;for(const option of answers.children)if(option.textContent===String(value))option.disabled=true;return}
    stars(field,run.i);msg.textContent=x.a!==undefined?x.a+' '+x.op+' '+x.b+' ＝ '+x.ans+'　'+happy:x.steps.at(-1)[0];
    side.replaceChildren(msg,button(run.i===3?'できた！':'つぎへ ›',()=>{if(check())draw()}));
   }
   for(const v of x.opts)answers.append(button(String(v),()=>submit(v)));
   side.append(button('おしえて',()=>submit(null)),button('よみあげ',()=>speak(x.text,name)));
  }
  begin();
 }
 function school(quick,g){
  const bar=E('div','school1425');
  function refresh(){
   const p=read(),run=p.run?.day===dayKey()?p.run:null;
   const label=run?.i===3?'きょうの きろく':run?'クエストの つづき':'きょうの クエスト';
   bar.replaceChildren(button('なかまと じゅぎょう',()=>chooseClass(g,refresh)),button('✦ '+label,()=>quest(g,refresh)),button(rank(num(p.stars))>num(p.rank)?'★ しんきゅうしき':'★ '+num(p.stars)+'　まほうの きろく',()=>report(refresh)));
  }
  refresh();quick.prepend(bar);
 }
 return {worked,visual,classProblem,chooseClass,school,record,practice,math,parse,question,puzzle,attempt,challenge,dayKey,rank,promote,addScore,companion,quest,report};
})();
