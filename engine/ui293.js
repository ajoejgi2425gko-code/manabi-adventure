// Startup title only; profile switches continue through the original INIT.
function hmTitle293(){finishPartial();app.innerHTML=`<section class="title293" aria-label="ハートミネラル タイトル"><img class="titleBg293" src="assets/bg-castle-night.webp" alt=""><div class="titleBrand293"><small>七色の王国へ ようこそ</small><h2>ハートミネラル</h2><p>～ 七色の魔法石 ～</p><span aria-hidden="true">✧ ── ◆ ── ✧</span></div><div class="titleCast293"><img src="assets/ch-ribbon-magic.webp" alt="リボン"><img src="assets/mity-happy.webp" alt="ミティ"></div><div class="titleActions293"><p>きみの 心が、魔法に なる。</p><button onclick="hmTitleEnter293()">王国へ いこう <span aria-hidden="true">✦</span></button><small>ハートミネラルの ものがたり</small></div></section>`;}
function hmTitleEnter293(){home();HMAudio.play('heart');}
function hmSaved969(){
 if(profileBlocked971)return null;try{const f=readFamily971(localStorage.getItem(profileSource971||profileKey));return f?.profiles?.find(p=>p.id===family.active)?.record||(profileSource971?null:(validRecord971(s)&&!profileLoaded971&&Array.from({length:229},(_,i)=>229-i).some(v=>localStorage.getItem('manabi-v'+v)!==null)?s:null))}catch{return null}
}
function hmTitleSave969(){
 const p=app.querySelector('.titleActions293'),record=hmSaved969();if(!p)return;const toast=document.getElementById('saveToast971');if(toast)toast.hidden=true;
 if(profileRecovery971){const note=document.createElement('p');note.className='recovery971';note.setAttribute('role','status');note.textContent=profileRecovery971;p.append(note)}
 if(profileBlocked971){p.querySelector('button').disabled=true;const d=document.createElement('details');d.className='recoveryImport971';const h=document.createElement('summary');h.textContent='おうちの 人：バックアップから 復元';const label=document.createElement('label');label.textContent='全プロフィールのバックアップ（JSON）';const input=document.createElement('input');input.type='file';input.accept='.json,application/json';input.onchange=()=>importFamily20(input.files[0]);label.append(input);d.append(h,label);p.append(d);return}if(!record){if(family.profiles.length>1){const b=document.createElement('button');b.type='button';b.textContent='プレイヤーを えらぶ';b.onclick=hmSelectSave970;p.append(b)}return;}
 const b=p.querySelector('button');if(b)b.textContent='つづきから';
 const current=family.profiles.find(x=>x.id===family.active);
 const note=document.createElement('small');note.textContent=(current?.name||'')+' の セーブデータ';p.append(note);
 const date=hmSaveDate970(current?.savedAt);
 if(date){const time=document.createElement('small');time.className='saveDate970';time.textContent='さいごの セーブ：'+date;p.append(time)}
 if(family.profiles.length>1){const select=document.createElement('button');select.type='button';select.textContent='プレイヤーを えらぶ';select.onclick=hmSelectSave970;p.append(select)}
}
const title969=hmTitle293;hmTitle293=function(){title969();hmTitleSave969()};
function hmSaveDate970(value){
 if(!Number.isFinite(value)||value<=0||value>8640000000000000)return '';
 return new Date(value).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
}
function hmSelectSave970(){
 const p=app.querySelector('.titleActions293');if(!p)return;
 p.replaceChildren();p.classList.add('profileSelect971');
 const title=document.createElement('p');title.textContent='だれの データで あそぶ？';p.append(title);
 for(const item of family.profiles){
  const b=document.createElement('button');b.type='button';b.textContent=item.name;
  const date=hmSaveDate970(item.savedAt);if(date){const t=document.createElement('small');t.textContent=date;t.style.display='block';b.append(t)}
  b.onclick=()=>{if(item.id===family.active){hmTitleEnter293();return}switchProfile(item.id);if(family.active===item.id)hmTitle293()};p.append(b);
 }
 const back=document.createElement('button');back.type='button';back.textContent='もどる';back.onclick=hmTitle293;p.append(back);
}
function hmSaveMenu969(){
 hmPage('セーブ', '<p>あそんだ きろくは じどうで ほぞん されるよ。</p><p id="saveStatus969" role="status"></p><button onclick="hmManualSave969(false)">セーブする</button><button onclick="hmManualSave969(true)">セーブして タイトルへ</button><button class="secondary" onclick="home()">もどる</button>');
}
function hmManualSave969(exit=false){
 const status=document.getElementById('saveStatus969');if(!status)return;
 if(save()===false){status.textContent='ほぞん できなかったよ。おうちの 人と かくにんしてね。';return false}
 if(exit){stopStoryVoice611();hmTitle293()}else status.textContent='セーブ できたよ！';
 return true;
}
function hmBoot293(){INIT();hmTitle293();}
