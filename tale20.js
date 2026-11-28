// Original branching story. No penalties or required purchases.
const tale20=[
 {scene:'🌷',line:'ルル：きょうは おともだちの おいわい！ どこから じゅんびしよう？',choices:[['おはなを つむ',1],['おやつを つくる',2]]},
 {scene:'🌼 🌼 🌼',line:'おはなが ３ほん。あと １ほん つむと、なんぼん？',choices:[['４ほん',3],['２ほん',1]],hint:'３の つぎの かずを かぞえてみよう。'},
 {scene:'🧁 🧁 🧁 🧁',line:'ケーキが ４こ。１こを ルルに わたすと、のこりは？',choices:[['２こ',2],['３こ',4]],hint:'４こから １こを とってみよう。'},
 {scene:'💐',line:'すてきな はなたば！ おともだちに なんて いう？',choices:[['おめでとう',5],['おやすみ',3]],hint:'おいわいの ことばを えらぼう。'},
 {scene:'🍰',line:'ケーキが できた！ おともだちに なんて いう？',choices:[['いただきます',4],['どうぞ',5]],hint:'わたす ときの ことばを えらぼう。'},
 {scene:'🎉',line:'ありがとう！ みんなで おいわい できたね。',choices:[]}
];
let taleStep20=0;
function taleStart20(){finishPartial();taleStep20=0;taleRender20()}
function taleChoose20(i){let t=tale20[taleStep20],c=t.choices[i];if(!c)return;if(c[1]===taleStep20){$('taleHint20').textContent=t.hint;return}taleStep20=c[1];if(taleStep20===5){s.taleDone20=true;save()}taleRender20()}
function taleRender20(){stopVoice();let t=tale20[taleStep20];app.innerHTML=`<section class="panel tale20"><h2>📖 ルルの おいわい</h2><div class="taleScene20">${t.scene}</div><div class="taleRabbit20">${outfitArt()}</div><p class="taleLine20">${t.line}</p><button class="secondary" id="taleRead20">🔊 おはなしを きく</button><div class="grid">${t.choices.map(([a],i)=>`<button onclick="taleChoose20(${i})">${a}</button>`).join('')}</div><p id="taleHint20" aria-live="polite"></p>${t.choices.length?'':'<button onclick="taleStart20()">もういちど あそぶ</button>'}<button class="secondary" onclick="home()">おうちへ</button></section>`;$('taleRead20').onclick=()=>speak(t.line)}
const home20base=home;home=function(){home20base();let b=document.createElement('button');b.className='taleEntry20';b.textContent='📖 ルルの おいわい'+(s.taleDone20?' 🌟':'');b.onclick=taleStart20;app.querySelector('.hub16')?.append(b)};
function validFamily20(f){return !!f&&typeof f.active==='string'&&Array.isArray(f.profiles)&&f.profiles.length>=1&&f.profiles.length<=8&&new Set(f.profiles.map(p=>p?.id)).size===f.profiles.length&&f.profiles.some(p=>p?.id===f.active)&&f.profiles.every(p=>p&&typeof p.id==='string'&&p.id.length>0&&p.id.length<=100&&typeof p.name==='string'&&p.name.trim().length>0&&p.name.length<=24&&Learning.validRecord(p.record,Object.keys(units),goods.length))}
function exportFamily20(){save();let data=JSON.stringify({format:'manabi-family',version:1,family});let url=URL.createObjectURL(new Blob([data],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download='manabi-family-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function importFamily20(f){if(!f)return;try{if(f.size>10000000)throw Error();let x=JSON.parse(await f.text());if(x.format!=='manabi-family'||x.version!==1||!validFamily20(x.family))throw Error();if(!confirm('全プロフィールを置き換えます。現在の記録は上書きされます。よろしいですか？'))return;let next=copyRecord(x.family),record=copyRecord(next.profiles.find(p=>p.id===next.active).record);finishPartial();localStorage.setItem(profileKey,JSON.stringify(next));family=next;s=record;save();INIT()}catch{alert('復元できません。ファイル形式・容量・保存領域を確認してください。')}}
const parent20base=parent;parent=function(){parent20base();let p=document.createElement('section');p.className='panel';p.innerHTML='<h2>全プロフィールのバックアップ</h2><p>全員の記録をJSONに保存します。復元すると現在の全記録が置き換わります。PINも含むためファイルは安全に保管してください。</p><button onclick="exportFamily20()">全員分を保存</button><label>全員分を復元 <input type="file" accept=".json,application/json" onchange="importFamily20(this.files[0])"></label>';app.prepend(p)};
