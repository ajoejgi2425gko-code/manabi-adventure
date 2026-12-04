/* dev784: shared optional teacher guidance. Original question, feedback and reward handlers stay intact. */
(()=>{
 const hints={"shape": "かどと へんの かずを よく みよう。", "ribbon": "リボンの はしを そろえて、もうかたほうの はしを くらべよう。", "area": "おなじ おおきさの タイルが なんまい あるか かぞえよう。", "water": "おなじ カップで なんばい はいるか くらべよう。", "carry": "まず 10になる まとまりを つくって、のこりを たそう。", "borrow": "10の まとまりから ひく かずを とりわけてみよう。", "parade": "むきと どちらから かぞえるかを よく みよう。", "bus": "のると ふえるね。おりると へるよ。", "place": "10こで 1はこ。はこと ばらを べつべつに かぞえよう。", "exchange": "1はこと 10こを いれかえても、ぜんぶの かずは おなじだよ。", "ten": "10こずつ まとめて、あまりを かぞえよう。", "scene": "おはなしを よんで、ふえるのか へるのか かんがえよう。", "fruit": "おなじ くだものを ならべて、かずを くらべよう。", "library": "【 】の まえと あとの ことばも よんでみよう。", "column": "一の位から、位を そろえて 計算しよう。", "castle": "点線の 中を よこ一列ずつ うめてみよう。", "potion": "目盛りの 一つぶんが いくつか たしかめよう。", "money": "ねだんと いまの お金の 合計を くらべよう。", "kana": "えの なまえを ゆっくり こえに だしてみよう。", "reading": "きかれた ことが 書いてある ところを おはなしから さがそう。", "sequence": "さいしょ、つぎ、さいごの できごとを さがそう。", "particle": "ことばを つなげて、ぶんを こえに だして よんでみよう。", "sentence": "だれが、どうしたのかを かんがえて ぶんを つくろう。", "feeling": "その人が したことや いったことから、きもちを かんがえよう。"};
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
  msg.setAttribute('role','status');const b=make('button','hint784','ヒントを きく');b.type='button';b.onclick=()=>{const open=b.getAttribute('aria-expanded')==='true';msg.textContent=open?'こまったら ヒントを きいてね。':hints[k];b.setAttribute('aria-expanded',String(!open));b.textContent=open?'ヒントを きく':'ヒントを とじる';};b.setAttribute('aria-expanded','false');
  talk.append(buddy,name,msg,b);cast.append(portraits,talk);body.prepend(cast);p.classList.add('teacher784');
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
})();
