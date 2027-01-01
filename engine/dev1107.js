(()=>{
 const button=(text,fn)=>Object.assign(document.createElement('button'),{type:'button',textContent:text,onclick:fn});
 const recordedText1162=text=>{const e=document.createElement('template');e.innerHTML=String(text??'');e.content.querySelectorAll('rt,rp').forEach(n=>n.remove());return e.content.textContent.trim()};
 const key=(who,text)=>JSON.stringify([String(who||'ナレーション'),recordedText1162(text)]);
 let audio=null,active=null,voiceEpoch=0,queuePanel=null,queueOwner=null;
 const wideVoice=globalThis.matchMedia?.('(orientation: landscape)');
 let turnVoice=null;
 const onTurn=()=>turnVoice?.();
 if(wideVoice?.addEventListener)wideVoice.addEventListener('change',onTurn);
 else wideVoice?.addListener?.(onTurn);
 const autoRead1160=new WeakMap();
 const lastDialogue1162=new WeakMap();
 const volume=()=>{const v=Number(s.voiceVolume1107??80);return Number.isFinite(v)?Math.max(0,Math.min(1,v/100)):.8};
 window.HMRecordedSpeaking1109=()=>!!audio&&audio.volume>0&&!audio.paused&&!audio.ended;
 const speechText1153=text=>String(text??'').replace(/^（仮面を\s*そっと\s*外す）\s*/,'').replace(/放って/g,'ほうって').replace(/宝物/g,'たからもの').replace(/([ぁ-ゖァ-ヺ一-龯々ー])\s+(?=[ぁ-ゖァ-ヺ一-龯々ー])/g,'$1');
 const utterance=hmUtterance1015;hmUtterance1015=function(text,who){const clean=speechText1153(storySpeech612(text));let u=utterance.call(this,clean,who);if(!u&&clean&&typeof SpeechSynthesisUtterance==='function'){u=new SpeechSynthesisUtterance(clean);u.lang='ja-JP'}if(u){u.volume=volume();if(who==='リボン'){u.rate=1.02;u.pitch=1.12}else if(who==='フレア'){u.rate=1.18;u.pitch=1.13}}return u};
 const stop=stopStoryVoice611;stopStoryVoice611=function(){voiceEpoch++;turnVoice=null;queuePanel=null;queueOwner=null;if(audio){const a=audio;audio=null;a.onended=null;a.onerror=null;try{a.pause()}catch{}}return stop.apply(this,arguments)};
 function play(who,text){return hmSpeakLines1015([[who,text]])}
 speak=function(text,who){return play(who,text)};
 readStory611=function(){const r=hmRun,ep=r?.owner===s?HMCore.episodes.find(e=>e.id===r.id):null,l=ep?.lines[r.line];if(l){
  if(s.voiceEnabled1107===false){stopStoryVoice611();return false}
  if(ep.quiz?.at===r.line&&typeof HMGrade1434!=='undefined'){
   const q=HMGrade1434.inline(ep,s.grade);
   if(q)return play('レイディ先生',HMGrade1434.voice(q.text));
  }
  return play(l[0],l[1])}};hmRead=readStory611;
 const configs=[['.story707','.hmDialog','.story285Frame','.cgScene749,.hmCG259,.hmScene'],['.intro740','.introDialog740',null,':scope > img'],['.replay759','.replayDialog759',null,'.replayArt759'],['.hmPanel','.outingContent924','.outing924','.outingArt924'],['.friendScene716','.sceneControls715','.sceneBody715','.sceneView715'],['.branch780','.branchBox780',null,'.branchStage780']];
 const choiceSelector='button[onclick^="hmChoose"],button[onclick^="hmFriendPick"],button[onclick^="friendshipPick510"],button[onclick^="hmAdventureChoose"],.friendChoices716 button,.story285Choices button,.quiz1309,.part1309 [role=status] button,.storySaveRetry976,.cgRetry960,[data-friend-save963],.friendSave865';
 function blocked(frame){return !!frame.querySelector(choiceSelector)|| (frame.matches('.branch780')&&!Array.from(frame.querySelectorAll('.branchControls780 button')).some(b=>b.textContent==='よみあげ'));}
 function maybeRead1161(p,d,frame){
  if(!p.matches('.intro740,.replay759'))return;
  const name=d.querySelector('strong')?.textContent||'ナレーション',text=d.querySelector('p')?.innerHTML;
  if(!text)return;
  const signature=key(name,text),previous=lastDialogue1162.get(d);
  if(previous!==undefined&&previous!==signature&&queuePanel===p)stopStoryVoice611();
  lastDialogue1162.set(d,signature);
  if(frame.classList.contains('artOnly1107')||s.storyAutoVoice611===false)return;
  if(autoRead1160.get(d)!==signature){autoRead1160.set(d,signature);speak(d.gradeVoice1434||text,name)}
 }
 // Short friend scenes have their own choice controls, separate from long story bubbles.
 function readFriendScene(p){
  const r=typeof friendshipRun510==='undefined'?null:friendshipRun510;
  if(!r||r.owner!==s||document.hidden||s.storyAutoVoice611===false||s.voiceEnabled1107===false)return;
  const {f,i,choice}=r,who=HMKingdomData.friends[f]?.name,row=friendship510[f]?.[i];
  if(!who||!row||![null,0,1].includes(choice))return;
  const signature=JSON.stringify([f,i,choice]);
  if(autoRead1160.get(p)===signature)return;
  const lines=choice===null?[[who,row[1]]]:[
   ['リボン',row[2+choice]],[who,row[4]],[who,replies512[f]?.[i]?.[choice]]
  ];
  autoRead1160.set(p,signature);
  hmSpeakLines1015(lines.filter(([,text])=>text));
 }
 function adapt(){const p=app.firstElementChild;if((audio&&audio.__hmPanel1108!==p)||(queuePanel&&(queuePanel!==p||queueOwner!==s)))stopStoryVoice611();if(active&&active!==p)active=null;if(!p)return;
 if(p.matches('.friendScene716'))readFriendScene(p);
 const c=configs.find(x=>p.matches(x[0])&&p.querySelector(x[1]));if(!c)return;const d=p.querySelector(c[1]),frame=c[2]?p.querySelector(c[2]):p,art=c[3].split(',').map(q=>frame?.querySelector(q)).find(Boolean);if(!d||!art||!frame)return;
 const tools=d.querySelector('.storyTools1432');
 let toggle=frame.querySelector(':scope > .viewToggle1107')||tools?.querySelector('.viewToggle1107');
 frame.classList.add('viewFrame1107');d.classList.add('viewDialog1107');for(const old of frame.querySelectorAll('.viewArt1107'))if(old!==art)old.classList.remove('viewArt1107');art.classList.add('viewArt1107');
 if(tools)tools.hidden=blocked(frame);
 if(blocked(frame)){if(toggle)toggle.remove();frame.classList.remove('artOnly1107');if(d.hidden)d.hidden=false;return}
 if(toggle){const hidden=frame.classList.contains('artOnly1107');if(tools&&toggle.parentElement!==(hidden?frame:tools))(hidden?frame:tools).append(toggle);if(d.hidden!==hidden)d.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));maybeRead1161(p,d,frame);return}
 toggle=button('えを ぜんぶ みる',()=>{if(!frame.isConnected||app.firstElementChild!==p||!frame.contains(toggle))return;const current=frame.querySelector(c[1]);if(!current||blocked(frame))return;if(tools?.viewPicture)return tools.viewPicture();const hidden=frame.classList.toggle('artOnly1107');if(tools)(hidden?frame:tools).append(toggle);current.hidden=hidden;const label=hidden?'おはなしを もどす':'えを ぜんぶ みる';if(toggle.textContent!==label)toggle.textContent=label;toggle.setAttribute('aria-pressed',String(hidden));if(hidden)stopStoryVoice611();toggle.focus({preventScroll:true})});toggle.className='viewToggle1107';toggle.setAttribute('aria-pressed','false');(tools||frame).append(toggle);active=p;
 maybeRead1161(p,d,frame);
 }

 const careLine1162=([who,text])=>{
  if(who!=='ミティ'||!app.querySelector('.care512'))return [[who,text]];
  const clean=recordedText1162(text), map=window.HMVoice1107||{};
  if(map[key(who,clean)])return [[who,clean]];
  const match=clean.match(/^(.*?)\s+[^。！？!?\s]+が\s*(?:ばっちり！|アップ！)(\s*なかよし\s+レベルアップ！)?$/u);
  if(!match||!map[key(who,match[1])])return [[who,text]];
  return match[2]?[[who,match[1]],[who,'なかよし レベルアップ！']]:[[who,match[1]]];
 };
 const careLines1156=lines=>{const out=[];for(const line of lines)for(const item of careLine1162(line))out.push(item);return out};
 const voiceAlias1158=t=>String(t).replace(/([ぁ-ゖァ-ヺ一-龯々ー])\s+(?=[ぁ-ゖァ-ヺ一-龯々ー])/gu,'$1').replace(/([。！？、])\s+(?=[ぁ-ゖァ-ヺ一-龯々ー])/gu,'$1');
 let aliasSource1158=null,aliasMap1158=new Map();
 function recorded1158(who,text){
  const map=window.HMVoice1107||{},exact=key(who,text);
  if(map[exact])return map[exact];const phonetic=JSON.stringify([String(who||'ナレーション'),storySpeech612(text)]);if(map[phonetic])return map[phonetic];
  if(aliasSource1158!==map){aliasSource1158=map;aliasMap1158=new Map();for(const [k,path] of Object.entries(map)){let pair;try{pair=JSON.parse(k)}catch{continue}if(!Array.isArray(pair)||pair.length!==2)continue;const a=JSON.stringify([pair[0],voiceAlias1158(pair[1])]);if(!aliasMap1158.has(a))aliasMap1158.set(a,path);else if(aliasMap1158.get(a)!==path)aliasMap1158.set(a,null)}}
  const [speaker,clean]=JSON.parse(exact);return aliasMap1158.get(JSON.stringify([speaker,voiceAlias1158(clean)]))||undefined;
 }
 const levels1430={"assets/voice1107/1faf805f948be0b104a34bf012d55fb2451f69817cc9f6accd550a5bc6c1b81f.wav":[0.89,1],"assets/voice1107/7632676ba741561b49a2340621a5ad06090466f469ed3f9b452de30462d0ba5b.wav":[1,1],"assets/voice1107/9b7e963dba2906e5aee5f63343f990c2b6e4a32f585da5b3bd193856284f09b4.wav":[1,1],"assets/voice1107/9a7ca615d4984168d83e4952b6fd592735209f551e306896ed6a51d797a42f65.wav":[1,1.09],"assets/voice1107/8bda2c83e4d5840322ed61c8a2bc3f35ca12cc0bff7913a01bc77109132321ce.wav":[1,1.09],"assets/voice1107/72b1a1e5316c732ccf4d625e13e3a5846aff9b2824a62f9940f70495fafcfa65.wav":[1,1],"assets/voice1107/4ad10e2dd02e7b7f2c352d8dc5570acc608b73629dbacdb2be7c4102fbce0025.wav":[1,1],"assets/voice1107/05acd3bdf19f537c8fdb1b7f0f9a3d603275126144fd08a982b7acb7f7061e96.wav":[1,1],"assets/voice1107/f0605aa9e0d2cc8c4da16de628ceaf9c4757eba6e360221b4f0b39fb9cb2ab71.wav":[0.95,1],"assets/voice1107/969217c0420d1c7b2f77b3dc81ec74cce3253d774d56dbe731a54e8b1c4b5f38.wav":[0.86,1],"assets/voice1107/bb32b73ae7161ac26ea58a8d82c0027c003477ae322bc0f9e498b7e20caf6eb0.wav":[1,1],"assets/voice1107/b211d3b45904f9b472e3915dfbb9e5371691f9e2aeab5e6659dd00269d8ce99a.wav":[0.79,1],"assets/voice1107/5960a39e92fe1b369a7858c7e5da5a942e5e06b3eca09bd6633355d8dddf6404.wav":[1,1],"assets/voice1107/60e47fa63b0908aae18ce70a8e1eba08134e9d1a98515e871d9483826e6d2381.wav":[1,1.09],"assets/voice1107/852bb96dfb57893c4ea417cb058aab3c42476e37d9b36cdaad0123c42b4dbb75.wav":[0.95,1],"assets/voice1107/16484e48d3932ecc8efae76648705c8b77b0d0bd4460beee3fade819805f5dd8.wav":[1,1]};
 hmSpeakLines1015=function(lines,onerror,events){
 lines=careLines1156(lines);
 if(s.voiceEnabled1107===false){stopStoryVoice611();return false}
 // dev1260: corrected clips are mapped. Keep explicit readings for synthesis fallback.
 const readings1215={
  "[\"リボン\",\"ねえ、あの光の道の先に見えるの、わたしの部屋の窓？\"]":"ねえ、あのひかりのみちのさきにみえるの、わたしのへやのまど？",
  "[\"ミティ\",\"うん。リボンの住んでる人間界と、この王国をつなぐ道だよ。\"]":"うん。リボンのすんでるにんげんかいと、このおうこくをつなぐみちだよ。",
  "[\"リボン\",\"じゃあ、帰るときもあの道を通るんだね。あっ、水の精が手を振ってる！\"]":"じゃあ、かえるときもあのみちをとおるんだね。あっ、みずのせいがてをふってる！",
  "[\"ミティ\",\"ほら、あの子が川の水を流すと……。\"]":"ほら、あのこがかわのみずをながすと……。",
  "[\"リボン\",\"わあ、水車が回った！　……くんくん。パンのいいにおい！\"]":"わあ、すいしゃがまわった！……くんくん。パンのいいにおい！",
  "[\"ミティ\",\"ふふっ。花の精は花を咲かせて、星の精は夜空に星を飾るんだよ。\"]":"ふふっ。はなのせいははなをさかせて、ほしのせいはよぞらにほしをかざるんだよ。",
  "[\"リボン\",\"じゃあ、魔法石の光がなくなったら……あの子も、川を流せなくなるの？\"]":"じゃあ、まほうせきのひかりがなくなったら……あのこも、かわをながせなくなるの？",
  "[\"ミティ\",\"うん。だから、ぼく、ここのパン屋さんが心配で……。\"]":"うん。だから、ぼく、ここのパンやさんがしんぱいで……。",
  "[\"フレア\",\"せーの！　「さっきは、ごめんね」……えっ？\"]":"せーの！　「さっきは、ごめんね」……えっ？","[\"リボン\",\"「さっきは、ごめんね」……ぷっ！　書き出しまでおんなじだ！\"]":"「さっきは、ごめんね」……ぷっ！　かきだしまでおんなじだ！","[\"セレナイト\",\"門を守るのが仕事なのに、きみに背中を見せて逃げた。顔を見て謝りたかった。\"]":"もんを守るのが仕事なのに、きみに背中を見せて逃げた。顔を見て謝りたかった。","[\"クリスタル女王\",\"エクリプス。約束の三回、今、ここでたたいてもいい？\"]":"エクリプス。約束のさんかい、今、ここでたたいてもいい？","[\"エクリプス\",\"ええ、姉さま。……とん、とん、とん。ふふっ、わたしの返事、聞こえた？\"]":"ええ、ねえさま。……とん、とん、とん。ふふっ、わたしの返事、聞こえた？","[\"リボン\",\"ミティ、聞こえたね。……百年ぶりの、お返事だね。\"]":"ミティ、聞こえたね。……ひゃくねんぶりの、お返事だね。","[\"リボン\",\"あっ、向こうの窓で、光が二回、またたいたよ！\"]":"あっ、向こうの窓で、光がにかい、またたいたよ！","[\"ミティ\",\"じゃあ、ぼくたちも二回。ハンカチをふって……いち、にっ！\"]":"じゃあ、ぼくたちもにかい。ハンカチをふって……いち、にっ！","[\"ミティ\",\"うん！　ぼくたちの魔法の毎日は、まだまだ続くよ！\"]":"うん！　ぼくたちの魔法のまいにちは、まだまだ続くよ！","[\"ミティ\",\"あの夜、窓をあけてくれてありがとう。ぼく、ほんとはこわかったんだ。\"]":"あの夜、窓をあけてくれてありがとう。ぼく、ほんとはこわかったんだ。","[\"アクア\",\"こんどは、あなたの好きな色を教えて。水の中に、うつしてみたいの。\"]":"こんどは、あなたの好きな色を教えて。みずのなかに、うつしてみたいの。","[\"フレア\",\"あの手紙、まだ持ってるよ。こんどは、遊ぼうって書くね！\"]":"あの手紙、まだ持ってるよ。こんどは、あそぼうって書くね！","[\"フローラ\",\"小さな芽が出たの。いっしょに、どんな花が咲くか見に行こうよ。\"]":"小さな芽が出たの。いっしょに、どんな花が咲くか見に行こうよ。","[\"ルーナ\",\"あなたの席、あけてあるよ。こんどは、となりにすわってね。\"]":"あなたの席、あけてあるよ。こんどは、となりにすわってね。","[\"ステラ\",\"星をふたつ、見つけたよ。ほら、あの窓のすぐ上！\"]":"星をふたつ、見つけたよ。ほら、あの窓のすぐ上！","[\"リボン\",\"ここまでいっしょに来てくれて、ありがとう！　明日も、窓をあけて待ってるね。\"]":"ここまでいっしょに来てくれて、ありがとう！　あしたも、窓をあけて待ってるね。",
  [JSON.stringify(['リボン','わたしに 何が できるか わからない。でも、ひとりで 泣いている ミティを 放っておけないよ。'])]:'わたしに なにが できるか わからない。でも、ひとりで ないている ミティを ほうっておけないよ。',
  [JSON.stringify(['ミティ','リボンの 心から 光が！ これは 王国の 魔法石と 同じ 光だ。'])]:'リボンの こころから ひかりが！ これは おうこくの まほうせきと おなじ ひかりだ。'
 };
 const correction1215=(who,text)=>readings1215[key(who,text)];
 const transformRead1244={
  [JSON.stringify(['ミティ','リボンちゃん、心の ひかりを まほうに かえよう！'])]:'リボンちゃん、こころの ひかりを まほうに かえよう！',
  [JSON.stringify(['リボン','ハートミネラル、へんしん！ みんなを まもるよ！'])]:'ハートミネラル、へんしん！ みんなを まもるよ！'
 };
 const files=lines.map(([who,text])=>recorded1158(who,text));
 if(!files.some(Boolean)&&(!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined")){stopStoryVoice611();return false}
 stopStoryVoice611();const epoch=voiceEpoch,owner=s,panel=app.firstElementChild;let i=0;queuePanel=panel;queueOwner=owner;
 const valid=()=>epoch===voiceEpoch&&owner===s&&panel===app.firstElementChild&&s.voiceEnabled1107!==false;
 const readings1261={
 "[\"セレナイト\",\"（仮面を そっと 外す）もう かくれなくて いいんだね。きみたちが 光を 届けるのを 見て、ぼくも もう一度 門を 守りたいと 思ったんだ。\"]": "もう かくれなくて いいんだね。きみたちが 光を 届けるのを 見て、ぼくも もう一度 門を 守りたいと 思ったんだ。",
 "[\"レイディ先生\",\"分数で割るときは、わる数の逆数をかけよう。1/2÷1/3＝1/2×3＝3/2\"]": "分数で割るときは、わる数のぎゃくすうをかけよう。2ぶんの1 わる 3ぶんの1 イコール 2ぶんの1 かける 3 イコール 2ぶんの3",
 "[\"レイディ先生\",\"分数のかけ算は分子どうし、分母どうしをかけよう。2/3×1/4＝2/12＝1/6\"]": "分数のかけ算はぶんしどうし、ぶんぼどうしをかけよう。3ぶんの2 かける 4ぶんの1 イコール 12ぶんの2 イコール 6ぶんの1",
 "[\"レイディ先生\",\"分母が同じなら、分子だけ引こう。4/7−1/7＝3/7\"]": "ぶんぼが同じなら、ぶんしだけ引こう。7ぶんの4 ひく 7ぶんの1 イコール 7ぶんの3",
 "[\"レイディ先生\",\"分母が同じ分数は分子だけを引こう。5/7−2/7＝3/7\"]": "ぶんぼが同じ分数はぶんしだけを引こう。7ぶんの5 ひく 7ぶんの2 イコール 7ぶんの3",
 "[\"レイディ先生\",\"分母が違う分数は通分して、分母を同じにしてから引くよ。1/2−1/4＝2/4−1/4＝1/4\"]": "ぶんぼが違う分数はつうぶんして、ぶんぼを同じにしてから引くよ。2ぶんの1 ひく 4ぶんの1 イコール 4ぶんの2 ひく 4ぶんの1 イコール 4ぶんの1",
 "[\"レイディ先生\",\"分母が違う分数は通分してから足そう。1/2＋1/4＝2/4＋1/4＝3/4\"]": "ぶんぼが違う分数はつうぶんしてから足そう。2ぶんの1 たす 4ぶんの1 イコール 4ぶんの2 たす 4ぶんの1 イコール 4ぶんの3",
 "[\"レイディ先生\",\"同じ大きさに分けた数が分母、そのうちのいくつ分かが分子だよ。4等分したうち1つ分 → 1/4\"]": "同じ大きさに分けた数がぶんぼ、そのうちのいくつ分かがぶんしだよ。4等分したうち1つ分 、 4ぶんの1",
 "[\"レイディ先生\",\"帯分数は整数と真分数の組み合わせ。整数を分数に直して足そう。1と2/3＝3/3＋2/3＝5/3。\"]": "たいぶんすうは整数と真分数の組み合わせ。整数を分数に直して足そう。1と3ぶんの2 イコール 3ぶんの3 たす 3ぶんの2 イコール 3ぶんの5。",
 "[\"レイディ先生\",\"1/11 ＋ 1/22 は？\"]": "11ぶんの1 たす 22ぶんの1 は？",
 "[\"レイディ先生\",\"1/10 ＋ 1/20 は？\"]": "10ぶんの1 たす 20ぶんの1 は？",
 "[\"レイディ先生\",\"1/8 ＋ 1/16 は？\"]": "8ぶんの1 たす 16ぶんの1 は？",
 "[\"レイディ先生\",\"1/9 ＋ 1/18 は？\"]": "9ぶんの1 たす 18ぶんの1 は？",
 "[\"レイディ先生\",\"1/12 ＋ 1/24 は？\"]": "12ぶんの1 たす 24ぶんの1 は？",
 "[\"レイディ先生\",\"1/3 ＋ 1/6 は？\"]": "3ぶんの1 たす 6ぶんの1 は？",
 "[\"レイディ先生\",\"1/5 ＋ 1/10 は？\"]": "5ぶんの1 たす 10ぶんの1 は？",
 "[\"レイディ先生\",\"1/7 ＋ 1/14 は？\"]": "7ぶんの1 たす 14ぶんの1 は？",
 "[\"レイディ先生\",\"1/6 ＋ 1/12 は？\"]": "6ぶんの1 たす 12ぶんの1 は？",
 "[\"レイディ先生\",\"1/4 ＋ 1/8 は？\"]": "4ぶんの1 たす 8ぶんの1 は？",
 "[\"レイディ先生\",\"1/9 × 1/3 は？\"]": "9ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/10 × 1/3 は？\"]": "10ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/7 × 1/3 は？\"]": "7ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/11 × 1/3 は？\"]": "11ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/8 × 1/3 は？\"]": "8ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/4 × 1/3 は？\"]": "4ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/5 × 1/3 は？\"]": "5ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/3 × 1/3 は？\"]": "3ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/2 × 1/3 は？\"]": "2ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/6 × 1/3 は？\"]": "6ぶんの1 かける 3ぶんの1 は？",
 "[\"レイディ先生\",\"1/11 ÷ 2 は？\"]": "11ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/10 ÷ 2 は？\"]": "10ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/8 ÷ 2 は？\"]": "8ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/9 ÷ 2 は？\"]": "9ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/12 ÷ 2 は？\"]": "12ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/6 ÷ 2 は？\"]": "6ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/3 ÷ 2 は？\"]": "3ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/4 ÷ 2 は？\"]": "4ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/5 ÷ 2 は？\"]": "5ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"1/7 ÷ 2 は？\"]": "7ぶんの1 わる 2 は？",
 "[\"レイディ先生\",\"3/15 ＋ 2/15 は？\"]": "15ぶんの3 たす 15ぶんの2 は？",
 "[\"レイディ先生\",\"3/13 ＋ 3/13 は？\"]": "13ぶんの3 たす 13ぶんの3 は？",
 "[\"レイディ先生\",\"1/13 ＋ 4/13 は？\"]": "13ぶんの1 たす 13ぶんの4 は？",
 "[\"レイディ先生\",\"1/15 ＋ 3/15 は？\"]": "15ぶんの1 たす 15ぶんの3 は？",
 "[\"レイディ先生\",\"2/16 ＋ 5/16 は？\"]": "16ぶんの2 たす 16ぶんの5 は？",
 "[\"レイディ先生\",\"1/5 ＋ 2/5 は？\"]": "5ぶんの1 たす 5ぶんの2 は？",
 "[\"レイディ先生\",\"2/10 ＋ 2/10 は？\"]": "10ぶんの2 たす 10ぶんの2 は？",
 "[\"レイディ先生\",\"2/8 ＋ 3/8 は？\"]": "8ぶんの2 たす 8ぶんの3 は？",
 "[\"レイディ先生\",\"1/11 ＋ 5/11 は？\"]": "11ぶんの1 たす 11ぶんの5 は？",
 "[\"レイディ先生\",\"3/11 ＋ 4/11 は？\"]": "11ぶんの3 たす 11ぶんの4 は？",
 "[\"レイディ先生\",\"5/12 − 3/12 は？\"]": "12ぶんの5 ひく 12ぶんの3 は？",
 "[\"レイディ先生\",\"5/16 − 1/16 は？\"]": "16ぶんの5 ひく 16ぶんの1 は？",
 "[\"レイディ先生\",\"7/16 − 2/16 は？\"]": "16ぶんの7 ひく 16ぶんの2 は？",
 "[\"レイディ先生\",\"4/14 − 3/14 は？\"]": "14ぶんの4 ひく 14ぶんの3 は？",
 "[\"レイディ先生\",\"6/14 − 1/14 は？\"]": "14ぶんの6 ひく 14ぶんの1 は？",
 "[\"レイディ先生\",\"7/12 − 1/12 は？\"]": "12ぶんの7 ひく 12ぶんの1 は？",
 "[\"レイディ先生\",\"6/10 − 3/10 は？\"]": "10ぶんの6 ひく 10ぶんの3 は？",
 "[\"レイディ先生\",\"4/6 − 1/6 は？\"]": "6ぶんの4 ひく 6ぶんの1 は？",
 "[\"レイディ先生\",\"4/10 − 2/10 は？\"]": "10ぶんの4 ひく 10ぶんの2 は？",
 "[\"レイディ先生\",\"5/8 − 2/8 は？\"]": "8ぶんの5 ひく 8ぶんの2 は？",
 "[\"レイディ先生\",\"9と2/7 を仮分数にすると？\"]": "9と7ぶんの2 をかぶんすうにすると？",
 "[\"レイディ先生\",\"7と3/6 を仮分数にすると？\"]": "7と6ぶんの3 をかぶんすうにすると？",
 "[\"レイディ先生\",\"8と1/5 を仮分数にすると？\"]": "8と5ぶんの1 をかぶんすうにすると？",
 "[\"レイディ先生\",\"11と1/4 を仮分数にすると？\"]": "11と4ぶんの1 をかぶんすうにすると？",
 "[\"レイディ先生\",\"10と3/5 を仮分数にすると？\"]": "10と5ぶんの3 をかぶんすうにすると？",
 "[\"レイディ先生\",\"3と2/5 を仮分数にすると？\"]": "3と5ぶんの2 をかぶんすうにすると？",
 "[\"レイディ先生\",\"6と2/4 を仮分数にすると？\"]": "6と4ぶんの2 をかぶんすうにすると？",
 "[\"レイディ先生\",\"5と1/6 を仮分数にすると？\"]": "5と6ぶんの1 をかぶんすうにすると？",
 "[\"レイディ先生\",\"4と3/7 を仮分数にすると？\"]": "4と7ぶんの3 をかぶんすうにすると？",
 "[\"レイディ先生\",\"2と1/3 を仮分数にすると？\"]": "2と3ぶんの1 をかぶんすうにすると？",
 "[\"レイディ先生\",\"12/14 − 2/14 は？（分母はそのまま）\"]": "14ぶんの12 ひく 14ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"14/16 − 2/16 は？（分母はそのまま）\"]": "16ぶんの14 ひく 16ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"13/15 − 2/15 は？（分母はそのまま）\"]": "15ぶんの13 ひく 15ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"11/13 − 2/13 は？（分母はそのまま）\"]": "13ぶんの11 ひく 13ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"10/12 − 2/12 は？（分母はそのまま）\"]": "12ぶんの10 ひく 12ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"9/11 − 2/11 は？（分母はそのまま）\"]": "11ぶんの9 ひく 11ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"6/8 − 2/8 は？（分母はそのまま）\"]": "8ぶんの6 ひく 8ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"5/7 − 2/7 は？（分母はそのまま）\"]": "7ぶんの5 ひく 7ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"7/9 − 2/9 は？（分母はそのまま）\"]": "9ぶんの7 ひく 9ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"8/10 − 2/10 は？（分母はそのまま）\"]": "10ぶんの8 ひく 10ぶんの2 は？（ぶんぼはそのまま）",
 "[\"レイディ先生\",\"3/12 − 1/36 は？\"]": "12ぶんの3 ひく 36ぶんの1 は？",
 "[\"レイディ先生\",\"1/10 − 1/30 は？\"]": "10ぶんの1 ひく 30ぶんの1 は？",
 "[\"レイディ先生\",\"1/13 − 2/39 は？\"]": "13ぶんの1 ひく 39ぶんの2 は？",
 "[\"レイディ先生\",\"2/11 − 2/33 は？\"]": "11ぶんの2 ひく 33ぶんの2 は？",
 "[\"レイディ先生\",\"3/9 − 2/27 は？\"]": "9ぶんの3 ひく 27ぶんの2 は？",
 "[\"レイディ先生\",\"1/7 − 2/21 は？\"]": "7ぶんの1 ひく 21ぶんの2 は？",
 "[\"レイディ先生\",\"2/5 − 2/15 は？\"]": "5ぶんの2 ひく 15ぶんの2 は？",
 "[\"レイディ先生\",\"3/6 − 1/18 は？\"]": "6ぶんの3 ひく 18ぶんの1 は？",
 "[\"レイディ先生\",\"2/8 − 1/24 は？\"]": "8ぶんの2 ひく 24ぶんの1 は？",
 "[\"レイディ先生\",\"1/4 − 1/12 は？\"]": "4ぶんの1 ひく 12ぶんの1 は？"
};
 const readings1259={
  "[\"レイディ先生\",\"まるい ボールを 床で そっと おすと？\"]": "まるい ボールを ゆかで そっと おすと？",
  "[\"レイディ先生\",\"円柱の 缶を 横に ねかせて おすと？\"]": "えんちゅうの かんを よこに ねかせて おすと？",
  "[\"レイディ先生\",\"同じ 大きさの 直角二等辺三角形2つを 長いへんで 合わせると？\"]": "おなじ おおきさの ちょっかくにとうへんさんかくけい ふたつを ながいへんで あわせると？",
  "[\"レイディ先生\",\"パン（　） たべます。 動作の 対象を 表す 助詞は？\"]": "パン、かっこ、たべます。どうさの たいしょうを あらわす じょしは？",
  "[\"レイディ先生\",\"お店に 来る 人。「きやく」を 小さい 文字を つかって かくと？\"]": "おみせに くる ひと。き、や、く、を ちいさい もじを つかって かくと？",
  "[\"レイディ先生\",\"一日の できごとを 書く もの。「につき」を 小さい 文字を つかって かくと？\"]": "いちにちの できごとを かく もの。に、つ、き、を ちいさい もじを つかって かくと？",
  "[\"レイディ先生\",\"次の二文のうち、意見を述べている文は？ ①図書室は学校で一番楽しい場所だ。 ②図書室には本が300冊ある。\"]": "つぎの にぶんのうち、いけんを のべている ぶんは？ いち、としょしつは がっこうで いちばん たのしい ばしょだ。に、としょしつには ほんが さんびゃくさつ ある。",
  "[\"レイディ先生\",\"次の二文のうち、事実を述べている文は？ ①赤い花が一番きれいだ。 ②花壇に赤い花が5本咲いた。\"]": "つぎの にぶんのうち、じじつを のべている ぶんは？ いち、あかい はなが いちばん きれいだ。に、かだんに あかい はなが ごほん さいた。",
  "[\"レイディ先生\",\"次の二文のうち、事実を述べている文は？ ①今日の試合は最高だった。 ②試合は3対2で終わった。\"]": "つぎの にぶんのうち、じじつを のべている ぶんは？ いち、きょうの しあいは さいこうだった。に、しあいは さんたいにで おわった。",
  "[\"レイディ先生\",\"次の二文のうち、意見を述べている文は？ ①会議は短いほうがよい。 ②会議は午後2時に始まった。\"]": "つぎの にぶんのうち、いけんを のべている ぶんは？ いち、かいぎは みじかい ほうが よい。に、かいぎは ごご にじに はじまった。",
  "[\"レイディ先生\",\"文に合う漢字は？「川に かかる はしを渡る」\"]": "ぶんに あう かんじは？ かわに かかる はしを わたる。"
,
  "[\"ミティ\",\"リボン？ もう 石は くずれないよ。\"]": "リボン？ もう いしは くずれないよ。",
  "[\"リボン\",\"うん。なのに、まだ むねが どきどき してるの。\"]": "うん。なのに、まだ むねが どきどき してるの。",
  "[\"ミティ\",\"ふふっ。あの 人に また 会いたいんだね。\"]": "ふふっ。あの ひとに また あいたいんだね。",
  "[\"リボン\",\"……うん。こんどは ちゃんと 顔を 見て、おれいを 言うの。\"]": "……うん。こんどは ちゃんと かおを みて、おれいを いうの。",
  "[\"リボン\",\"わあ、会えた！ ……あのね、庭では ありがとう。\"]": "わあ、あえた！ ……あのね、にわでは ありがとう。",
  "[\"月光の騎士\",\"こんどは まっすぐ ぼくを 見て くれたね。\"]": "こんどは まっすぐ ぼくを みて くれたね。",
  "[\"リボン\",\"暗くても わたしが わかるように、手を 二回 ふるね。\"]": "くらくても わたしが わかるように、てを にかい ふるね。",
  "[\"月光の騎士\",\"じゃあ、ぼくも 月の 光で 二回。ほら、ぴかっ、ぴかっ。\"]": "じゃあ、ぼくも つきの ひかりで にかい。ほら、ぴかっ、ぴかっ。",
  "[\"リボン\",\"あっ。木の あいだから、ぴかっ、ぴかっ！\"]": "あっ。きの あいだから、ぴかっ、ぴかっ！",
  "[\"月光の騎士\",\"しーっ。小鳥が いるから、小さな 声でね。\"]": "しーっ。ことりが いるから、ちいさな こえでね。",
  "[\"リボン\",\"ふふっ。わたしも 指だけで、ちょん、ちょん。見えた？\"]": "ふふっ。わたしも ゆびだけで、ちょん、ちょん。みえた？",
  "[\"月光の騎士\",\"うん。リボンの 合図は、こんなに 小さくても わかるよ。\"]": "うん。リボンの あいずは、こんなに ちいさくても わかるよ。",
  "[\"リボン\",\"帰り道が 見つかったら、わたしを よんでね。\"]": "かえりみちが みつかったら、わたしを よんでね。",
  "[\"月光の騎士\",\"門の むこうから、二回 光らせるよ。\"]": "もんの むこうから、にかい ひからせるよ。",
  "[\"リボン\",\"きっとだよ。手を ふって、いっしょに 帰ろうね。\"]": "きっとだよ。てを ふって、いっしょに かえろうね。",
  "[\"リボン\",\"ぴかっ……あれ？ 一回だけ？\"]": "ぴかっ……あれ？ いっかいだけ？",
  "[\"月光の騎士\",\"リボン、ここからは ぼくが ひとりで 行くよ。\"]": "リボン、ここからは ぼくが ひとりで いくよ。",
  "[\"リボン\",\"いっしょに 帰るって、やくそく したのに。\"]": "いっしょに かえるって、やくそく したのに。",
  "[\"月光の騎士\",\"きみまで 帰れなく なったら、ぼくは……。\"]": "きみまで かえれなく なったら、ぼくは……。",
  "[\"リボン\",\"わたしだって、あなたが 帰って こなかったら かなしいよ。\"]": "わたしだって、あなたが かえって こなかったら かなしいよ。",
  "[\"セレナイト\",\"ごめんね。二回目を 光らせたら、きみが 来てくれる。だから、こわく なったんだ。\"]": "ごめんね。にかいめを ひからせたら、きみが きてくれる。だから、こわく なったんだ。",
  "[\"リボン\",\"わたしは、もう 会いたくないって 言われた 気が したよ。\"]": "わたしは、もう あいたくないって いわれた きが したよ。",
  "[\"セレナイト\",\"会いたかったよ。……今、手を ふっても いい？\"]": "あいたかったよ。……いま、てを ふっても いい？",
  "[\"リボン\",\"うん。ほら、わたしも。いち、にっ！\"]": "うん。ほら、わたしも。いち、にっ！",
  "[\"リボン\",\"まって、セレナイト。手が ふるえてる。わたしの 光も 半分、門に 送るね。\"]": "まって、セレナイト。てが ふるえてる。わたしの ひかりも はんぶん、もんに おくるね。",
  "[\"セレナイト\",\"あっ、軽く なった！ これなら ぼくも みんなに 合図を 送れるよ。\"]": "あっ、かるく なった！ これなら ぼくも みんなに あいずを おくれるよ。",
  "[\"リボン\",\"じゃあ、わたしの 手に 合わせてね。いち、にっ！\"]": "じゃあ、わたしの てに あわせてね。いち、にっ！",
  "[\"セレナイト\",\"ぴかっ、ぴかっ！ みんな、今だよ！\"]": "ぴかっ、ぴかっ！ みんな、いまだよ！"
};
 function prepareVoice1259(){if(volume()>0&&typeof HMMusic!=='undefined')HMMusic.beforeVoice1259?.()}
 function fallback(who,text){
  if(!valid())return;
  turnVoice=()=>{if(wideVoice?.matches!==false&&!document.hidden&&valid())fallback(who,text)};
  if(wideVoice?.matches===false||document.hidden)return;
  let u;try{u=hmUtterance1015(correction1215(who,text)||transformRead1244[key(who,text)]||readings1259[key(who,text)]||readings1261[key(who,text)]||String(text).replace(/月光の騎士/g,'げっこうのきし'),who)}catch{}if(!u||!window.speechSynthesis){next();return}if(who==='水の精霊')u.rate=Math.min(1.3,(u.rate||1)*1.3);let done=false;const finish=()=>{if(done)return;done=true;if(valid())next()};u.onend=finish;u.onerror=e=>{if(done||!valid())return;try{if(onerror)onerror(e)}catch{}finally{finish()}};
  turnVoice=()=>{
   if(wideVoice?.matches!==false||done||!valid())return;
   done=true;
   turnVoice=()=>{if(wideVoice.matches&&!document.hidden&&valid())fallback(who,text)};
   try{speechSynthesis.cancel()}catch{}
  };
  try{prepareVoice1259();speechSynthesis.speak(u)}catch{finish()}}
 function next(){
  if(!valid())return;
  turnVoice=null;
  if(i>=lines.length){audio=null;queuePanel=null;queueOwner=null;if(lines.length===1&&typeof HMCurtain1430!=='undefined')HMCurtain1430.ended(panel,...lines[0]);events?.done?.();return}
  events?.line?.(i);
  const [who,text]=lines[i],file=files[i++];
  if(!file){fallback(who,text);return}
  let a;try{a=new Audio(file)}catch{fallback(who,text);return}
  audio=a;a.__hmPanel1108=panel;const [gain1430,pace1430]=levels1430[file]||[1,1];a.volume=volume()*gain1430;
  const rate=who==='水の精霊'?1.30:who==='フレア'?1.16:who==='クリスタル女王'?1.18:pace1430;
  if(rate!==1){a.preservesPitch=true;a.playbackRate=rate}
  let attempt=0,playing=false;
  a.onended=()=>{if(audio===a&&valid()){audio=null;next()}};
  const fail=()=>{
   if(audio!==a||!valid())return;
   audio=null;a.onended=null;a.onerror=null;try{a.pause()}catch{}
   fallback(who,text);
  };
  a.onerror=fail;
  turnVoice=()=>{
   if(!valid()||audio!==a)return;
   if(wideVoice?.matches===false){
    if(playing){playing=false;attempt++;a.pause()}
    return;
   }
   if(playing||document.hidden)return;
   playing=true;
   const current=++attempt;
   try{prepareVoice1259();a.play().catch(()=>{if(current===attempt)fail()})}catch{fail()}
  };
  turnVoice();
 }
 next();return true};

 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopStoryVoice611()});
 window.addEventListener('pagehide',()=>stopStoryVoice611());
 const settings=hmAudioSettings;hmAudioSettings=function(){const ret=settings.apply(this,arguments),p=app.querySelector('.hmPanel');if(!p)return ret;const box=document.createElement('section');box.className='voiceSettings1107';const h=document.createElement('h3');h.textContent='ゲームの こえ';const toggle=button('',()=>{const before=s.voiceEnabled1107;s.voiceEnabled1107=before===false;if(save()===false)s.voiceEnabled1107=before;stopStoryVoice611();refresh()});const label=document.createElement('label');label.textContent='こえの おおきさ ';const range=document.createElement('input');range.type='range';range.min=0;range.max=100;range.step=10;range.value=s.voiceVolume1107??80;range.onchange=()=>{const before=s.voiceVolume1107;s.voiceVolume1107=Number(range.value);if(save()===false){s.voiceVolume1107=before;range.value=before??80}if(audio)audio.volume=volume()};label.append(range);function refresh(){toggle.textContent=s.voiceEnabled1107===false?'こえ OFF':'こえ ON';toggle.setAttribute('aria-pressed',String(s.voiceEnabled1107!==false))}refresh();const credit=document.createElement("p");credit.textContent="音声：VOICEVOX（春日部つむぎ、櫻歌ミコ、雨晴はう、中国うさぎ、もち子さん、九州そら、ずんだもん、小夜/SAYO、ナースロボ＿タイプＴ、白上虎太郎、四国めたん、冥鳴ひまり、後鬼、玄野武宏、No.7、春歌ナナ、WhiteCUL）";box.append(h,toggle,label,credit);p.append(box);return ret};
 new MutationObserver(adapt).observe(app,{childList:true,subtree:true,characterData:true});
 adapt();
 window.HMVoiceKey1107=key;
})();

