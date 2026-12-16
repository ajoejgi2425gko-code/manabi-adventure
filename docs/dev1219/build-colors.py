from pathlib import Path
import hashlib,json,zipfile,numpy as np
from PIL import Image,ImageDraw
p=Path('/tmp/hm');h=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
base=Path('/mnt/data/heart-mineral-dev1217-to-dev1218-delta.zip');m=json.loads(zipfile.ZipFile(base).read('delta-manifest.json'))
for x in m['changed']+m['added']:assert h(p/x['path'])==x.get('after_sha256',x.get('sha256')),x['path']
assert sum(f.is_file() for f in p.rglob('*'))==m['target_tree_file_count']
paths=['engine/dev774.js','engine/ui355.js','index.html','sw.js'];before={f:h(p/f) for f in paths};Path('/tmp/dev1219-before.json').write_text(json.dumps(before))
colors={'pink':238,'blue':145,'purple':193,'green':108};report=[];new={}
for key in ['star','lantern']:
 src=p/f'assets/accessory-{key}.webp';im=Image.open(src).convert('RGBA');orig=np.array(im);hsv=np.array(im.convert('RGB').convert('HSV'));H,S,V=hsv.transpose(2,0,1);Y,X=np.indices(H.shape)
 # star: gem/ribbon cool or magenta only; lantern: below flame, ribbon/heart only, not pendant flame.
 mask=(((H>=115)&(H<=250)&(S>=48)) if key=='star' else (((H>=225)|(H<=5))&(S>=65)&(Y>=294)&(Y<=462)&((X<244)|(X>316)|(Y<365))))&(orig[:,:,3]>0)
 assert mask.sum()>1000
 for name,target in colors.items():
  arr=hsv.copy();arr[:,:,0][mask]=target;rgb=np.array(Image.fromarray(arr,'HSV').convert('RGB'));out=orig.copy();out[:,:,:3][mask]=rgb[mask];rel=f'assets/accessory-{key}-color1218-{name}.webp';f=p/rel;assert not f.exists();Image.fromarray(out,'RGBA').save(f,lossless=True,exact=True);check=np.array(Image.open(f).convert('RGBA'));assert np.array_equal(check[:,:,3],orig[:,:,3]);assert np.array_equal(check[~mask],orig[~mask]);new[rel]=h(f);report.append([key,name,int(mask.sum()),int((orig[:,:,3]>0).sum()),rel,new[rel]])
Path('/tmp/colors1219.json').write_text(json.dumps(report))
# contact sheet from exact game assets
sheet=Image.new('RGB',(1100,470),'#f2e8ef');draw=ImageDraw.Draw(sheet)
for row,key in enumerate(['star','lantern']):
 for col,c in enumerate(['original',*colors]):
  im=Image.open(p/(f'assets/accessory-{key}.webp' if c=='original' else f'assets/accessory-{key}-color1218-{c}.webp')).convert('RGBA');im.thumbnail((205,205));sheet.paste(im,(col*220+7,row*235+5),im);draw.text((col*220+10,row*235+212),key+' / '+c,fill='#422f43')
sheet.save('/tmp/qa1219.jpg',quality=94)
f=p/'engine/dev774.js';s=f.read_text();assert "colorKeys1218=['pond','dream','tree']" in s;s=s.replace("colorKeys1218=['pond','dream','tree']","colorKeys1218=['pond','dream','tree','star','lantern']");f.write_text(s)
f=p/'engine/ui355.js';s=f.read_text();s='''// dev1219: favourite colour snapshots use stable accessory keys. Old slots without a snapshot preserve current colours.
const lookColorKeys1219=['pond','dream','tree','star','lantern'];
const lookColorValues1219=['original','pink','blue','purple','green'];
function lookColorSnapshot1219(){return Object.fromEntries(jewels517().filter(k=>lookColorKeys1219.includes(k)).map(k=>[k,lookColorValues1219.includes(s.hmJewelColors1218?.ribbon?.[k])?s.hmJewelColors1218.ribbon[k]:'original']))}
function restoreLookColors1219(i){const snapshot=s.hmLookColors1219?.[i];if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))return;const next={...s.hmJewelColors1218?.ribbon};for(const k of jewels517()){if(lookColorKeys1219.includes(k)&&Object.hasOwn(snapshot,k)&&lookColorValues1219.includes(snapshot[k]))next[k]=snapshot[k]}s.hmJewelColors1218={...s.hmJewelColors1218,ribbon:next}}
'''+s
s=s.replace('["hmLooks355","hmLookJewels517","hmLookLayout520"]','["hmLooks355","hmLookJewels517","hmLookLayout520","hmLookColors1219"]',1)
s=s.replace('s.hmLookJewels517={...s.hmLookJewels517,[i]:jewels517()};','s.hmLookJewels517={...s.hmLookJewels517,[i]:jewels517()};s.hmLookColors1219={...s.hmLookColors1219,[i]:lookColorSnapshot1219()};',1)
s=s.replace('"hmJewelPositions506","hmJewelScale517"]','"hmJewelPositions506","hmJewelScale517","hmJewelColors1218"]',1)
s=s.replace('const layout=s.hmLookLayout520?.[i];','restoreLookColors1219(i);const layout=s.hmLookLayout520?.[i];',1)
s=s.replace('["hmLooks355","hmLookLayout520","hmLookJewels517"]','["hmLooks355","hmLookLayout520","hmLookJewels517","hmLookColors1219"]',1)
s=s.replace('delete s.hmLookJewels517?.[i];','delete s.hmLookJewels517?.[i];delete s.hmLookColors1219?.[i];',1)
s=s.replace('いまの 服と かざりを 3つまで のこせるよ。','いまの 服と かざり（いろも）を 3つまで のこせるよ。');f.write_text(s)
f=p/'index.html';f.write_text(f.read_text().replace('dev1218','dev1219'))
f=p/'sw.js';s=f.read_text().replace('dev1218','dev1219');assert 'const assetHashes = Object.freeze({' in s;s=s.replace('const assetHashes = Object.freeze({','const assetHashes = Object.freeze({'+','.join(json.dumps(k)+':'+json.dumps(v) for k,v in new.items())+',',1);f.write_text(s)
print('base',m['target_tree_file_count'],'new',len(new))
