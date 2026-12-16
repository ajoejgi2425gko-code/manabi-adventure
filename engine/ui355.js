// dev1220: save custom outfits using validated stable IDs, never temporary canvas URLs.
function customLook1220(raw){if(!raw||typeof raw!=="object")return null;if(raw.kind==="parts"&&raw.parts&&HMCloset866.slots.every(k=>HMCloset866.catalog[k].some(x=>x.id===raw.parts[k])))return {kind:"parts",parts:HMCloset866.read(raw.parts)};if(raw.kind==="dress"&&HMDress644.read(s.hmDressOwned644).includes(raw.id))return {kind:"dress",id:raw.id};if(raw.kind==="coord"&&HMCoord706.decode(raw.code))return {kind:"coord",code:HMCoord706.decode(raw.code)};return null}
function currentCustomLook1220(){if(s.hmCloset866?.active)return customLook1220({kind:"parts",parts:HMCloset866.read(s.hmCloset866.parts)});return customLook1220({kind:"dress",id:s.hmDressActive644})||customLook1220({kind:"coord",code:s.hmRoomCoord638})}
function restoreCustomLook1220(i){const v=customLook1220(s.hmLookCustom1220?.[i]);if(s.hmCloset866)s.hmCloset866={...s.hmCloset866,active:false};if(v?.kind==="parts")s.hmCloset866={parts:v.parts,active:true};if(v?.kind==="dress")s.hmDressActive644=v.id;if(v?.kind==="coord")s.hmRoomCoord638=HMCoord704.encode(v.code)}
function lookTitle1220(a,i){const v=customLook1220(s.hmLookCustom1220?.[i]);return v?.kind==="parts"?"パーツコーデ":v?.kind==="dress"?HMDress644.items.find(d=>d.id===v.id).name:v?.kind==="coord"?"いろコーデ":names240[a.outfit]}
function lookArt1220(a,i){const v=customLook1220(s.hmLookCustom1220?.[i]);return v?.kind==="dress"?HMDress644.items.find(d=>d.id===v.id).art:v?.kind==="coord"?HMCoord706.art(v.code):sprites240[a.outfit]}
// dev1219: favourite colour snapshots use stable accessory keys. Old slots without a snapshot preserve current colours.
const lookColorKeys1219=['pond','dream','tree','star','lantern'];
const lookColorValues1219=['original','pink','blue','purple','green'];
function lookColorSnapshot1219(){return Object.fromEntries(jewels517().filter(k=>lookColorKeys1219.includes(k)).map(k=>[k,lookColorValues1219.includes(s.hmJewelColors1218?.ribbon?.[k])?s.hmJewelColors1218.ribbon[k]:'original']))}
function restoreLookColors1219(i){const snapshot=s.hmLookColors1219?.[i];if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))return;const next={...s.hmJewelColors1218?.ribbon};for(const k of jewels517()){if(lookColorKeys1219.includes(k)&&Object.hasOwn(snapshot,k)&&lookColorValues1219.includes(snapshot[k]))next[k]=snapshot[k]}s.hmJewelColors1218={...s.hmJewelColors1218,ribbon:next}}
// dev1227: favorites retain both earrings and their independent position/scale.
function restoreLookEars1227(layout,o){
 const v=layout?.ears;if(!v||typeof v.active!=='boolean')return;
 const valid=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);
 if(!valid(v.left)||!valid(v.right))return;
 const clean=a=>[Math.max(0,Math.min(100,a[0])),Math.max(0,Math.min(100,a[1])),Math.max(.5,Math.min(2,a[2]))];
 s.hmEarActive774=v.active;
 const prev=s.hmEarPositions774?.ribbon||{};
 s.hmEarPositions774={...s.hmEarPositions774,ribbon:{...prev,[o]:{...prev[o],left:clean(v.left),right:clean(v.right)}}};
}
function lookDetails1227(a,i){
 const v=customLook1220(s.hmLookCustom1220?.[i]);
 const details=[];
 if(v?.kind==='parts')for(const k of ['top','skirt','shoe']){const item=HMCloset866.catalog[k].find(x=>x.id===v.parts[k]);if(item)details.push(item.label)}
 else if(v?.kind==='coord'){const names={p:'ピンク',b:'みずいろ',l:'むらさき'};for(const [j,part] of ['トップス','スカート','くつ'].entries())details.push(part+'：'+names[v.code[j]])}
 else if(!v){
  const labels={original:'もとの色',pink:'ピンク',blue:'みずいろ',purple:'むらさき',green:'みどり'};
  const owned=HMRewards310.owned(hmState()),keys=Array.isArray(s.hmLookJewels517?.[i])?s.hmLookJewels517[i]:[a.accessory];
  for(const k of [...new Set(keys)])if(HMAccessory312.read(k,owned)){
   const c=s.hmLookColors1219?.[i]?.[k];
   details.push(HMAccessory312.items[k].name+(lookColorKeys1219.includes(k)&&lookColorValues1219.includes(c)?'（'+labels[c]+'）':''));
  }
  if(s.hmLookLayout520?.[i]?.ears?.active===true)details.push(friendJewelName703('a703-3'));
 }
 return details.join('・');
}
function looks355(){return HMLook355.read(s.hmLooks355,dressOwned314()?5:4,HMRewards310.owned(hmState()))}
function saveLook355(i){if(!Number.isInteger(i)||i<0||i>2)return;if(!wardrobeCommit815(["hmLooks355","hmLookJewels517","hmLookLayout520","hmLookColors1219","hmLookCustom1220"],()=>{const a=looks355();a[i]={outfit:outfit240(),accessory:hmAccessoryState312()};s.hmLooks355=a;s.hmLookCustom1220={...s.hmLookCustom1220,[i]:currentCustomLook1220()};s.hmLookJewels517={...s.hmLookJewels517,[i]:jewels517()};s.hmLookColors1219={...s.hmLookColors1219,[i]:lookColorSnapshot1219()};const o=outfit240();s.hmLookLayout520={...s.hmLookLayout520,[i]:{order:[...jewelOrder531(o)],positions:Object.fromEntries(jewels517().map(k=>[k,[...jewelPosition506(o,k)]])),scales:Object.fromEntries(jewels517().map(k=>[k,jewelScale517(o,k)])),ears:HMWardrobe774.earSnapshot()}};}))return;playRoom()}
function wearLook355(i){if(!Number.isInteger(i)||i<0||i>2)return;const a=looks355()[i];if(!a)return;if(!wardrobeCommit815(["hmRoomCoord638","hmDressActive644","outfit240","hmAccessory312","hmJewels517","hmJewelOrder531","hmJewelPositions506","hmJewelScale517","hmJewelColors1218","hmCloset866","hmEarActive774","hmEarPositions774"],()=>{delete s.hmRoomCoord638;delete s.hmDressActive644;s.outfit240=a.outfit;restoreCustomLook1220(i);s.hmAccessory312=a.accessory;s.hmJewels517=Array.isArray(s.hmLookJewels517?.[i])?s.hmLookJewels517[i]:[a.accessory].filter(Boolean);restoreLookColors1219(i);const layout=s.hmLookLayout520?.[i];if(layout){const o=a.outfit;restoreLookEars1227(layout,o);if(Array.isArray(layout.order))s.hmJewelOrder531={...s.hmJewelOrder531,[o]:layout.order.filter(k=>jewels517().includes(k))};for(const k of jewels517()){const v=layout.positions?.[k],z=layout.scales?.[k];if(Array.isArray(v)&&v.length===2&&v.every(Number.isFinite))s.hmJewelPositions506={...s.hmJewelPositions506,[o]:{...s.hmJewelPositions506?.[o],[k]:v.map(n=>Math.max(0,Math.min(100,n)))}};if(Number.isFinite(z))s.hmJewelScale517={...s.hmJewelScale517,[o]:{...s.hmJewelScale517?.[o],[k]:Math.max(.5,Math.min(2,z))}}}}}))return;playRoom()}
function clearLook355(i){if(!Number.isInteger(i)||i<0||i>2)return;if(!wardrobeCommit815(["hmLooks355","hmLookLayout520","hmLookJewels517","hmLookColors1219","hmLookCustom1220"],()=>{const a=looks355();a[i]=null;s.hmLooks355=a;delete s.hmLookLayout520?.[i];delete s.hmLookJewels517?.[i];delete s.hmLookColors1219?.[i];delete s.hmLookCustom1220?.[i];}))return;playRoom()}
const closet355=playRoom;playRoom=function(){closet355();const p=app.querySelector('.wardrobe284 .dressGrid284');if(!p)return;p.insertAdjacentHTML('afterend',`<section class="looks355"><h3>おきにいりの コーデ</h3><p>いまの 服と かざり（いろも）を 3つまで のこせるよ。</p>${looks355().map((a,i)=>`<div class="look355">${a?`<img data-look-thumb1220="${i}" src="${lookArt1220(a,i)}" alt=""><div><strong>コーデ ${i+1}</strong><small>${lookTitle1220(a,i)}${lookDetails1227(a,i)?'・'+lookDetails1227(a,i):''}</small><button onclick="wearLook355(${i})">きがえる</button><button class="secondary" onclick="saveLook355(${i})">いまの服で こうしん</button><button class="secondary" onclick="clearLook355(${i})">けす</button></div>`:`<div><strong>コーデ ${i+1}</strong><button onclick="saveLook355(${i})">いまの服を のこす</button></div>`}</div>`).join('')}</section>`);for(const im of app.querySelectorAll('[data-look-thumb1220]')){const v=customLook1220(s.hmLookCustom1220?.[im.dataset.lookThumb1220]);if(v?.kind!=='parts')continue;const owner=s;HMCloset866.compose(document.createElement('canvas'),v.parts).then(c=>{if(im.isConnected&&s===owner){im.src=c.toDataURL('image/png')}}).catch(()=>{if(im.isConnected){im.removeAttribute('src');im.alt='パーツコーデ'}})}};