/* dev1206: ordinary choice practice only; preserve original answer and save handlers. */
(()=>{
 const panel=()=>app.querySelector('.practice712.practice1206');
 const feedbackMode=new WeakMap();
 const decorate=()=>{const z=session,p=app.querySelector('.practice712');if(!z||!p||z.q.game||z.q.gamePractice||z.k==='trace')return;
 const choices=p.querySelector('.practiceControls712 .choices');if(!choices||!choices.querySelector('button[id^="choice"]'))return;
 p.classList.add('practice1206');const feedback=p.querySelector('#feedback');if(feedback){feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite')}
 const hintButton=p.querySelector('button[onclick="hint()"]');if(hintButton){hintButton.classList.add('hint1206');hintButton.textContent='💡 ヒントを みる'}
 const voice=p.querySelector('.learningQuestion292 button');if(voice){if(HMStudy1425.reading(z.k,z.q.t)){
  const q=z.q;
  voice.onclick=()=>{if(z===session&&q===z.q&&voice.isConnected)speak(HMStudy1425.prompt(z))};
 }voice.classList.add('voice1206');voice.setAttribute('aria-label','もんだいを よみあげる')}
 };
 const refresh=()=>{const p=panel(),z=session;if(!p||!z)return;if(typeof HMStudy1425!=='undefined')HMStudy1425.practice(p,z);for(const b of p.querySelectorAll('.choices button[id^="choice"]')){const i=Number(b.id.slice(6));if(!Number.isInteger(i)||i>=z.q.opts.length)continue;delete b.dataset.answer1206;if(z.locked&&z.q.opts[i]===z.q.c)b.dataset.answer1206='correct';else if(b.disabled&&z.q.opts[i]!==z.q.c&&(b.classList.contains('wrong429')||!z.locked))b.dataset.answer1206='retry';}const f=p.querySelector('#feedback');if(f)f.dataset.state1206=f.querySelector('.retry858')?'save-error':z.locked?'correct':feedbackMode.get(z.q)||'ready';};
 const renderBase=renderQ;renderQ=function(...a){const r=renderBase.apply(this,a);decorate();refresh();return r};
 const answerBase=answer;answer=function(...a){const z=session,was=z?.locked,active=panel(),b=active?.querySelector('#choice'+a[0]);if(active&&(!Number.isInteger(a[0])||!b||b.disabled||was))return;const r=answerBase.apply(this,a);if(active&&z&&session===z&&!was&&!z.locked){if(!z.preview&&z.q.opts[a[0]]!==z.q.c)z.retry1427={q:z.q,pick:z.q.opts[a[0]]};feedbackMode.set(z.q,'retry')}if(z&&session===z){refresh();if(!was&&z.locked&&panel()){
 const q=z.q;
 if(HMStudy1425.reading(z.k,q.t)==='read'){
  const feedback=panel().querySelector('#feedback');
  if(feedback&&!feedback.querySelector('.retry858')){
   const line=document.createElement('span');line.textContent='　よみ：'+q.c;feedback.append(line);
   const listen=panel().querySelector('.voice1206');
   if(listen)listen.setAttribute('aria-label','ただしい よみを きく');
   if(s.storyAutoVoice611!==false&&s.voiceEnabled1107!==false)speak(HMStudy1425.prompt(z));
  }
 }
 const nextButton=panel().querySelector('#next button');if(nextButton)nextButton.focus({preventScroll:true});}}return r};
 const nextBase=next;next=function(...a){const r=nextBase.apply(this,a);refresh();return r};
 const hintBase=hint;hint=function(...a){const z=session,active=panel();if(active&&z?.locked)return;const r=hintBase.apply(this,a);if(active&&z&&session===z&&!z.locked)feedbackMode.set(z.q,'hint');refresh();return r};
})();
