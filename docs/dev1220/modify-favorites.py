from pathlib import Path
import hashlib,json,zipfile
p=Path('/tmp/hm');h=lambda f:hashlib.sha256(f.read_bytes()).hexdigest();base=Path('/mnt/data/heart-mineral-dev1218-to-dev1219-delta.zip');m=json.loads(zipfile.ZipFile(base).read('delta-manifest.json'))
for x in m['changed']+m['added']:assert h(p/x['path'])==x.get('after_sha256',x.get('sha256')),x['path']
assert sum(f.is_file() for f in p.rglob('*'))==m['target_tree_file_count']
paths=['engine/ui355.js','engine/dev705.js','engine/dev866.js','index.html','sw.js'];Path('/tmp/dev1220-before.json').write_text(json.dumps({f:h(p/f) for f in paths}))
f=p/'engine/ui355.js';s=f.read_text();s='''// dev1220: save custom outfits using validated stable IDs, never temporary canvas URLs.
function customLook1220(raw){if(!raw||typeof raw!=="object")return null;if(raw.kind==="parts"&&raw.parts&&HMCloset866.slots.every(k=>HMCloset866.catalog[k].some(x=>x.id===raw.parts[k])))return {kind:"parts",parts:HMCloset866.read(raw.parts)};if(raw.kind==="dress"&&HMDress644.read(s.hmDressOwned644).includes(raw.id))return {kind:"dress",id:raw.id};if(raw.kind==="coord"&&HMCoord706.decode(raw.code))return {kind:"coord",code:HMCoord706.decode(raw.code)};return null}
function currentCustomLook1220(){if(s.hmCloset866?.active)return customLook1220({kind:"parts",parts:HMCloset866.read(s.hmCloset866.parts)});return customLook1220({kind:"dress",id:s.hmDressActive644})||customLook1220({kind:"coord",code:s.hmRoomCoord638})}
function restoreCustomLook1220(i){const v=customLook1220(s.hmLookCustom1220?.[i]);if(s.hmCloset866)s.hmCloset866={...s.hmCloset866,active:false};if(v?.kind==="parts")s.hmCloset866={parts:v.parts,active:true};if(v?.kind==="dress")s.hmDressActive644=v.id;if(v?.kind==="coord")s.hmRoomCoord638=HMCoord704.encode(v.code)}
function lookTitle1220(a,i){const v=customLook1220(s.hmLookCustom1220?.[i]);return v?.kind==="parts"?"パーツコーデ":v?.kind==="dress"?HMDress644.items.find(d=>d.id===v.id).name:v?.kind==="coord"?"いろコーデ":names240[a.outfit]}
function lookArt1220(a,i){const v=customLook1220(s.hmLookCustom1220?.[i]);return v?.kind==="dress"?HMDress644.items.find(d=>d.id===v.id).art:v?.kind==="coord"?HMCoord706.art(v.code):sprites240[a.outfit]}
''' +s
s=s.replace('"hmLookColors1219"],()=>{const a=looks355();a[i]={','"hmLookColors1219","hmLookCustom1220"],()=>{const a=looks355();a[i]={',1)
s=s.replace('s.hmLooks355=a;s.hmLookJewels517=', 's.hmLooks355=a;s.hmLookCustom1220={...s.hmLookCustom1220,[i]:currentCustomLook1220()};s.hmLookJewels517=',1)
s=s.replace('"hmJewelColors1218"],()=>{delete s.hmRoomCoord638','"hmJewelColors1218","hmCloset866"],()=>{delete s.hmRoomCoord638',1)
s=s.replace('s.outfit240=a.outfit;s.hmAccessory312','s.outfit240=a.outfit;restoreCustomLook1220(i);s.hmAccessory312',1)
s=s.replace('"hmLookColors1219"],()=>{const a=looks355();a[i]=null','"hmLookColors1219","hmLookCustom1220"],()=>{const a=looks355();a[i]=null',1)
s=s.replace('delete s.hmLookColors1219?.[i];','delete s.hmLookColors1219?.[i];delete s.hmLookCustom1220?.[i];',1)
s=s.replace('<img src="${sprites240[a.outfit]}" alt="">','<img data-look-thumb1220="${i}" src="${lookArt1220(a,i)}" alt="">').replace('${names240[a.outfit]}${a.accessory?', '${lookTitle1220(a,i)}${a.accessory?')
s=s.replace(".join('')}</section>`)};", ".join('')}</section>`);for(const im of app.querySelectorAll('[data-look-thumb1220]')){const v=customLook1220(s.hmLookCustom1220?.[im.dataset.lookThumb1220]);if(v?.kind!=='parts')continue;const owner=s;HMCloset866.compose(document.createElement('canvas'),v.parts).then(c=>{if(im.isConnected&&s===owner){im.src=c.toDataURL('image/png')}}).catch(()=>{if(im.isConnected){im.removeAttribute('src');im.alt='パーツコーデ'}})}};")
f.write_text(s)
f=p/'engine/dev705.js';s=f.read_text();start=s.index('if(selected){const looks=');end=s.index('const ball=',start);s=s[:start]+'if(selected){'+s[end:];f.write_text(s)
f=p/'engine/dev866.js';s=f.read_text().replace('if(!active()||!keys.some(k=>legacyKeys.includes(k)))','if(!active()||keys.includes(field)||!keys.some(k=>legacyKeys.includes(k)))');s=s.replace('   for(const b of scene.querySelectorAll(\'button[onclick^="saveLook355"]\')){b.disabled=true;b.textContent=\'いつもの ドレスで のこす\'}\n','');f.write_text(s)
for n in ['index.html','sw.js']:
 f=p/n;f.write_text(f.read_text().replace('dev1219','dev1220'))
print('base verified',m['target_tree_file_count'])
