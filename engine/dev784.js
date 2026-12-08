/* dev784: shared optional teacher guidance. Original question, feedback and reward handlers stay intact. */
(()=>{
 const hints={"shape": "かどと へんの かずを よく みよう。", "ribbon": "リボンの はしを そろえて、もうかたほうの はしを くらべよう。", "area": "おなじ おおきさの タイルが なんまい あるか かぞえよう。", "water": "おなじ カップで なんばい はいるか くらべよう。", "carry": "まず 10になる まとまりを つくって、のこりを たそう。", "borrow": "10の まとまりから ひく かずを とりわけてみよう。", "parade": "むきと どちらから かぞえるかを よく みよう。", "bus": "のると ふえるね。おりると へるよ。", "place": "10こで 1はこ。はこと ばらを べつべつに かぞえよう。", "exchange": "1はこと 10こを いれかえても、ぜんぶの かずは おなじだよ。", "ten": "10こずつ まとめて、あまりを かぞえよう。", "scene": "おはなしを よんで、ふえるのか へるのか かんがえよう。", "fruit": "おなじ くだものを ならべて、かずを くらべよう。", "library": "【 】の まえと あとの ことばも よんでみよう。", "column": "一の位から、位を そろえて 計算しよう。", "castle": "点線の 中を よこ一列ずつ うめてみよう。", "potion": "目盛りの 一つぶんが いくつか たしかめよう。", "money": "ねだんと いまの お金の 合計を くらべよう。", "kana": "えの なまえを ゆっくり こえに だしてみよう。", "reading": "きかれた ことが 書いてある ところを おはなしから さがそう。", "sequence": "さいしょ、つぎ、さいごの できごとを さがそう。", "particle": "ことばを つなげて、ぶんを こえに だして よんでみよう。", "sentence": "だれが、どうしたのかを かんがえて ぶんを つくろう。", "feeling": "その人が したことや いったことから、きもちを かんがえよう。"};
 Object.assign(hints,{cake94:'同じ 大きさに わけた うちの いくつかを かぞえよう。',window95:'よこの マスと たての マスを かぞえよう。',ribbon97:'定規の 0から リボンの はしまでを はかろう。',juice98:'1Lは10dL、1dLは100mLだよ。',box105:'見えない 面や 辺も わすれずに かぞえよう。',gem106:'あと いくつで 10になるか かぞえよう。',long107:'1mは100cmだよ。目標と くらべよう。',story108:'全体と 部分の かんけいを 図で みよう。',share109:'みんなに 同じ 数ずつ くばってみよう。',weigh111:'小さい 目盛りは50g、1000gは1kgだよ。',pizza112:'同じ 大きさの 切れの 数を ふやしたり へらしたりしよう。',letter99:'だれが、なにを、どうしたかを かんがえよう。'});
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 // Keep a requested hint open while manipulating the same question. A fresh run,
 // new question, or profile starts closed; do not modify saved game state.
 const hintState814=new WeakMap();
 const hintRuns814={shape:()=>shape149,ribbon:()=>ribbon150,area:()=>area151,water:()=>water152,carry:()=>carry145,borrow:()=>borrow146,parade:()=>parade156,bus:()=>bus157,place:()=>place158,exchange:()=>exchange164,ten:()=>ten143,scene:()=>scene147,fruit:()=>fruit153,library:()=>library55,column:()=>col58,castle:()=>castle56,potion:()=>potion110,money:()=>shop53,kana:()=>shopKana130,reading:()=>read136,sequence:()=>seq137,particle:()=>part138,sentence:()=>sent139,feeling:()=>feel140,cake94:()=>cake94,window95:()=>window95,ribbon97:()=>ribbon97,juice98:()=>juice98,box105:()=>box105,gem106:()=>gem106,long107:()=>long107,story108:()=>story108,share109:()=>share109,weigh111:()=>weigh111,pizza112:()=>pizza112,letter99:()=>letter99};

 // dev829: give task-specific guidance without revealing the answer or changing scoring.
 function lessonHint829(k,run){
  if(!run)return hints[k];
  const i=run.i??0;
  if(run.ok||(k==='story108'&&run.phase===2))return 'できたね！ どうやって こたえを みつけたか、おもいだしてみよう。';
  switch(k){
   case 'water':return run.done?'おなじ 大きさの コップの 数で くらべられたね！':run.tasks?.[i]?.every((v,j)=>v===run.poured[j])?'あかと あおの コップを 一つずつ くらべよう。数が おなじなら かさも おなじだよ。':'うつす前は 高さだけで きめないでね。おなじ コップに ぜんぶ うつそう。';
   case 'cake94':return '下の かずは ぜんぶの 切れの 数。上の かずの ぶんだけ、同じ 大きさの ケーキを えらぼう。';
   case 'window95':return 'まず よこ一列を つくろう。つぎに 同じ 長さの 列を たてに ならべよう。';
   case 'ribbon97':return '0から はかろう。1cmは10mm。長い 目盛りで だいたいを 合わせて、小さい 目盛りで ぴったりに しよう。';
   case 'juice98':if(run.hint){const target=run.tasks?.[i];if(Number.isFinite(target))return run.t<target?'まだ すくないね。目盛りを 見て、1dLずつ 入れよう。':'すこし おおいね。目盛りを 見て、1dLずつ へらそう。';}return i===1?'1Lは10dL。カップの 目盛りを 見ながら、1dLずつ 入れてみよう。':i===2?'100mLは1dL。100mLの まとまりが いくつか 考えよう。':'1dLずつ 入れて、目盛りと もくひょうを くらべよう。';
   case 'box105':return ['箱の 平らな 面を さがそう。上と 下、前と 後ろ、左と 右を 考えよう。','面と 面が 出会う 線が 辺だよ。上の 周り、下の 周り、たての 線に 分けて 数えよう。','線が 出会う 角が 頂点だよ。上の 角と 下の 角を べつべつに 数えよう。'][i]||hints[k];
   case 'gem106':return '10この わくの あいている ところを 数えよう。そこへ 宝石を うつして、10この まとまりを 作ろう。';
   case 'long107':return '1mは100cm。まず 100cmの まとまりを つなぎ、たりない 長さを10cmずつ 足そう。';
   case 'story108':
    if(run.phase===1)return 'えらんだ 式の 二つの 数を 使おう。10の まとまりと 一の 位に 分けて 計算してみよう。';
    return ['もらったら 花は ふえるかな、へるかな？','あげた 花と のこりの 花を くらべよう。','二つの 数の ちがいを しらべるには、どうしたら いいかな？','あげた 花と のこった 花を 合わせると、いつの 花の 数に なるかな？'][i]||hints[k];
   case 'share109':return '一人に 1こずつ、順番に くばろう。全員に もう1こずつ くばれるか、のこりを 見てね。';
   case 'weigh111':if(run.hint){const target=weighTasks111[i]?.[0];if(Number.isFinite(target))return run.n<target?'もくひょうより かるいね。目盛りを 見て、すこし 入れてみよう。':'もくひょうより おもいね。目盛りを 見て、すこし へらしてみよう。';}return i>=2?'1kgは1000g。まず 1000gの まとまりを 考え、のこりは 50gの 目盛りで 合わせよう。':'100gは 小さい 目盛り2つぶん。もくひょうに 近づいたら 50gずつ 合わせよう。';
   case 'pizza112':return i>=2?'切れの 大きさは そのまま。はじめの 切れ数から、へらす 数だけ 取りのぞこう。':'切れの 大きさは そのまま。はじめの 切れ数に、足す 数だけ ふやそう。';
   case 'letter99':return '「どうした」が 文の さいごに くるように、ほかの ことばを ならべよう。できた 文を 声に 出してみよう。';
   default:return hints[k];
  }
 }
 function apply(){
  const p=app.querySelector('.hands763');if(!p||p.classList.contains('teacher784'))return;
  const k=Object.keys(hints).find(k=>p.classList.contains('hands-'+k+'763'));
  const body=p.querySelector('.handsBody763'),buddy=p.querySelector('.activityBuddy691');
  if(!k||!body||!buddy)return;
  const cast=make('aside','cast784'),portraits=make('div','portraits784'),teacher=make('img','teacherPortrait784');
  teacher.src='assets/npc737-teacher-guide.webp';teacher.alt='レイディ先生';
  const ribbon=buddy.querySelector('img');if(ribbon){ribbon.classList.add('ribbon784');portraits.append(ribbon)}portraits.append(teacher);
  const talk=make('section','talk784'),name=make('strong','teacherName784','レイディ先生'),msg=make('p','teacherMessage784','こまったら ヒントを きいてね。');
  msg.setAttribute('role','status');const b=make('button','hint784','ヒントを きく');b.type='button';
  const run=hintRuns814[k]?.(),owner=s,key=k==='fruit'?run?.phase:(run?.i??run?.phase??0);
  const old=run&&hintState814.get(run);let open=!!(old&&old.owner===owner&&old.key===key&&old.open);
  const show=()=>{msg.textContent=open?lessonHint829(k,run):'こまったら ヒントを きいてね。';msg.hidden=!open;talk.classList.toggle('hintOpen789',open);b.setAttribute('aria-expanded',String(open));b.textContent=open?'ヒントを とじる':'ヒントを きく';};
  b.onclick=()=>{if(!b.isConnected||s!==owner)return;open=!open;if(run)hintState814.set(run,{owner,key,open});show()};show();
  b.setAttribute('aria-controls','teacherHint789');msg.id='teacherHint789';talk.append(buddy,name,msg,b);cast.append(portraits,talk);body.prepend(cast);p.classList.add('teacher784','lesson789');if(['shape','ribbon','area','water','carry','borrow','place','exchange','ten','column','castle','potion','cake94','window95','ribbon97','juice98','box105','gem106','long107','story108','share109','weigh111','pizza112'].includes(k))p.classList.add('classroom789');
  // The header already provides the current school/home navigation; discard only the obsolete adventure menu link.
  for(const old of p.querySelectorAll('.handsActions763 button[onclick="adventureMenu57()"]'))if(old.textContent.replace(/\s/g,'')==='王国へ戻る')old.remove();
 }
 {const prev=shapeRender149;shapeRender149=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=ribbonRender150;ribbonRender150=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=areaRender151;areaRender151=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=waterRender152;waterRender152=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=carryRender145;carryRender145=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=borrowRender146;borrowRender146=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=paradeRender156;paradeRender156=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=busRender157;busRender157=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=placeRender158;placeRender158=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=exchangeRender164;exchangeRender164=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=tenRender143;tenRender143=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=sceneRender147;sceneRender147=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=fruitRender153;fruitRender153=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=libraryRender55;libraryRender55=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=columnRender58;columnRender58=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=castleRender56;castleRender56=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=potionRender110;potionRender110=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=shopRender53;shopRender53=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=shopKanaRender130;shopKanaRender130=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=readRender136;readRender136=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=seqRender137;seqRender137=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=partRender138;partRender138=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=sentRender139;sentRender139=function(...args){const r=prev.apply(this,args);apply();return r}}
 {const prev=feelRender140;feelRender140=function(...args){const r=prev.apply(this,args);apply();return r}}

 // Older school activities use the same layout and guidance, without rewriting the educational DOM.
 function oldLesson(kind,selector){
  const p=app.querySelector(':scope > .panel'),title=p?.querySelector(':scope > h2');if(!title||p.classList.contains('hands763'))return;
  const oldBack=[...p.querySelectorAll(':scope > button')].filter(b=>/^subjectOpen71\([01]\)$/.test(b.getAttribute('onclick')||''));
  for(const b of oldBack)b.remove();
  p.classList.add('activity691','legacy789');
  const nav=make('div','studyNav630'),back=make('button','','‹ もどる'),homeButton=make('button','','ホーム');
  back.onclick=()=>leaveStudy630();homeButton.onclick=()=>leaveStudy630(true);nav.append(back,homeButton);
  const progress=make('div','studyProgress687'),match=title.textContent.match(/(\d+)\s*\/\s*(\d+)\s*$/);
  progress.append(make('strong','',match?match[1]+' / '+match[2]+' もん':'できたよ！'));
  if(match)title.textContent=title.textContent.slice(0,match.index).trim();
  title.textContent=title.textContent.replace('ルル','リボン');
  const buddy=make('div','activityBuddy691'),im=make('img','');// dev828: keep the portrait in sync with the original legacy lesson state.
  const run=hintRuns814[kind]?.();
  const mode=(run?.ok||(kind==='story108'&&run?.phase===2))?'success':run?.hint?'retry':'ready';
  im.src=learningPortrait292(outfit240(),mode);im.alt='リボン';
  const feedback=[...p.querySelectorAll(':scope > p[aria-live]')].at(-1);
  buddy.append(im,feedback||make('p','','いっしょに やってみよう！'));
  // Finish screen: a separate compact scene, same original replay button.
  let sel=selector;if(!p.querySelector(':scope > '+selector)){
   const visual=make('div','oldFinish789','✧ できたよ！ ✧');p.append(visual);sel='.oldFinish789';
  }
  p.prepend(nav);p.append(progress,buddy);HMStudyLayout763.layout(kind,sel);apply();
 }
 const adaptOld=(f,k,sel)=>function(...args){const r=f.apply(this,args);oldLesson(k,sel);return r};
 cakeRender94=adaptOld(cakeRender94,'cake94','svg');
 windowRender95=adaptOld(windowRender95,'window95','.window95');
 ribbonRender97=adaptOld(ribbonRender97,'ribbon97','svg');
 juiceRender98=adaptOld(juiceRender98,'juice98','svg');
 boxRender105=adaptOld(boxRender105,'box105','svg');
 gemRender106=adaptOld(gemRender106,'gem106','div[aria-label="10個の枠"]');
 longRender107=adaptOld(longRender107,'long107','svg');
 storyRender108=adaptOld(storyRender108,'story108','svg');
 shareRender109=adaptOld(shareRender109,'share109','.grid');
 weighRender111=adaptOld(weighRender111,'weigh111','svg');
 pizzaRender112=adaptOld(pizzaRender112,'pizza112','svg');
 letterRender99=adaptOld(letterRender99,'letter99','.letterPaper99');
})();
