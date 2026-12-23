/* dev704: independent part palette selection, backward-compatible room/tea art. */
const HMCoord704=(()=>{
 const colors=['p','b','l'];
 const decode=v=>v==='shape-p'?'pbb':v==='shape-b'?'bbb':typeof v==='string'&&/^shape-[pbl]{3}$/.test(v)?v.slice(6):null;
 const encode=v=>typeof v==='string'&&/^[pbl]{3}$/.test(v)?v==='pbb'?'shape-p':v==='bbb'?'shape-b':'shape-'+v:null;
 const art=v=>{const k=decode(v);return k?k==='pbb'||k==='bbb'?`assets/room-shape703-${k[0]}.webp`:`assets/room-shape704-${k}.webp`:null};
 const pick=(v,i,c)=>{const k=decode(v);return k&&Number.isInteger(i)&&i>=0&&i<3&&colors.includes(c)?encode(k.slice(0,i)+c+k.slice(i+1)):null};
 const keys=()=>colors.flatMap(t=>colors.flatMap(sk=>colors.map(sh=>encode(t+sk+sh))));
 return {decode,encode,art,pick,keys};
})();
if(typeof module!=='undefined')module.exports=HMCoord704;
if(typeof HMRoom638!=='undefined'){
 const read=HMRoom638.read,art=HMRoom638.art,prev=roomCoordRender638;
 HMRoom638.read=v=>HMCoord704.decode(v)?HMCoord704.encode(HMCoord704.decode(v)):read(v);
 HMRoom638.art=v=>HMCoord704.art(v)||art(v);
 const names={p:'ピンク',b:'みずいろ',l:'むらさき'};
 roomCoordRender638=function(){
  if(!HMCoord704.decode(roomDraft638)){prev();return}
  const owner=s;
  hmPage('おへやの きせかえ',`<section class="roomCoord638 coord704"><div class="coordStage704"><img class="coordPreview638" src="${HMCoord704.art(roomDraft638)}" alt="リボンの コーデ"><p class="coordCaption704" aria-live="polite"></p></div><div class="coordControls704">${['トップス','スカート','ブーツ'].map((n,i)=>`<div class="coordRow638 coordRow704"><strong>${n}</strong>${Object.keys(names).map(c=>`<button type="button" data-part704="${i}" data-color704="${c}" ${i===0?`data-shape703="${c}"`:''} aria-pressed="false"><span class="swatch704 swatch-${c}"></span>${names[c]}</button>`).join('')}</div>`).join('')}<button type="button" data-random704 class="secondary">おまかせ コーデ</button><button type="button" onclick="roomCoordSave638()">この コーデで おへやへ</button><button type="button" class="secondary" data-old703>まえの ふくへ</button><button type="button" class="secondary" onclick="roomWardrobe682()">きせかえへ もどる</button></div></section>`);
  const panel=app.querySelector('.coord704');const active=()=>panel.isConnected&&s===owner&&!!HMCoord704.decode(roomDraft638);
  const sync=()=>{const key=HMCoord704.decode(roomDraft638);if(!key)return;const image=panel.querySelector('.coordPreview638');image.src=HMCoord704.art(roomDraft638);panel.querySelector('.coordCaption704').textContent=[...key].map(c=>names[c]).join('・');for(const b of panel.querySelectorAll('[data-part704]'))b.setAttribute('aria-pressed',String(key[+b.dataset.part704]===b.dataset.color704));};
  for(const b of panel.querySelectorAll('[data-part704]'))b.onclick=()=>{if(!active())return;const v=HMCoord704.pick(roomDraft638,+b.dataset.part704,b.dataset.color704);if(v){roomDraft638=v;sync()}};
  panel.querySelector('[data-random704]').onclick=()=>{if(!active())return;const choices=HMCoord704.keys().filter(v=>v!==HMRoom638.read(roomDraft638));roomDraft638=choices[Math.floor(Math.random()*choices.length)];sync()};
  panel.querySelector('[data-old703]').onclick=()=>{if(active()){roomDraft638='ppp';roomCoordRender638()}};sync();
 };
 // Offer the new wardrobe directly, without removing the old eight color combinations.
 const wardrobe=roomWardrobe682;roomWardrobe682=function(){wardrobe();const btn=app.querySelector('.roomWardrobe682 button[onclick="roomCoordOpen638()"]');if(btn){btn.querySelector('strong').textContent='ふくを くみあわせる';btn.querySelector('small').textContent='3しょく・27コーデ';btn.querySelector('img').src='assets/room-shape704-plb.webp';btn.removeAttribute('onclick');const owner=s;btn.onclick=()=>{if(!btn.isConnected||s!==owner)return;roomCoordOpen638();if(!HMCoord704.decode(roomDraft638)){roomDraft638='shape-p';roomCoordRender638()}}}};
}
