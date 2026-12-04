/* dev784: shared optional teacher guidance. Original question, feedback and reward handlers stay intact. */
(()=>{
 const hints={"shape": "かどと へんの かずを よく みよう。", "ribbon": "リボンの はしを そろえて、もうかたほうの はしを くらべよう。", "area": "おなじ おおきさの タイルが なんまい あるか かぞえよう。", "water": "おなじ カップで なんばい はいるか くらべよう。", "carry": "まず 10になる まとまりを つくって、のこりを たそう。", "borrow": "10の まとまりから ひく かずを とりわけてみよう。", "parade": "むきと どちらから かぞえるかを よく みよう。", "bus": "のると ふえるね。おりると へるよ。", "place": "10こで 1はこ。はこと ばらを べつべつに かぞえよう。", "exchange": "1はこと 10こを いれかえても、ぜんぶの かずは おなじだよ。", "ten": "10こずつ まとめて、あまりを かぞえよう。", "scene": "おはなしを よんで、ふえるのか へるのか かんがえよう。", "fruit": "おなじ くだものを ならべて、かずを くらべよう。", "library": "【 】の まえと あとの ことばも よんでみよう。", "column": "一の位から、位を そろえて 計算しよう。", "castle": "点線の 中を よこ一列ずつ うめてみよう。", "potion": "目盛りの 一つぶんが いくつか たしかめよう。", "money": "ねだんと いまの お金の 合計を くらべよう。", "kana": "えの なまえを ゆっくり こえに だしてみよう。", "reading": "きかれた ことが 書いてある ところを おはなしから さがそう。", "sequence": "さいしょ、つぎ、さいごの できごとを さがそう。", "particle": "ことばを つなげて、ぶんを こえに だして よんでみよう。", "sentence": "だれが、どうしたのかを かんがえて ぶんを つくろう。", "feeling": "その人が したことや いったことから、きもちを かんがえよう。"};
 Object.assign(hints,{cake94:'同じ 大きさに わけた うちの いくつかを かぞえよう。',window95:'よこの マスと たての マスを かぞえよう。',ribbon97:'定規の 0から リボンの はしまでを はかろう。',juice98:'1Lは10dL、1dLは100mLだよ。',box105:'見えない 面や 辺も わすれずに かぞえよう。',gem106:'あと いくつで 10になるか かぞえよう。',long107:'1mは100cmだよ。目標と くらべよう。',story108:'全体と 部分の かんけいを 図で みよう。',share109:'みんなに 同じ 数ずつ くばってみよう。',weigh111:'小さい 目盛りは50g、1000gは1kgだよ。',pizza112:'同じ 大きさの 切れの 数を ふやしたり へらしたりしよう。',letter99:'だれが、なにを、どうしたかを かんがえよう。'});
 const make=(tag,cls,text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 function apply(){
  const p=app.querySelector('.hands763');if(!p||p.classList.contains('teacher784'))return;
  const k=Object.keys(hints).find(k=>p.classList.contains('hands-'+k+'763'));
  const body=p.querySelector('.handsBody763'),buddy=p.querySelector('.activityBuddy691');
  if(!k||!body||!buddy)return;
  const cast=make('aside','cast784'),portraits=make('div','portraits784'),teacher=make('img','teacherPortrait784');
  teacher.src='assets/npc737-teacher-guide.webp';teacher.alt='レイディ先生';
  const ribbon=buddy.querySelector('img');if(ribbon){ribbon.classList.add('ribbon784');portraits.append(ribbon)}portraits.append(teacher);
  const talk=make('section','talk784'),name=make('strong','teacherName784','レイディ先生'),msg=make('p','teacherMessage784','こまったら ヒントを きいてね。');
  msg.setAttribute('role','status');msg.hidden=true;const b=make('button','hint784','ヒントを きく');b.type='button';b.onclick=()=>{const open=b.getAttribute('aria-expanded')==='true';msg.textContent=open?'こまったら ヒントを きいてね。':hints[k];msg.hidden=open;buddy.hidden=!open;talk.classList.toggle('hintOpen789',!open);b.setAttribute('aria-expanded',String(!open));b.textContent=open?'ヒントを きく':'ヒントを とじる';};b.setAttribute('aria-expanded','false');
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
  const buddy=make('div','activityBuddy691'),im=make('img','');im.src=learningPortrait292(outfit240(),'ready');im.alt='リボン';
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
