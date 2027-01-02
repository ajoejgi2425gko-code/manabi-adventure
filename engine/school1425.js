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
 // One cast and progress indicator for daily questions, lessons and assessments.
 const classmates={
  math:['アクア','ch-aqua-casual.webp','ch-aqua-casual-joy.webp'],
  lang:['フローラ','ch-flora-casual.webp','art730-flora-joy.webp'],
  english:['ステラ','ch-stella-casual.webp','art730-stella-joy.webp'],
  review:['ミティ','mity-normal.webp','mity-excited.webp'],
  challenge:['ミラ','ch-mira.png','ch-mira-joy.png'],
  science:['フレア','ch-flare-casual.webp','ch-flare-casual-joy.webp'],
  social:['ルーナ','ch-luna-casual.webp','art745-luna-cheer.webp']
 };
 function classroom(t,i,total,guest){
  const [name,base,joy]=guest||classmates[t]||classmates.math;
  const rail=E('div','class1452'),pair=E('div','pair1452'),hero=art('ribbon-casual-smile.webp'),friend=art(base);
  const meter=E('progress','meter1452'),badge=art('sprite879/gem.webp'),level=E('div','level1452');
  meter.max=total;meter.value=i;meter.setAttribute('aria-label','おわった もんだい');
  level.append(badge,meter);pair.append(hero,friend);
  const line=E('strong','cheer1452',name+'と いっしょに！');
  rail.append(level,pair,line);
  function react(ok){
   hero.src='assets/ribbon-casual-'+(ok?'joy':'worried')+'.webp';
   friend.src='assets/'+(ok?joy:base);
   line.textContent=ok?'リボン「せいかい！」':name+'「ゆっくり みてね」';
   if(ok){meter.value=i+1;badge.className='gem1453';stars(rail,3);if(i+1===total)line.textContent='✦ ぜんぶ できたね！'}
   if(s.voiceEnabled1107!==false&&s.storyAutoVoice611!==false&&typeof speak==='function'){
    if(ok)speak('せいかい！','リボン');
    else speak('しっぱいしても だいじょうぶ。いっしょに れんしゅうしましょうね。','レイディ先生');
   }
  }
  return {rail,react};
 }
 function shape(board,text){
  const m=String(text).match(/^\s*([□○〇△◇☆])\s*は\s*どんな\s*かたち/);
  if(m){const mark=E('span','shape1452',m[1]);mark.setAttribute('aria-hidden','true');board.append(mark)}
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
  const history=history1426(state,k,solo,record,old);
  return {...state,history,stars:num(state.stars)+Number(solo),records:{...state.records,[k]:record},
   award:!old.medal&&medal?'たんげん メダル':!old.recovered&&recovered?'にがてを こくふく！':''};
 }
 // Called inside the same rollback boundary as the original answer.
 function record(z){
  if(!z||z.preview||z.q.game||z.q.gamePractice||z.k==='trace'||!units[z.k])return;
  const old=read(),solo=!z.miss&&!z.hints,streak=solo?(z.i?num(z.run1425):0)+1:0;
  z.run1425=streak;
  z.return1427=solo&&!!old.records?.["unit:"+z.k]?.plan?.miss;
  const next=addScore(old,'unit:'+z.k,units[z.k][1],subject(z),solo,today());
  next.records["unit:"+z.k].plan.lastPrompt=String(z.q.t||"").slice(0,300);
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
  const noun=theme(run)[3],u=seed%4;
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
  if(r.day%2===1)return rotate(r);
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
 const slot=r=>r.festival?'festival':r.lesson?'lesson'+r.id:'run';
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
 const current=r=>r.festival?seasonal(r):r.lesson?classProblem(r):r.i===2?puzzle(r):question(r);
 function attempt(r,value){
  if(!r||!Number.isInteger(r.i)||r.i<0||r.i>=3||r.day!==dayKey()||read()[slot(r)]!==r)return null;
  const x=current(r),right=value===x.ans;
  if(value!==null&&!x.opts.includes(value))return null;
  if(!right)return {...read(),[slot(r)]:{...r,assisted:true}};
  const solo=!r.assisted,score=r.score+Number(solo),key=r.festival?'festival:':r.lesson?'lesson:':r.i===2?'clue:':'quest:';
  const state=addScore(read(),key+r.level+':'+(r.festival?dateFor(r.day).month:r.id),r.level+'ねん・'+(r.lesson?lessons[r.id]:theme(r)[0]+(r.i===2?'・なぞ':'・けいさん')),x.subject||'math',solo,today());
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
   if(diagram(board,x,i)){}else if(each&&count&&each*count<=40&&count<=6&&each<=10)for(let j=0;j<count;j++)gems(each,0);
   else if(Number.isInteger(a)&&!each){gems(a,0,moved,removed);if(b)gems(b,take)}
   else board.append(E('strong','',i&&x.icon?x.icon:x.op?x.a+' '+x.op+' '+x.b+' ＝ '+(i===x.steps.length-1?x.ans:'？'):x.text));
   const tip=E('p','',t);
   const lesson=x.lesson;
   if(typeof storyText419==='function'&&lesson){
    if(lesson.some(v=>t.endsWith(v)))storyText419(tip,t,HMLesson996.parts);
    if(i&&board.firstChild)storyText419(board.firstChild,x.icon,HMLesson996.parts);
   }
   side.append(tip,button('よみあげ',()=>speak(t,'ミティ')));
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
 // The lesson index and the school test bank share unit IDs. Never expose test keys here.
 // Keep the exercise's actual reading out of assistance until the answer is final.
 function reading(k,text=''){
  if(/^(?:kanji|reverse48_[2-6])$/.test(k)&&!/よみかた|読みは/.test(text))return 'write';
  if(/^(?:read43|readings194|kanji47_[2-6])$/.test(k)||/どう\s*よむ|の\s*(?:よみかた|よみは|読みは|読み方)|なんと\s*よむ/u.test(text))return 'read';
  return '';
 }
 function prompt(z){
  const q=z.q,kind=reading(z.k,q.t);
  if(!kind)return q.audio||q.t;
  if(z.locked)return kind==='read'?'ただしい よみは、'+q.c+'。':q.t+'。こたえは、'+q.c+'。';
  return kind==='read'?'かんじを よんで、ただしい よみかたを えらぼう。':q.t;
 }
 function clue(kind){
  return kind==='write'?'ことばの いみと、もじの かたちを くらべよう。':'まえと うしろを つなげて、ことばに あう よみかたを さがそう。';
 }
 function exerciseHelp(q,k){
  const kind=reading(k,q.t);
  if(!kind)return guide(q,k);
  return {icon:'📖',text:'かんじの ヒント',steps:[[clue(kind)],['えらんだ こたえで、ぶんを はじめから よんでみよう。']]};
 }
 function guide(q,k){
  const t=String(q.t||''),ans=String(q.c??''),lesson=globalThis.HMLesson996?.example?.(k);
  const build=(icon,...steps)=>({text:t,icon,steps:steps.filter(Boolean).map(v=>[String(v)])});
  if(q.game==='clock'&&q.h>=1&&q.h<=12&&q.m>=0&&q.m<60)
   return {...build('', 'みじかい はりを みよう。'+q.h+'じ から はじめるよ。','ながい はりは ひとめもり １ぷん。５つで ５ふんだよ。',q.h+'じ '+q.m+'ふんの ところまで うごかそう。'),clock:[q.h,q.m]};
  if(q.game==='money'&&q.a+q.b===q.c&&q.a%10===0&&q.b%10===0)
   return {...build('',q.a+'えんを 10えんだまで つくろう。',q.b+'えんの ぶんも ならべよう。','10えんだまが '+q.c/10+'まい。あわせて '+q.c+'えんだよ。'),coins:[q.a/10,q.b/10]};
  if(q.game==='cake'&&q.a+q.b===q.c)return math(q.a,'+',q.b);
  if(k==='story'&&t.match(/(\d+)こ.*?(\d+)こ/)){
   const [,a,b]=t.match(/(\d+)こ.*?(\d+)こ/);if(+a + +b===Number(ans))return math(+a,'+',+b);
  }
  const x=worked(q,k),frac=t.match(/^(\d+)\/(\d+)\s*[＋+]\s*(\d+)\/(\d+)/);
  if(frac&&frac[2]===frac[4]&&+frac[2]<=20&&+frac[1] + +frac[3]<=+frac[2])
   return {...build('', 'まるい ケーキを '+frac[2]+'とうぶん したよ。',frac[1]+'きれに '+frac[3]+'きれを たそう。','したの かずは そのまま。こたえは '+ans+' だよ。'),cake:frac.slice(1,4).map(Number)};
  if(x)return x;
  if(/kanji|reverse48|read43|readings194/.test(k)){
   const ch=ans.match(/^\p{Script=Han}$/u)?.[0]||t.match(/[「『（](\p{Script=Han})[」』）]/u)?.[1];
   const target=t.match(/【(\p{Script=Han})/u)?.[1]||ch;
   const grade=k.match(/^(?:kanji47|reverse48)_([2-6])$/)?.[1];
   const row=grade&&typeof kanji47!=='undefined'&&kanji47[grade]?.find(r=>r[0]===target);
   if(row){
    const [letter,sound,example]=row,reading=k.startsWith('kanji47')?ans:sound;
    const use=reading===sound?example:t.match(/「(.+?)」/)?.[1]||letter;
    const meaning={愛:'たいせつに おもう きもち',孫:'こどもの こども',妻:'けっこんした あいての おんなの ひと',税:'くにや まちに おさめる おかね',型:'かたちを つくる もと',穴:'くぼんだ ところ',昨:'ひとつ まえの',達:'とどく、うまく なる'}[letter];
    const marked=t.match(/【([^】]+)】/)?.[1]||letter;
    return build(marked+'（'+reading+'）','ことばの なかで よんでみよう。',meaning||'「'+use+'」は どんな いみかな？','「'+use+'」の「'+marked+'」は「'+reading+'」と よむよ。');
   }
   const item=typeof kanjiRecords!=='undefined'&&kanjiRecords.find(v=>v.kanji===ch);
   if(item){
    const use=item.sentence.replace('（'+item.reading+'）',item.kanji);
    return build(item.kanji+'（'+item.reading+'）', 'ことばの なかで よんでみよう。',item.sentence,use+'。この もじを つかうよ。');
   }
  }
  if(/read|storylang|explainlang|sentence|evidence|summary|refer|subject|predicate|modifier|paragraph|structure|feel/.test(k)){
   const story=t.split(/。/).slice(0,-1).join('。');
   const word=ans.replace(/[。、]/g,'').trim();
   const quote=story.split('。').find(p=>p.includes(word));
   if(quote&&word)return {...build(quote,'なにを きかれたか たしかめよう。','いろの ついた ところが てがかりだよ。',quote+'。'),quote,word};
  }
  if(lesson)return {...build(lesson[1],lesson[0],'れいを みよう。'+lesson[1],q.detail||q.hint||'もんだいに もどって、ためしてみよう。'),lesson};
  const hint=q.hint||'もんだいの ことばを ひとつずつ たしかめよう。';
  return build(t,hint,q.detail&&q.detail!==hint?q.detail:'おなじ ところと ちがう ところを さがそう。');
 }
 function diagram(board,x,i){
  if(x.quote&&i){
   const word=E('strong'),at=x.quote.indexOf(x.word);
   word.append(E('span','',x.quote.slice(0,at)),E('mark','',x.word),E('span','',x.quote.slice(at+x.word.length)));board.append(word);return true;
  }
  if(x.coins){
   for(const n of x.coins.slice(0,i?2:1)){
    const row=E('div','coins1426');for(let j=0;j<n;j++)row.append(E('b','','10'));board.append(row);
   }return true;
  }
  if(x.cake){
   const [a,n,b]=x.cake,shape=E('div','cake1426'),end=(a+(i?b:0))*360/n;
   shape.style.background='repeating-conic-gradient(#673553 0deg 1deg,transparent 1deg '+360/n+'deg),conic-gradient(#ff799d 0deg '+360*a/n+'deg,#ffda75 '+360*a/n+'deg '+end+'deg,#fff9dc '+end+'deg)';
   board.append(shape,E('strong','',(i?a+b:a)+' / '+n));return true;
  }
  if(x.clock){
   const [h,m]=x.clock,face=E('div','clock1426');
   for(let j=1;j<=12;j++){const n=E('b','',String(j));n.style.left=(50+41*Math.sin(Math.PI*j/6))+'%';n.style.top=(50-41*Math.cos(Math.PI*j/6))+'%';face.append(n)}
   const hour=E('i'),minute=E('i','minute1426');face.append(hour,minute);board.append(face);
   const set=v=>{hour.style.transform='rotate('+(30*h+v/2)+'deg)';minute.style.transform='rotate('+(6*v)+'deg)'};
   set(0);if(i)requestAnimationFrame(()=>{if(face.isConnected)set(m)});return true;
  }
  if(x.op==='÷'&&x.b>0&&x.b<=10&&x.ans<=12&&x.a<=60){
   const grid=E('div','shares1426');
   for(let j=0;j<x.b;j++){const plate=E('span');plate.append(art('ch-'+Object.keys(friends)[j%5]+'-casual.webp'),E('small','',i?'🍪'.repeat(x.ans):'？'));grid.append(plate)}
   board.append(grid);return true;
  }
  return false;
 }
 function history1426(state,k,solo,record,old){
  const now=dayKey(),history={...state.history},d=history[now]||{n:0,c:0,won:0};
  history[now]={n:d.n+1,c:d.c+Number(solo),won:d.won+Number(record.recovered&&!old.recovered)};
  if(!state.history?.[now])for(const key in history)if(Number(key)<now-399)delete history[key];
  const last=old.plan||{},run=solo?num(last.run)+1:0,miss=solo?0:num(last.miss)+1;
  const level=Number.isInteger(last.level)?last.level:1;
  const stage=!solo?0:last.due&&now>=last.due?Math.min(3,num(last.stage)+1):num(last.stage);
  record.plan={level:Math.max(0,Math.min(2,level+(run&&run%3===0?1:miss&&miss%2===0?-1:0))),run,miss,stage,
   due:!solo?now+1:last.due&&now<last.due?last.due:now+[1,3,7,14][stage]};
  return history;
 }
 function calendar(first,n){
  const out={days:0,n:0,c:0,won:0,time:0};
  for(let i=0;i<n;i++){
   const d=read().history?.[first+i];if(!d)continue;
   out.days++;out.n+=d.n;out.c+=d.c;out.won+=d.won;
  }
  for(const l of [...(s.logs||[]),...(s.assessment998||[])]){
   const m=String(l?.date).match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);if(!m||l.preview)continue;
   const at=Date.UTC(+m[1],+m[2]-1,+m[3])/86400000;
   if(at>=first&&at<first+n)out.time+=num(l.seconds);
  }
  out.pct=out.n?Math.round(out.c*100/out.n):null;
  return out;
 }
 function periods(mode,now=new Date()){
  const y=now.getFullYear(),m=now.getMonth(),today=dayKey(now),mon=today-(now.getDay()+6)%7;
  return [3,2,1,0].map(delta=>{
   const start=mode==='month'?Date.UTC(y,m-delta,1)/86400000:mon-7*delta;
   const end=mode==='month'?Date.UTC(y,m-delta+1,1)/86400000:start+7;
   const d=new Date(start*86400000);
   return {...calendar(start,Math.min(today+1,end)-start),label:(d.getUTCMonth()+1)+'月'+(mode==='month'?'':d.getUTCDate()+'日〜')};
  });
 }
 function bar(label,pc,caption){
  const row=E('div','graph1426'),g=E('progress');
  g.max=100;g.value=pc??0;g.setAttribute('aria-label',label);row.append(E('span','',label),g,E('span','',caption));return row;
 }
 function weekGoal(){return '今週の目標　'+periods('week')[3].n+' / '+(read().goal||15)+'問（保護者設定で変更）'}
 function summary1426(list,mode='week'){
  const box=E('section','summary1426'),history=periods(mode),p=history[3],prev=history[2],diff=p.pct===null||prev.pct===null?null:p.pct-prev.pct;
  const change=diff===null?'比較データなし':(diff>0?'+':'')+diff+'ポイント';
  box.append(E('strong','',mode==='month'?'今月の学習':'今週の学習（月曜始まり）'),button('週間',()=>{box.remove();summary1426(list,'week')}),button('月間',()=>{box.remove();summary1426(list,'month')}));
  box.append(E('p','',p.days+'日　'+p.n+'問　自力 '+(p.pct===null?'―':p.pct+'%')+'（前期比 '+change+'）　克服 '+p.won+'件'),
   E('p','','記録時間 '+Math.floor(p.time/60)+'分'+p.time%60+'秒（テスト等を含む）。日数と正答率は今回の更新後に練習・授業・クエストで解き終えた問題が対象。今期は今日まで。'));
  for(const d of history)box.append(bar(d.label,d.pct,d.n?d.c+' / '+d.n+'問':'データなし'));
  const st=read();
  box.append(E('h4','weekGoal1447',weekGoal()),E('h4','','教科別の自力正答率と復習候補（累計）'));
  const records=Object.values(st.records||{});
  for(const [t,label] of Object.entries(subjects)){
   const rows=records.filter(v=>v.subject===t),c=rows.reduce((a,x)=>a+x.solo,0),n=rows.reduce((a,x)=>a+x.solo+x.guided,0);if(!n)continue;
   const pc=Math.round(c*100/n);
   box.append(bar(label,pc,pc+'%（'+n+'問）'));
  }
  const rated=records.filter(r=>r.recent.length>=3).sort((a,b)=>a.recent.filter(Boolean).length/a.recent.length-b.recent.filter(Boolean).length/b.recent.length);
  const strong=rated.filter(r=>r.recent.filter(Boolean).length>=r.recent.length*.8).slice(-3).reverse();
  const weak=records.filter(r=>r.waiting||r.plan?.due<=dayKey()).slice(0,3);
  box.append(E('p','','得意な取り組み（直近3問以上で自力8割以上）　'+(strong.map(r=>r.label).join('、')||'集計中')),E('p','','次のおすすめ　'+(weak.map(r=>r.label).join('、')||'新しい単元に挑戦')));
  if(globalThis.HMCourse995)for(let g=1;g<=6;g++){
   const lines=['math','lang'].map(t=>{
    const keys=HMCourse995.keys(String(g),t),count=keys.filter(k=>HMCourse995.metrics(s,k).state==='ready').length;
    return subjects[t]+' '+count+' / '+keys.length;
   });
   const cert=read().certificates?.[g],a=albumData(g);
   box.append(E('div','',g+'年　'+lines.join('　')+'　合格 '+a.items.filter(v=>v.passed).length+' / '+a.items.length+(cert?'　修了証 '+cert.date:a.complete?'　図鑑で修了式を開けます':'')));
  }
  box.append(E('small','','学年別は既存コースの練習目標を満たした単元数です。'));
  for(const exam of (s.assessment998||[]).filter(x=>x.month1426&&x.n===5).slice(-5).reverse())box.append(E('p','',exam.month1426+' 月例テスト　'+(units[exam.k]?.[1]||exam.k)+'　'+exam.correct+' / 5'));
  list.prepend(box);
 }
 function goalSettings(parent,inside=false){
  if(!parent||parent.querySelector('.goal1426'))return;
  const row=E('section','panel goal1426'),label=E('label','','週の目標（1～500問） '),input=E('input'),note=E('p');
  input.type='number';input.min=1;input.max=500;input.value=read().goal||15;label.append(input);
  row.append(E('h3','','学習レポート'),label,button('目標を保存',()=>{
   const n=Number(input.value);if(!Number.isInteger(n)||n<1||n>500){note.textContent='1～500の整数を入力してください。';return}
   if(!commitFields1399({school1425:{...read(),goal:n}})){note.textContent='保存できませんでした。もう一度お試しください。';return}
   note.textContent='週に'+n+'問を目標にしました。';
   const goal=parent.querySelector('.weekGoal1447');
   if(goal)goal.textContent=weekGoal();
  }));
  if(!inside)row.append(button('レポートを見る',()=>report(null,true)));
  row.append(note);
  const caption=E('p','','今日の学習の問題数（開始済みの分は変更しません）');
  const options=[];
  row.append(caption);
  for(const count of [8,16,24]){
   const choice=button(count+'問',()=>{
    if(!commitFields1399({school1425:{...read(),dailySize:count}})){note.textContent='保存できませんでした。';return}
    caption.textContent='次の学習から '+count+'問（開始済みの分は変更しません）';note.textContent='保存しました。';
    for(const opt of options)opt.setAttribute('aria-pressed',String(opt===choice));
   });
   options.push(choice);choice.setAttribute('aria-pressed',String((read().dailySize||16)===count));row.append(choice);
  }
  caption.textContent+='　現在 '+(read().dailySize||16)+'問';parent.prepend(row);
 }
 function dateFor(day){
  const d=new Date(day*86400000);
  return {month:d.getUTCMonth()+1,period:d.toISOString().slice(0,7)};
 }
 const festivals=[
  ['ゆきの おか','ゆきだるま','⛄','bg-castle-night'],['チョコの おみせ','チョコ','🍫','bakery779'],
  ['はなかざり','リボン','🎀','bg-ball'],['さくらの にわ','はなびら','🌸','bg-garden-partial1241'],
  ['かぜの おまつり','かざぐるま','🌀','bg-forest'],['あめの おんがくかい','しずく','💧','bg-pond-after'],
  ['ほしまつり','ほし','⭐','bg-star-after'],['なつの えんにち','ふうせん','🎈','bg-ball'],
  ['おつきみ','おだんご','🍡','bg-castle-night'],['まほうの よる','かぼちゃ','🎃','magic-library'],
  ['もりの おみやげ','どんぐり','🌰','bg-forest'],['ひかりの もみのき','かざり','🎁','bg-star-after']
 ];
 const festivalsText=[
  ['そりに のせよう！','ゆきの おかが にぎやかに なったよ。'],['ともだちに チョコを とどけよう。','あまい かおりで みんな にっこり！'],
  ['おそろいの かみかざりを つくろう。','かみかざり、にあうね！'],['さくらの みちを つくろう。','はなびらの みちを おさんぽしよう。'],
  ['かぜを つかまえよう！','くるくる まわって きれいだね！'],['あめの おとで えんそうしよう。','ぽろん、ぽろん。あめの うただよ。'],
  ['よぞらに ほしを かざろう。','わたしたちの せいざが できたよ。'],['ふうせんを くばろう！','おまつりが はじまったよ。'],
  ['おつきさまに おそなえしよう。','まんまるの おつきさまが でたね。'],['かぼちゃの ランプを つくろう。','まほうの あかりが ともったよ！'],
  ['もりの りすを てつだおう。','ふゆの じゅんびが できたね。'],['もみのきを かざろう！','てっぺんの ほしが ひかったよ！']
 ];
 function theme(r){
  if(!r.festival)return themes[r.id];
  const m=dateFor(r.day).month-1,[title,noun,icon,bg]=festivals[m];
  return [title,Object.keys(friends)[m%5],bg,noun,icon,...festivalsText[m]];
 }
 function seasonal(r){
  if(r.i<2)return question({...r,day:r.day+36});
  const [,,,,icon]=theme(r),a=3+r.day%6,b=a+1+(r.day*7+r.level)%(r.level>3?12:5);
  return {...math(b,'-',a),text:icon+' が '+a+'こ。あと いくつで '+b+'こに なる？',opts:[b-a,b-a+1,b-a-1].sort((u,v)=>(u+r.day)%3-(v+r.day)%3)};
 }
 function progressPlan(k){return read().records?.['unit:'+k]?.plan}
 function variant(k,original,avoid,force=false){
  const p=progressPlan(k);
  if(force&&p&&!original.game&&!original.gamePractice&&!original.audio&&typeof make==='function'&&typeof r==='function'){
   const g=typeof session!=='undefined'&&session?.course995?.g;
   for(let i=0;i<6;i++){
    const x=typeof HMStudy507!=='undefined'&&HMStudy507.keys.includes(k)?HMStudy507.math(k,p.level,r):
     g&&typeof HMStudy693!=='undefined'&&HMStudy693.supported(g,k)?HMStudy693.problem(k,p.level,r):null;
    if(!x)break;
    if(x.text!==(avoid||p.lastPrompt))return make(x.text,x.c,x.opts||[x.c+1,x.c+2],'',x.hint||'おしえて で たしかめよう。');
   }
  }
  if(!force&&(!p||!p.miss))return original;
  if(original.game||original.gamePractice||original.audio||k==='trace')return original;
  const previous=avoid||p?.lastPrompt;
  let q=original;
  for(let j=0;j<12;j++){
   if(q.t!==previous||k==='book12'||k==='book18')return q;
   if(typeof globalThis.question!=='function')break;
   q=globalThis.question(k);
   if(q.game||q.gamePractice||q.audio)return original;
  }
  return original;
 }
 function adaptive(k,base){
  const p=progressPlan(k);
  if(!p)return base;
  return p.level;
 }
 function reviews(g){
  const entries=[];
  if(!globalThis.HMCourse995)return entries;
  for(const t of ['math','lang'])for(const k of HMCourse995.keys(String(g),t)){
   const rec=read().records?.['unit:'+k];
   if(rec?.plan&&(rec.plan.miss||rec.plan.due<=dayKey()))entries.push({k,t,rec});
  }
  return entries.sort((a,b)=>Number(!a.rec.plan.miss)-Number(!b.rec.plan.miss)||a.rec.plan.due-b.rec.plan.due);
 }
 function startReview(g,k,t){
  if(session)return;if(studyLimitReached709())return studyLimitScreen709();
  gradeMenu45(String(g),t);start(k);
  const z=session;
  if(!z||z.k!==k||!app.querySelector('.practice712'))return;
  z.course995={g:String(g),t,owner:s};z.review1426=true;
  const q=variant(k,z.q,null,true);
  if(q!==z.q){z.q=q;z.seen=[practiceKey430(q)];renderQ()}else practice(app,z)
 }
 function events(g,refresh){
  const d=modal(app,'ふくしゅう と ぎょうじ'),cover=E('div','board1425'),list=E('div','side1425');
  const day=dayKey(),{month,period}=dateFor(day),name=festivals[month-1][0];
  const schedule=reviews(g),done=read().festival?.day===day&&read().festival.i===3;
  const best=Object.values(read().records||{}).filter(x=>x.medal).length;
  const image=art(best>=3?'school1425-dress.png':'ribbon-magic-cheer.webp');
  cover.append(image,E('strong','',month+'がつ　'+name),E('span','','🏅 '+best+' まい'));
  d.body.append(cover,list);
  list.append(E('strong','','にがて こくふく チャレンジ'));
  if(!schedule.length)list.append(E('small','','いまは ふくしゅうの よていが ないよ。'));
  for(const {k,t,rec} of schedule)list.append(button((rec.plan.miss?'もういちど　':'ふくしゅう　')+rec.label,()=>{d.close();startReview(g,k,t)}));
  list.append(button((done?'★ ':'✦ ')+name,()=>{d.close();quest(g,refresh,'festival')}));
  const week=periods('week')[3],goal=read().goal||15;
  if(week.n>=goal||best>=3)list.append(button('おいわいの まほう',()=>{
   const msg=week.n>=goal?'こんしゅうの もくひょう たっせい！':'メダルが ３まい あつまったね！';
   const fn=Object.values(friends)[(month-1)%5];
   cover.replaceChildren(art(fn[1]+'.webp'),E('strong','',msg),E('span','',fn[0]+'「'+fn[4]+'」'));
   stars(cover,6);speak(msg,fn[0]);
  }));

  list.append(E('strong','',month+'がつの テスト　５もん'));
  const choices=[];
  if(globalThis.HMAssessment998)for(const t of ['math','lang']){
   const ready=HMCourse995.keys(String(g),t).filter(k=>HMAssessment998.eligible(String(g),t,k));
   if(ready.length)choices.push({k:ready[(month-1)%ready.length],t});
  }
  if(!choices.length)list.append(E('small','','れんしゅうで ５もん いじょう、ひとりで ８わり できた たんげんから はじまるよ。'));
  for(const {k,t} of choices){
   const result=(s.assessment998||[]).find(x=>x.k===k&&x.month1426===period&&x.n===5);
   const b=button((result?result.correct+' / 5　':'')+units[k][1],()=>{d.close();HMAssessment998.open(String(g),t,k,false,period)});
   b.disabled=!!result;list.append(b);
  }
 }
 // Each lesson alternates between its core topic and a second hands-on topic.
 function rotate(r){
  const {id,level:g,day:d,i}=r;
  const n=(d+3*i)%5+2;
  const make=(text,ans,v,w,icon,why,subject='math')=>{
   const opts=[ans,v,w];for(let j=0;j<(d+i)%3;j++)opts.push(opts.shift());
   return {text,ans,opts,icon,subject,steps:[[friends[themes[id][1]][2]],[why]]};
  };
  if(id===0){
   const a=g===1?5+n:n*(g+1+i),b=g===1?n-1:n,op=g===1?'-':g===2?'×':'÷';
   const x=math(a,op,b),opts=[x.ans+1,x.ans,x.ans-1];if(i)opts.push(...opts.splice(0,i));
   return {...x,text:'ダンスの れんしゅう！ '+a+' '+op+' '+b+' は？',opts};
  }
  if(id===2){
   const unit=g===1?'はい':'ミリリットル',a=g===1?n:n*100,b=g===1?i+1:(i+1)*50;
   const x=math(a,'+',b),opts=[a,a+b,b];if(a===b)opts[2]=b+1;
   for(let j=0;j<(d+i)%3;j++)opts.push(opts.shift());
   return {...x,text:'ジュースを '+a+unit+' と '+b+unit+' あわせると なん'+unit+'？',opts};
  }
  if(id===3){
   if(g<3){
    const names=['さんかく','しかく','まる'],icons=['△','□','○'],at=(d+i)%3;
    return make('ほしの ならびを つないだよ。'+icons[at]+' は？',names[at],names[(at+1)%3],names[(at+2)%3],icons[at],['かどが ３つだよ。','かどが ４つだよ。','かどが ないよ。'][at]);
   }
   const a=n+1,b=i+2,z=g===3?(a+b)*2:a*b;
   return make('たて '+a+'cm、よこ '+b+'cmの ちょうほうけい。'+(g===3?'まわりは なんcm？':'めんせきは なんcm²？'),z,z-1,z+1,'▭',g===3?'たてと よこを たして ２ばいに するよ。':'たてと よこを かけるよ。');
  }
  const bank=id===1?[
   ['ねこが ほんを よんだ。よんだのは だれ？','ねこ','ことり','うさぎ','ねこ → ほん','「が」の まえが てがかりだよ。'],
   ['あさ パンを たべた。いつ たべた？','あさ','ひる','よる','☀ → パン','さいしょの ことばを みよう。'],
   ['「おおきい」の はんたいは？','ちいさい','ながい','おもい','● → ・','おおきさの ことばを さがしてね。'],
   ['かさを ひらいた。なぜなら あめが ふったから。りゆうは？','あめが ふった','はれた','ゆきが ふった','☔','「なぜなら」の あとを よもう。'],
   ['「さきに あらい、それから きる」。あとで するのは？','きる','あらう','たべる','あらう → きる','「それから」の あとが てがかりだよ。'],
   ['「しずかに あるく」。あるきかたを しめすのは？','しずかに','あるく','はやい','しずかに → あるく','どんなふうに あるくのかな？']
  ]:[
   ['たまごから かえると オタマジャクシに なるのは？','カエル','スズメ','ネコ','🐸','しっぽが ちぢんで あしが はえるよ。'],
   ['はねを うごかして とぶのは？','チョウ','カタツムリ','ダンゴムシ','🦋','はねが ４まい あるよ。'],
   ['ヒマワリで きいろく みえるのは？','はな','ね','くき','🌻','はなびらの いろを みよう。'],
   ['モンシロチョウの ようちゅうの つぎは？','さなぎ','たまご','おとな','ようちゅう → ？ → チョウ','さなぎの なかで すがたが かわるよ。'],
   ['こんちゅうの あしが つく ところは？','むね','あたま','はら','あたま・むね・はら','まんなかの ぶぶんに ６ぽん つくよ。'],
   ['アゲハチョウの ようちゅうが たべるのは？','ミカンの は','いし','かわの すな','🌿','ミカンの なかまの はを たべるよ。']
  ];
  return make(...bank[i+(g>=3?3:0)],id===1?'lang':'science');
 }
 // Use the same passing records as the course. A certificate is a dated snapshot.
 function albumData(g){
  const exam=globalThis.HMAssessment998,course=globalThis.HMCourse995;
  if(!exam||!course)return {items:[],complete:false};
  const keys=new Set(exam.keys()),items=[];
  for(const t of ['math','lang'])for(const k of course.keys(String(g),t)){
   if(!keys.has(k)||items.some(v=>v.k===k))continue;
   const passed=exam.certified(k),m=course.metrics(s,k),r=read().records?.['unit:'+k];
   const stage=passed?3:m.state==='ready'?2:r||m.state!=='new'?1:0;
   items.push({t,k,stage,passed,n:m.n,c:m.c,ready:m.state==='ready',label:units[k][1]});
  }
  return {items,complete:items.length>0&&items.every(v=>v.passed)};
 }
 function graduate(g){
  if(!/^[1-6]$/.test(String(g)))return false;
  const {items,complete}=albumData(g),old=read();
  if(!complete)return false;
  const certs={...old.certificates};
  if(!certs[g])certs[g]={date:today(),n:items.length,math:items.filter(v=>v.t==='math').length};
  const all=[1,2,3,4,5,6].every(i=>certs[i])&&HMAssessment998.keys().every(k=>HMAssessment998.certified(k));
  if(old.certificates?.[g]&&(!all||old.trophy1427))return true;
  return commitFields1399({school1425:{...old,certificates:certs,trophy1427:!!(old.trophy1427||all)}});
 }
 const cheers=[
  'ひとつずつ できることが ふえたね！','さいごまで あきらめなかったね！','きみの がんばりが はなを さかせたよ！',
  'むずかしい なぞも とけたね！','かんがえる ちからが ほしみたいに ひかってる！','６ねんの まほうが みんなを てらしているよ！'
 ];
 function album(g=1,selected=null){
  const d=modal(app,'まほうせき ずかん'),body=d.body;
  function show(grade){
   const {items,complete}=albumData(grade),n=items.filter(v=>v.passed).length;
   const detail=E('div','board1425'),list=E('div','side1425'),tabs=E('div','tabs1427');
   for(let i=1;i<=6;i++){
    const b=button(String(i)+'ねん'+(read().certificates?.[i]?' ★':''),()=>show(i));
    b.setAttribute('aria-pressed',String(i===grade));tabs.append(b);
   }
   const info=E('div','info1427'),tiles=new Map();detail.append(tabs,info);
   d.name.textContent='まほうせき ずかん　'+grade+'ねん　かんせい '+n+' / '+items.length;
   function select(v){
    for(const [k,b] of tiles)b.setAttribute('aria-pressed',String(k===v.k));
    const name=['まだ はじめていないよ','れんしゅうちゅう','あと テストだけ！','✓ かんせい！'][v.stage];
    const stone=art('stone1472-'+v.stage+'.svg','stone1427 stage'+v.stage);
    const go=button(v.passed?'もういちど れんしゅう':v.ready?'かくにん テストへ':'れんしゅうする',()=>{
     if(session)return;
     if(studyLimitReached709()){d.close();studyLimitScreen709();return}
     d.close();gradeMenu45(String(grade),v.t);
     if(v.ready&&!v.passed)HMAssessment998.open(String(grade),v.t,v.k,false,null,true);
     else {
      app.querySelector('.academyTabs746 [data-key="quick"]')?.click();
      HMCourse995.launch(String(grade),v.t,v.k,true);
     }
    });
    info.replaceChildren(stone,E('strong','',v.label+'　'+name),E('small','',v.passed?'ごうかく おめでとう！':v.ready?'テストで ５もんのうち ４もん できたら かんせい！':v.n<5?'まず あと '+(5-v.n)+'もん れんしゅうしよう。':'じぶんで できたのは '+v.n+'もんの うち '+v.c+'もん。５もんに ４もんを めざそう。'),go);
   }
   for(const t of ['math','lang']){
    const group=items.filter(v=>v.t===t);
    list.append(E('strong','',subjects[t]+'　かんせい '+group.filter(v=>v.passed).length+' / '+group.length));
    const grid=E('div','grid1427');
    for(const v of items.filter(x=>x.t===t)){
     const b=button('',()=>select(v));b.append(art('stone1472-'+v.stage+'.svg','stone1427 stage'+v.stage),E('span','',v.label));
     const status=['まだ','れんしゅうちゅう','テストへ','✓ かんせい'][v.stage];
     tiles.set(v.k,b);if(v.passed)b.className='done1445';else if(v.ready)b.className='ready1472';
     b.append(E('small','',status));b.setAttribute('aria-label',v.label+'　'+status);grid.append(b);
    }
    list.append(grid);
   }
   if(items.length)select(items.find(v=>v.k===selected)||items.find(v=>!v.passed)||items[0]);
   detail.append(E('small','','６つの しょうじょうと ぜんたんげん ごうかくで おへやに トロフィー！'));
   if(complete||read().certificates?.[grade]){
    const b=button(read().certificates?.[grade]?'しょうじょうを みる':'★ しゅうりょうしきへ',()=>{
     if(!graduate(grade)){b.textContent='ほぞん できなかったよ。もういちど';return}
     const cert=read().certificates[grade],[who,img]=Object.values(friends)[(grade-1)%5],msg=cheers[grade-1];
     const sheet=E('section','certificate1427');
     sheet.append(E('h2','','✦　しゅうりょうしょう　✦'),E('strong','','まほうがっこう　'+grade+'ねん'),E('p','','さんすう '+cert.math+' ・ こくご '+(cert.n-cert.math)+' たんげん'),E('p','','すべての テストに ごうかくしました。'),E('small','',cert.date+'　レイディせんせい'));
     const party=E('div','board1425');
     party.append(art(img+'.webp'),E('strong','',who+'「'+msg+'」'),button('ずかんへ',()=>show(grade)));
     if(read().trophy1427)sheet.append(art('school1427-trophy.svg'),E('small','','おへやに トロフィーを かざれるよ！'));
     body.replaceChildren(party,sheet);stars(party,6);speak(msg,who);
    });
    detail.insertBefore(b,info);
   }
   body.replaceChildren(detail,list);
   if(tiles.has(selected))tiles.get(selected).scrollIntoView?.({block:'nearest'});
  }
  show(/^[1-6]$/.test(String(g))?Number(g):1);
 }
 function retryExam(parent,k,q,chosen){
  const owner=s,wrap=E('div','retry1427'),name=friends[companion({k})][0];
  const problem={t:q.prompt,c:q.c,opts:q.opts};
  const status=E('p','',name+'「'+correction(problem,k,chosen)+'」');
  status.setAttribute('role','status');
  const start=button('もういちど とく',()=>{
   if(owner!==s)return;
   const row=E('div','buttons1427'),kind=reading(k,q.prompt);
   const answers=kind?[...parent.children].filter(n=>n!==wrap):[];
   if(kind){
    stopStoryVoice611();
    answers.forEach(n=>n.hidden=true);
    row.classList.add('kanjiAnswer1392');
    row.append(E('strong','kanjiAnswer1392',q.prompt));
   }
   const help=button('いっしょに かんがえる',()=>visual(app,exerciseHelp(problem,k)));
   let solved=false;
   for(const opt of q.opts){
    const b=button(String(opt),()=>{
     if(solved)return;
     if(opt!==q.c){
      b.disabled=true;status.textContent=name+'「'+correction(problem,k,opt)+'」';return;
     }
     solved=true;status.textContent=name+'「できたね！ さいごまで がんばったね！」';
     answers.forEach(n=>n.hidden=false);row.remove();help.remove();stars(wrap,5);
    });
    row.append(b);
   }
   wrap.replaceChildren(status,help,row,E('small','','ときなおしても テストの てんは かわらないよ。'));
  });
  wrap.append(start);parent.append(wrap);
 }
 function correction(q,k,pick){
  const x=parse(q),v=Number(pick);
  if(x&&Number.isFinite(v)){
   const {a,b,op,ans}=x;
   if(op==='+'&&v===Math.abs(a-b))return 'へらさずに、ふたつを あわせよう。';
   if(op==='-'&&v===a+b)return 'ふやさずに、ひく ぶんを とろう。';
   if(op==='×'&&v===a+b)return a+'こずつ '+b+'くみを つくろう。';
   if(op==='÷'&&v===a*b)return b+'くみに おなじ かずずつ わけよう。';
   if(Math.abs(v-ans)===1)return 'あと すこし！ １つずつ かぞえなおそう。';
   if(op==='+'&&v===ans-10)return '10の まとまりを わすれていないかな？';
   if(op==='-'&&v===ans+10)return '10を かりた あとの くらいを みよう。';
  }
  if(/kanji|reverse48|readings/.test(k))return 'まえと うしろの もじも つなげて よもう。';
  if(/read|story|sentence|refer|paragraph/.test(k))return 'なにを きかれたかな？ ぶんから さがそう。';
  if(/frac|fm46|fd46/.test(k))return 'いくつに わけたか、したの かずを みよう。';
  return 'いっしょに やりかたを たしかめよう。';
 }
 function practice(panel,z){
  if(z.preview)return;
  const stage=panel.querySelector('.rehearsal712'),face=stage?.querySelector('.teacherPortrait782'),line=stage?.querySelector('.teacher739');
  if(!line||!face)return;
  const t=z.review1426?'review':subject(z),[name,base,joy]=classmates[t]||classmates.math,q=z.q;
  const ready='いっしょに やってみよう！',again='ひとつずつ たしかめよう。',happy='よく できたね！';
  face.src='assets/'+(z.locked?joy:base);face.alt=name;
  const n=num(z.run1425);
  const message=z.locked?(z.best1425?'しんきろく！ '+n+'もん れんぞく！':n>1?n+'もん れんぞく！ '+happy:n?happy:'やりかたを たしかめたね！'):(z.hints||z.miss?again:ready);
  const retry=z.retry1427?.q===q&&!z.locked;
  line.textContent=name+'「'+(retry?correction(q,z.k,z.retry1427.pick):z.locked&&z.return1427?'こんどは ひとりで できたね！ すごい！':message)+'」';
  if(z.locked){
   panel.querySelector('.help1425')?.remove();
   if(z.effect1425!==q){z.effect1425=q;stars(stage,z.return1427?6:n)}
   if(read().award&&!panel.querySelector('.award1425'))panel.querySelector('#next')?.append(E('strong','award1425','✦ '+read().award));
   return;
  }
  const promptNode=panel.querySelector('.learningQuestion292');
  if(promptNode&&!promptNode.querySelector('.shape1452'))shape(promptNode,q.t);
  const plan=exerciseHelp(q,z.k);
  const existing=panel.querySelector('.help1425');
  if(existing&&retry)existing.textContent='◆ '+name+'と ときなおす';
  if(!plan||existing)return;
  const help=button(retry?'◆ '+name+'と ときなおす':'◆ おしえて',()=>{
   if(session!==z||z.q!==q||z.locked)return;
   hint();if(session===z&&!z.locked&&panel.isConnected)visual(panel,plan);
  });
  help.className='help1425';const choices=panel.querySelector('.practiceControls712 .choices');
  if(choices&&!q.game&&!q.gamePractice)choices.after(help);else panel.querySelector('.practiceControls712')?.append(help);
 }
 function report(host,parents=false,settings=null,g=1){
  const d=modal(app,'がくしゅうの きろく',()=>{host?.()}),{body,head}=d;
  const state=read(),level=Math.min(4,num(state.rank)),st=num(state.stars),left=goals[level+1]-st;
  const show=()=>{
   const cover=E('div','board1425'),rows=E('div','side1425');
   cover.append(art(level>=3?'school1425-dress.png':'ribbon-magic-cheer.webp'),E('strong','',ranks[level]),E('span','','★ '+st+(level===4?'　おめでとう！':left<=0?'　しんきゅう！':'　あと '+left+'こ')));
   const status=E('small','','ひとりで できると ★１こ。');
   const run=todayRun(g),n=run?.answers.length||0,total=run?.total||Number(state.dailySize)||16;
   const week=calendar(dayKey()-6,7),due=reviews(g);
   rows.className+=' record1472';
   function block(label,text,count,max){
    const card=E('section','summary1472');
    card.append(E('strong','',label),E('span','',text));
    if(max){const bar=E('progress');bar.max=max;bar.value=count;bar.setAttribute('aria-label',label);card.append(bar)}
    rows.append(card);return card;
   }
   const dailyCard=block(grade(g)+'ねん　きょうの がくしゅう',n===total?total+'もん おわったよ！':n?n+'もん おわったよ。あと '+(total-n)+'もん':'まず １もん やってみよう！',n,total);
   if(n){
    dailyCard.append(E('div','','１かいで せいかいした かず'));
    for(const t of ['math','lang','english','review']){
     const answers=run.answers.filter((_,i)=>(run.tasks[i]?.review?'review':run.tasks[i]?.t)===t);
     if(answers.length)dailyCard.append(E('div','',(subjects[t]||'ふくしゅう')+'　'+answers.length+'もんの うち '+answers.filter(Boolean).length+'もん'));
    }
   }
   rows.append(button(n===total?'きょうの けっかを みる':n?'つづきから まなぶ':'きょうの がくしゅうを はじめる',()=>{d.close();daily(g,host||(()=>{}))}));
   if(due.length)rows.append(button('ふくしゅうする　'+due[0].rec.label,()=>{d.close();startReview(g,due[0].k,due[0].t)}));
   block('さいきんの ７にちかん　ぜんぶの がくねん',week.days+'にち がんばったね。'+week.n+'もんの うち '+week.c+'もん ひとりで できたよ。',week.days,7);
   if(level<4&&left<=0){
    rows.append(button('しんきゅうしきへ',()=>{
     if(!promote()){status.textContent='ほぞん できなかったよ。もういちど おしてね。';return}
     host?.();const now=level+1;
     cover.replaceChildren(art(now===2?'school1425-desk.png':now>=3?'school1425-dress.png':'ribbon-magic-cheer.webp'),E('strong','',ranks[now]));stars(cover,5);
     const lines=['','れんしゅうの せいかが ひかったね！','ほしの つくえを もらったよ！ もようがえで かざろう。','まほうがっこうの せいふくを もらったよ！ きせかえで きてね。','みんなの じまんの だいまほうつかいだよ！'];
     rows.replaceChildren(E('h3','','しんきゅう おめでとう！'),E('p','',lines[now]),button('よみあげ',()=>speak(lines[now],'レイディ先生')),button('きろくへ',()=>{d.close();report(host,false,null,g)}));
    }));
   }
   rows.append(status);
   if(level<4&&left>0)block('つぎの もくひょう　'+ranks[level+1],'あと ★'+left+'こ'+(level===1?'で つくえが もらえるよ！':level===2?'で せいふくが もらえるよ！':'で しんきゅう！'),st,goals[level+1]);
   body.replaceChildren(cover,rows);
  };
  function parent(){
   const list=E('div','side1425 parent1425');
   list.append(E('h3','','保護者向け　取り組みの記録'),E('p','','今回の更新以降の今日の学習、通常練習、仲間との授業、クエストを集計。自力は初回ヒントなしの正答、サポートはヒント利用または誤答後に解き終えた数です。未完了・確認テスト・体験ゲームは含みません。'),
   E('p','','メダルは直近10問のうち5問以上に取り組み、自力正答が8割以上で獲得。克服はサポート利用後、別の日に同じ項目で自力正答した記録です。称号は学習量の目安で、学年修了の認定ではありません。'));
   for(const type of ['daily:','unit:','lesson:','quest:','clue:','festival:']){
    list.append(E('strong','',type==='daily:'?'今日の学習（累計）':type==='festival:'?'季節の学習':type==='unit:'?'通常練習':type==='lesson:'?'仲間との授業':type==='quest:'?'クエストの計算':'クエストの謎解き'));
    const group=Object.entries(state.records||{}).filter(([id])=>id.startsWith(type));
    if(!group.length)list.append(E('small','','まだ記録がありません'));
    for(const [,r] of group)list.append(E('p','',subjects[r.subject]+'　'+r.label+'　自力 '+r.solo+' ／ サポート '+r.guided+'　直近 '+r.recent.reduce((a,b)=>a+b,0)+' / '+r.recent.length+'　最終 '+r.last+(r.waiting?'　復習候補':'')+(r.recovered?'　克服済み':'')));
   }
   summary1426(list);body.replaceChildren(list);goalSettings(list,true);
  }
  if(parents){
   d.name.textContent='おうちの かたへ';
   d.root.setAttribute('aria-label',d.name.textContent);
   if(settings)head.append(button('保護者設定',()=>{if(d.live()){d.close();settings()}}));
   parent();
  }else{
   head.append(button('保護者の方へ',()=>{d.close();familyReport(host)}));
   show();
  }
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
  const key=lesson==='festival'?'festival':lesson===null?'run':'lesson'+lesson;
  let run=read()[key];
  if(run?.day!==dayKey()){
   run=challenge(dayKey(),g,read());
   if(lesson==='festival')run={...run,festival:true,id:(dateFor(run.day).month-1)%6};
   else if(lesson!==null)run={...run,id:lesson,lesson:true};
  }
  function begin(){
   if(read()[key]!==run&&!persist({...read(),[key]:run})){body.replaceChildren(button('もういちど',begin));return}
   run=read()[key];
   if(run.i<3)timer=setInterval(check,1000);
   draw();
  }
  function draw(){
   const [title,f,bg,thing,icon,intro,end]=theme(run),[name,joy,,retry,happy]=friends[f];
   const field=E('div','board1425 scene1425'),side=E('div','side1425'),done=run.i>=3;
   d.name.textContent=(run.lesson?lessons[run.id]:title)+'　'+run.level+'ねん　'+Math.min(3,run.i+1)+' / 3';
   field.style.backgroundImage='url("assets/'+(done?['bg-ball','bg-tea-623','bg-garden-partial1241','bg-castle-night','bg-ball','bg-pond-after'][run.id]:bg)+'.webp")';
   field.append(art((done?joy:'ch-'+f+'-casual')+'.webp'),E('strong','',name+'「'+(done?run.lesson?happy:end:run.i===0?run.lesson?'いっしょに やってみよう！':intro:run.i===1?happy:'さいごの なぞだよ！')+'」'));
   field.append(E('span','loot1425',done&&run.festival?icon.repeat(3):done?['🍪🍪🍪','🍰🫖☕','🌷🌷🌷','💎👑💎','🗝️🏰','🌷🧚🌷'][run.id]:icon.repeat(run.i)));
   body.replaceChildren(field,side);
   if(done){
    clearInterval(timer);timer=null;
    side.append(E('h3','',run.score===3?'ぜんもん せいかい！':run.lesson?'じゅぎょう クリア！':'クエスト クリア！'),E('p','','★ じぶんで '+run.score+'もん　♡ いっしょに '+(3-run.score)+'もん'),button('きろくを みる',()=>{d.close();report(refresh)}),button('がっこうへ',d.close));
    if(run.score===3)side.prepend(art("sprite879/gem.webp","pose1425"));
    stars(field,5);return;
   }
   const team=classroom('challenge',run.i,3,[name,'ch-'+f+'-casual.webp',joy+'.webp']);
   const caption=field.children[1];
   field.className='board1425 slate1452';
   field.replaceChildren(caption);
   body.replaceChildren(field,team.rail,side);
   const x=current(run),msg=E('p','',run.assisted?retry:x.text),answers=E('div','answers1425');
   shape(field,x.text);field.append(E('strong','assessmentQuestion1022',x.text));
   side.append(E('strong','','こたえを えらぼう'),answers,msg);msg.setAttribute('role','status');
   if(!run.assisted)msg.textContent='';
   function submit(value){
    if(locked||!check())return;
    const next=attempt(run,value);if(!next)return;
    locked=true;
    if(!persist(next)){locked=false;return}
    run=read()[key];locked=false;
    if(value===null){msg.textContent=retry;visual(d.root,x);return}
    team.react(value===x.ans);
    if(value!==x.ans){msg.textContent=retry;for(const option of answers.children)if(option.textContent===String(value))option.disabled=true;return}
    msg.textContent=x.a!==undefined?x.a+' '+x.op+' '+x.b+' ＝ '+x.ans+'　'+happy:x.steps.at(-1)[0];
    side.replaceChildren(msg,button(run.i===3?'できた！':'つぎへ ›',()=>{if(check())draw()}));
   }
   for(const v of x.opts)answers.append(button(String(v),()=>submit(v)));
   side.append(button('おしえて',()=>submit(null)),button('よみあげ',()=>speak(x.text,name)));
  }
  begin();
 }
 // Daily practice uses challenge questions, never the certification set.
 const words1445=[
  'apple:りんご milk:ぎゅうにゅう dog:いぬ cat:ねこ bird:とり fish:さかな red:あか blue:あお green:みどり sun:たいよう moon:つき star:ほし',
  'rabbit:うさぎ flower:はな garden:にわ water:みず bread:パン pencil:えんぴつ book:ほん chair:いす window:まど yellow:きいろ white:しろ black:くろ',
  'morning:あさ night:よる school:がっこう friend:ともだち happy:うれしい hungry:おなかがすいた sing:うたう swim:およぐ run:はしる sky:そら cloud:くも river:かわ',
  'Monday:げつようび Friday:きんようび Sunday:にちようび rainy:あめの sunny:はれの snowy:ゆきの spring:はる summer:なつ winter:ふゆ',
  'breakfast:あさごはん lunch:ひるごはん dinner:ゆうごはん library:としょかん hospital:びょういん station:えき music:おんがく math:さんすう science:りか',
  'yesterday:きのう tomorrow:あした today:きょう beautiful:うつくしい difficult:むずかしい famous:ゆうめいな mountain:やま ocean:うみ forest:もり'
 ];
 const sizes1445={8:[2,2,2,2],16:[5,5,3,3],24:[8,8,4,4]};
 const moreEnglish=[
  'bear:くま elephant:ぞう panda:パンダ lion:ライオン banana:バナナ orange:オレンジ grape:ぶどう peach:もも pink:ピンク purple:むらさき one:いち two:に',
  'eraser:けしゴム ruler:じょうぎ desk:つくえ bag:かばん door:ドア tree:き grass:くさ egg:たまご cheese:チーズ soup:スープ carrot:にんじん tomato:トマト',
  'walk:あるく dance:おどる jump:とぶ read:よむ write:かく sleep:ねむる eat:たべる drink:のむ listen:きく sea:うみ rain:あめ snow:ゆき',
  'Tuesday:かようび Wednesday:すいようび Thursday:もくようび Saturday:どようび autumn:あき cloudy:くもりの hot:あつい cold:さむい warm:あたたかい windy:かぜのつよい noon:しょうご evening:ゆうがた',
  'park:こうえん museum:はくぶつかん zoo:どうぶつえん bakery:パンや post_office:ゆうびんきょく supermarket:スーパー art:ずこう English:えいご history:れきし classroom:きょうしつ nurse:かんごし doctor:いしゃ',
  'last_week:せんしゅう next_week:らいしゅう last_year:きょねん next_year:らいねん interesting:おもしろい important:たいせつな easy:かんたんな kind:しんせつな island:しま lake:みずうみ beach:すなはま village:むら'
 ];
 const topic=q=>q.word||q.k;
 const keyOf=q=>q.t+':'+topic(q);
 const diary=g=>read().rotation1446?.[g]||{last:{},pending:[]};
 function track(state,run,q,solo){
  const {day,level}=run,old=diary(level),key=keyOf(q);
  const pending=old.pending.filter(p=>keyOf(p.q)!==key||solo&&p.day===day);
  if(!solo)pending.push({day,q});
  const next={last:{...old.last,[key]:day},pending};
  return {...state,rotation1446:{...state.rotation1446,[level]:next}};
 }
 function dailyPlan(g,day=dayKey(),size=read().dailySize){
  const level=grade(g),counts=sizes1445[size]||sizes1445[16],items=albumData(level).items;
  const tasks=[],seen=new Set(),due=reviews(level).map(v=>v.k);
  const {last,pending}=diary(level);
  const rotation=(pool,t)=>{
   const offset=day%pool.length;
   const age=k=>last[t+':'+k]??-1;
   return [...pool.slice(offset),...pool.slice(0,offset)].sort((a,b)=>age(a)-age(b));
  };
  // Reserve at most one place per subject for an earlier mistake. Always leave room for new material.
  function recall(t,pool){
   const p=pending.find(p=>p.day<day&&p.q.t===t&&pool.includes(topic(p.q)));
   if(!p)return;
   const {review, ...q}=p.q;
   const opts=[...q.opts.slice(1),q.opts[0]];
   tasks.push({...q,opts,recall:true});seen.add(q.prompt);
   return topic(q);
  }
  for(const [index,t] of ['math','lang'].entries()){
   const pool=items.filter(v=>v.t===t).map(v=>v.k);
   const previous=recall(t,pool),order=rotation(pool,t).filter(k=>k!==previous);
   const focus=!previous&&order.find(k=>due.includes(k)&&last[t+':'+k]!==day-1);
   const keys=focus?[focus,...order.filter(k=>k!==focus)]:order;
   const sets=keys.slice(0,counts[index]+2).map(k=>HMAssessment998.questions(k,true).map(q=>({...q,k,t})));
   for(let i=0;i<5;i++)for(const set of sets){
    if(tasks.length>=counts[0]+index*counts[1])break;
    const q=set[i];if(q&&!seen.has(q.prompt)){tasks.push(q);seen.add(q.prompt)}
   }
  }
  const pairs=(words1445[level-1]+' '+moreEnglish[level-1]).split(' ').map(x=>x.replaceAll('_',' ').split(':'));
  const words=pairs.map(x=>x[0]),previous=recall('english',words);
  const order=rotation(words,'english').filter(word=>word!==previous);
  for(let i=0;i<counts[2]-Number(!!previous);i++){
   const word=order[i],j=words.indexOf(word),meaning=pairs[j][1];
   const mode=(day+i)%3,reverse=mode===1;
   const options=[j,(j+1+day%5)%words.length,(j+7+day%9)%words.length];
   const opts=options.map(n=>pairs[n][reverse?0:1]),c=opts[0];
   opts.unshift(...opts.splice((day+2*i)%3));
   const prompt=reverse?'「'+meaning+'」を えいごで いうと？':word+'　の いみは？';
   tasks.push({k:'words'+level,t:'english',prompt,word,meaning,mode,c,opts});
  }
  return {day,level,tasks,answers:[],total:counts.reduce((a,b)=>a+b),review:counts[3]};
 }
 function dailyHint(q,pick){
  if(q.word)return q.mode===1?'さいしょの もじと、ことばの おわりを くらべよう。':q.mode===2?'もういちど きいて、さいしょの おとに ちゅうもくしよう。':'こえに だして、いみを おもいだそう。';
  const k=q.k,kind=reading(k,q.prompt);
  if(kind)return clue(kind);
  const tips={
   shape:'ゆびで ふちを なぞって、かどを かぞえよう。',
   count:'ひだりから ひとつずつ ゆびで さして みよう。',
   book1:'さいごに きかれた くだものだけ かぞえよう。',
   book3:'２つの まとまりを つづけて かぞえよう。',
   book4:'とった ぶんを のぞいて、のこりを かぞえよう。',
   book5:'はしを そろえて、どこまで のびているか みよう。',
   book6:'あかと あおを ひとつずつ くみに しよう。',
   book7:'10を とったら、のこりは いくつかな？',
   book9:'はじめの ２つを たしてから、さいごの かずを たそう。',
   book11:'10の まとまりを つくれるかな？',
   book13:'10から ひいて、のこりの ぶんと あわせよう。',
   book15:'おなじ おおきさの ますを くらべよう。',
   book17:'さきに たしてから、へった ぶんを ひこう。',
   opposite981_2:'いみが はんたいに なる ことばを さがそう。',
   categories:'おなじ なかまに なる ものを かんがえよう。',
   book2:'いろの ついた ひとまで、みぎから かぞえよう。',
   book8:'みじかい はりは「じ」。ながい はりが ６なら「はん」だよ。',
   book16:'ながい はりまで、５ふんずつ かぞえよう。',
   book10:'ふたつの れつを そろえて、あまった ぶんを みよう。',
   book14:'10の まとまりと ばらを わけて みよう。',
   table79:'いろと かずを、よこに ならべて よもう。',
   bar990:'ぼうの さきから、よこに めもりを たどろう。',
   line990:'てんを ひだりから じゅんに たどろう。',
   protractor993:'０どの ほうから めもりを たどろう。',
   drawAngle994:'０どから かぞえて、めもりに あう せんを さがそう。'
  };
  if(tips[k])return tips[k];
  const problem={t:q.prompt,c:q.c},x=parse(problem);
  if(x){
   const note=correction(problem,k,pick);
   if(!note.startsWith('いっしょに'))return note;
   return ({'+':'１の くらいから じゅんに たそう。','-':'ひく かずの ぶんだけ もどろう。','×':'おなじ かずの まとまりが いくつ あるかな？','÷':'おなじ かずずつに わけてみよう。'})[x.op];
  }
  if(q.t==='lang')return /＿|（　）/.test(q.prompt)?'ことばを いれて、ぶんを よみなおそう。':'なにを きかれたかな？ ことばの いみを くらべよう。';
  return correction(problem,k,pick);
 }
 function todayRun(g){
  const run=read().dailyByGrade?.[grade(g)];
  return run?.day===dayKey()&&run.level===grade(g)?run:null;
 }
 function daily(g,refresh){
  const now=globalThis.studyNow1403||Date.now;
  let run=todayRun(g)||dailyPlan(g),began=now(),timer;
  const finished=()=>run.answers.length===run.total;
  if(!finished()&&studyLimitReached709())return studyLimitScreen709();
  const elapsed=()=>Math.max(0,Math.floor((now()-began)/1000));
  const d=modal(app,'きょうの がくしゅう',leave),warning=E('span','warn1425');
  d.head.append(warning);warning.setAttribute('role','alert');
  function saveRun(next,state=read(),answerLog=null){
   const seconds=elapsed(),dailyByGrade={...state.dailyByGrade,[next.level]:next};
   const patch={school1425:{...state,dailyByGrade}};
   // Only first attempts count for the stone. The repeated review never certifies a unit.
   if(seconds||answerLog)patch.logs=[...(s.logs||[]),{date:today(),k:'school1425',n:0,c:0,seconds,source:'daily1445',...answerLog}];
   if(!commitFields1399(patch)){warning.textContent='ほぞん できなかったよ。もういちど おしてね。';return false}
   warning.textContent='';began+=seconds*1000;run=next;refresh();return true;
  }
  function leave(){
   if(timer&&elapsed()&&!saveRun(run))return false;
   clearInterval(timer);timer=null;return true;
  }
  function check(){
   if(!d.live()){clearInterval(timer);return false}
   if(run.day!==dayKey()||(timer&&studyLimitReached709(elapsed()))){
    if(!leave())return false;
    d.close();refresh();if(studyLimitReached709())studyLimitScreen709();return false;
   }
   return true;
  }
  function show(){
   if(!check())return;
   const i=run.answers.length,field=E('div','board1425'),side=E('div','side1425');
   d.body.replaceChildren(field,side);
   if(finished()){
    clearInterval(timer);timer=null;
    d.name.textContent='きょうの きろく　'+run.total+'もん クリア！';
    field.className+=' complete1453';
    const pair=E('div','party1453');
    pair.append(art('ribbon-casual-joy.webp'),art('mity-excited.webp'));
    field.append(pair,E('strong','','ミティ「さいごまで がんばったね！」'));
    stars(field,5);
    side.append(E('strong','','★ １かいで できた もんだい'));
    for(const t of ['math','lang','english','review']){
     const list=run.tasks.map((q,j)=>(q.review?'review':q.t)===t?run.answers[j]:null).filter(v=>v!==null);
     side.append(E('div','',(subjects[t]||'ふくしゅう')+'　'+list.filter(Boolean).length+' / '+list.length));
    }
    const redo=run.tasks.filter((q,j,all)=>!run.answers[j]&&all.findIndex((p,i)=>p.prompt===q.prompt&&!run.answers[i])===j);
    if(redo.length)side.append(button('まちがえた もんだいを とく',()=>retry(redo,0)));
    side.append(button('まほうせき ずかん',()=>{d.close();album(g)}),button('もっと ちょうせん',()=>{d.close();events(g,refresh)}),button('がっこうへ',d.close));return;
   }
   const q=run.tasks[i];
   let missed=run.miss;
   function answer(v){
    if(!check()||run.answers.length!==i)return false;
    stopStoryVoice611();
    if(v!==q.c){
     if(run.miss){feedback.textContent=dailyHint(q,v);return}
     missed=true;
     if(!saveRun({...run,miss:true}))return false;
     feedback.react(false);feedback.textContent=dailyHint(q,v);return;
    }
    const solo=!missed,answers=[...run.answers,solo],tasks=[...run.tasks];
    if(answers.length===run.total-run.review){
     const ranked=tasks.map((v,j)=>({v,j,rank:!answers[j]?0:read().records?.['daily:'+v.k]?.waiting?1:2}));
     ranked.sort((a,b)=>a.rank-b.rank||a.j-b.j);
     const pool=ranked.filter(x=>x.rank<2);
     for(const t of ['math','lang','english']){const x=ranked.find(x=>x.rank===2&&x.v.t===t);if(x)pool.push(x)}
     for(const {v} of [...new Set([...pool,...ranked])].slice(0,run.review)){
      tasks.push({...v,review:true,opts:[...v.opts.slice(1),v.opts[0]]});
     }
    }
    const state=addScore(read(),'daily:'+q.k,q.word?'えいご '+run.level+'ねん':units[q.k][1],q.t,solo,run.day);
    const log=q.review||q.word?null:{k:q.k,n:1,c:Number(solo),hints:0};
    if(!saveRun({...run,answers,tasks,miss:false},track(state,run,q,solo),log))return;
    if(finished()){clearInterval(timer);timer=null}
    feedback.react(true);
    const result=q.word?q.word+' ＝ '+(q.meaning||q.c):q.c;
    side.scrollTop=0;side.replaceChildren(E('strong','success1453',(solo?'せいかい！':'ときなおせたね！')+'　'+result),button(finished()?'きょうの きろく':'つぎへ ›',show));
   }
   const feedback=present(field,side,q,answer,i+1,run.total);
   if(missed)feedback.textContent=dailyHint(q);
  }
  function present(field,side,q,fn,n,total,retry=false){
   const teacher=classroom(retry||q.review?'review':q.t,n-1,total);
   d.body.insertBefore(teacher.rail,side);
   field.className+=' slate1452';shape(field,q.prompt);
   d.name.textContent=(retry||q.review?'ふくしゅう ・ ':'')+subjects[q.t]+'　'+n+' / '+total;
   const voice=q.word&&s.voiceEnabled1107!==false&&window.speechSynthesis&&typeof SpeechSynthesisUtterance!=='undefined';
   const listen=voice&&q.mode===2;
   const promptBox=E('strong','assessmentQuestion1022',listen?'きこえた えいごの いみは？':q.prompt);
   if(q.recall&&!q.review&&!retry)field.append(E('small','recall1446','✦ まえに まなんだ もんだい'));
   field.append(E('small','',q.word?'えいご':units[q.k][1]));
   if(q.word)field.append(promptBox);else HMAssessment998.questionBoard(field,q.k,[q],0,promptBox);
   if(voice&&q.mode!==1){
    field.append(button('🔊 えいごを きく',()=>{
     if(s.voiceEnabled1107===false)return;
     stopStoryVoice611();const u=new SpeechSynthesisUtterance(q.word);u.lang='en-US';u.rate=.82;
     u.onerror=()=>{if(promptBox.isConnected)promptBox.textContent=q.prompt};
     try{window.speechSynthesis.speak(u)}catch{promptBox.textContent=q.prompt}
    }));
    if(listen)field.append(button('もじで みる',()=>{promptBox.textContent=q.prompt}));
   }else if(!q.word&&!reading(q.k,q.prompt)&&HMAssessment998.oral(q.k,q.prompt)){
    field.append(button('🔊 もんだいを きく',()=>speak(HMAssessment998.oral(q.k,q.prompt),'レイディ先生')));
   }
   const msg=E('strong','hint1453','こたえを えらぼう');msg.react=teacher.react;msg.setAttribute('role','status');side.append(msg);
   if(!retry&&!q.review&&!q.word){
    const progress=HMCourse995.metrics(s,q.k);
    field.append(E('small','',HMAssessment998.certified(q.k)?'◆ かんせい！':progress.state==='ready'?'◆ テストに ちょうせんできるよ':'◆ いしの れんしゅう　'+progress.n+'もん'));
   }
   for(const v of q.opts){const b=button(String(v),()=>{
     if(fn(v)===false)return;
     if(v!==q.c&&b.isConnected){b.disabled=true;side.scrollTop=0}
    });b.className='kanjiAnswer1392'+(/^[□○△◇☆]$/.test(String(v))?' symbol1453':'');side.append(b)}
   return msg;
  }
  function retry(list,i){
   if(studyLimitReached709()){if(leave()){d.close();studyLimitScreen709()}return}
   if(!i){began=now();timer=setInterval(check,1000)}
   if(i===list.length){if(leave())show();return}
   const field=E('div','board1425'),side=E('div','side1425'),q=list[i];
   d.body.replaceChildren(field,side);
   const msg=present(field,side,q,v=>{
    if(!check())return;
    msg.react(v===q.c);if(v!==q.c){msg.textContent=dailyHint(q,v);return}
    side.replaceChildren(E('strong','','できたね！ '+q.c),button('つぎへ ›',()=>retry(list,i+1)));
   },i+1,list.length,true);
  }
  function begin(){
   if(!todayRun(g)&&!saveRun(run)){d.body.replaceChildren(button('もういちど',begin));return}
   if(!finished())timer=setInterval(check,1000);
   show();
  }
  begin();
 }
 function familyReport(refresh,settings=null){
  if(!s.pin){report(refresh,true,settings);return}
  const d=modal(app,'おうちの かたへ'),box=E('div','side1425 parent1425'),pin=E('input'),msg=E('p');
  pin.type='password';pin.inputMode='numeric';pin.placeholder='PIN';
  const enter=button('開く',()=>{
   if(!d.live())return;
   if(pin.value!==String(s.pin)){msg.textContent='PINが違います';return}
   d.close();report(refresh,true,settings);
  });
  pin.onkeydown=e=>{if(e.key==='Enter')enter.click()};
  box.append(E('strong','','保護者用のPINを入力してください'),pin,enter,msg);d.body.append(box);pin.focus();
 }
 function school(quick,g){
  const bar=E('div','school1425'),home=E('section','start1433');
  const today=button('',()=>daily(g,refresh));
  const records=button('がくしゅうの きろく',()=>report(refresh,false,null,g));
  const free=button('じゆうに おべんきょう',()=>home.openSubjects());
  const family=button('おうちの かたへ',()=>familyReport(refresh));
  today.className='today1433';family.className='family1445';
  home.setAttribute('aria-label','まほうがっこう');
  home.append(today,free,button('まほうせき ずかん',()=>album(g)),records,family);
  function refresh(){
   const p=read(),run=todayRun(g),n=run?.answers.length||0,total=run?.total||Number(p.dailySize)||16;
   const label=n===total?'きょうの きろく':n?'つづきから':'きょうの がくしゅう';
   today.replaceChildren(E('strong','','✦ '+label),E('span','',grade(g)+'ねん　'+(n===total?total+'もん クリア！　けっかを みる ›':'さんすう・こくご・えいご・ふくしゅう　'+n+' / '+total)));
   records.textContent=rank(num(p.stars))>num(p.rank)?'★ しんきゅうしき':'がくしゅうの きろく';
   bar.replaceChildren(button('なかまと じゅぎょう',()=>chooseClass(g,refresh)),button('ぎょうじ・ふくしゅう',()=>events(g,refresh)),button('３もん クエスト',()=>quest(g,refresh)));
  }
  refresh();quick.prepend(bar);
  return home;
 }
 return {dailyHint,classroom,shape,daily,dailyPlan,reading,prompt,exerciseHelp,clue,retryExam,graduate,albumData,album,correction,guide,adaptive,variant,events,periods,calendar,goalSettings,reviews,seasonal,theme,worked,visual,classProblem,chooseClass,school,record,practice,math,parse,question,puzzle,attempt,challenge,dayKey,rank,promote,addScore,companion,quest,report,familyReport};
})();
