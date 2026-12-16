from pathlib import Path
import json,hashlib,numpy as np
from PIL import Image
p=Path('/tmp/hm');h=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
base=Path('/mnt/data/heart-mineral-dev1216-to-dev1217-delta.zip');import zipfile
m=json.loads(zipfile.ZipFile(base).read('delta-manifest.json'))
for x in m['changed']+m['added']:assert h(p/x['path'])==x.get('after_sha256',x.get('sha256')),x['path']
assert sum(f.is_file() for f in p.rglob('*'))==m['target_tree_file_count']
paths=['engine/dev774.js','engine/dev755.js','engine/ui774.css','index.html','sw.js']; before={f:h(p/f) for f in paths};Path('/tmp/dev1218-before.json').write_text(json.dumps(before))
# Change only strongly chromatic blue/violet/pink pixels; protect gold, pale highlights and green foliage.
colors={'pink':238,'blue':145,'purple':193,'green':108} # PIL hue 0..255
ranges={'pond':(115,180),'dream':(170,218),'tree':(218,254)}
report=[];new={}
for key,(lo,hi) in ranges.items():
 src=p/f'assets/accessory-{key}.webp';im=Image.open(src).convert('RGBA');orig=np.array(im);hsv=np.array(im.convert('RGB').convert('HSV'));H,S,V=hsv.transpose(2,0,1);mask=(H>=lo)&(H<=hi)&(S>=45)&(orig[:,:,3]>0)
 # Preserve original brightness and saturation, use a small hue spread rather than flat fill.
 for name,target in colors.items():
  arr=hsv.copy();arr[:,:,0][mask]=((target+(H[mask].astype(int)-(lo+hi)//2)*.35).round().astype(int)%256).astype('uint8');rgb=np.array(Image.fromarray(arr,'HSV').convert('RGB'));out=orig.copy();out[:,:,:3][mask]=rgb[mask];rel=f'assets/accessory-{key}-color1218-{name}.webp';f=p/rel;assert not f.exists();Image.fromarray(out,'RGBA').save(f,lossless=True,exact=True);check=np.array(Image.open(f).convert('RGBA'));assert np.array_equal(check[:,:,3],orig[:,:,3]);assert np.array_equal(check[~mask],orig[~mask]);new[rel]=h(f);report.append([key,name,int(mask.sum()),int((orig[:,:,3]>0).sum()),rel,new[rel]])
Path('/tmp/colors1218.json').write_text(json.dumps(report))
f=p/'engine/dev774.js';s=f.read_text();s=s.replace(" function items(f)",""" const colorKeys1218=['pond','dream','tree'],colorOptions1218=[['original','もとの色','#ffffff'],['pink','ピンク','#ed80b0'],['blue','みずいろ','#67b9ee'],['purple','むらさき','#ae83e8'],['green','みどり','#72cf9a']];
 function color1218(f,k){const v=s.hmJewelColors1218?.[f]?.[k];return colorKeys1218.includes(k)&&colorOptions1218.some(a=>a[0]===v)?v:'original'}
 function art1218(f,k){const c=color1218(f,k);return c==='original'?jewelry313(k):`<img class="jewelArt527" src="assets/accessory-${k}-color1218-${c}.webp" alt="" style="display:block;width:100%;height:auto;pointer-events:none">`}
 function colorSet1218(f,k,c){if(!colorKeys1218.includes(k)||!colorOptions1218.some(a=>a[0]===c)||!enabled(f,k)||!active(f,k))return false;return commit821({hmJewelColors1218:{...s.hmJewelColors1218,[f]:{...s.hmJewelColors1218?.[f],[k]:c}}})}
 function items(f)""")
s=s.replace('art.innerHTML=jewelry313(k)','art.innerHTML=art1218(f,k)').replace('j.innerHTML=jewelry313(k)','j.innerHTML=art1218(f,k)').replace(':jewelry313(k);position(j,v,side)',':art1218(f,k);position(j,v,side)')
s=s.replace('help.append(title,adjust);','''help.append(title,adjust);
   if(!q.side&&colorKeys1218.includes(q.k)){const colors=E('div','jewelColors1218'),label=E('strong','','かざりの いろ');colors.setAttribute('role','group');colors.setAttribute('aria-label','かざりの いろ');colors.append(label);for(const [c,n,hex] of colorOptions1218){const b=E('button','secondary',n);b.type='button';b.dataset.color1218=c;b.setAttribute('aria-pressed',String(color1218(f,q.k)===c));const dot=E('span','jewelColorDot1218');dot.style.backgroundColor=hex;dot.setAttribute('aria-hidden','true');b.prepend(dot);b.onclick=()=>{if(owner!==s||!help.isConnected||!colorSet1218(f,q.k,c))return;const node=wrap.querySelector(`[data-edit774="${q.k}:"]`);if(node)node.innerHTML=art1218(f,q.k);const thumb=grid.querySelector(`[data-jewel-card774="${q.k}"] .jewelThumb774`);if(thumb)thumb.innerHTML=art1218(f,q.k);for(const x of colors.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x.dataset.color1218===c))};colors.append(b)}help.append(colors)}''')
s=s.replace('window.HMWardrobe774={preview','window.HMWardrobe774={art:art1218,preview');f.write_text(s)
f=p/'engine/dev755.js';s=f.read_text();assert s.count('j.innerHTML=jewelry313(k)')==1;f.write_text(s.replace('j.innerHTML=jewelry313(k)','j.innerHTML=window.HMWardrobe774?.art(f,k)??jewelry313(k)'))
f=p/'engine/ui774.css';f.write_text(f.read_text()+'''\n/* dev1218: accessible named swatches, no extra modal */\n.jewelColors1218{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.jewelColors1218 strong{flex-basis:100%}.jewelColors1218 button{display:inline-flex;align-items:center;gap:5px;min-height:44px;padding:6px 9px}.jewelColorDot1218{width:19px;height:19px;border:1px solid #9b7791;border-radius:50%;flex:none}.jewelColors1218 button[aria-pressed=true]{outline:2px solid #986397;outline-offset:-2px;font-weight:bold}\n''')
f=p/'index.html';f.write_text(f.read_text().replace('dev1217','dev1218'))
f=p/'sw.js';s=f.read_text().replace('dev1217','dev1218');s=s.replace('const assetHashes = Object.freeze({','const assetHashes = Object.freeze({'+','.join(json.dumps(k)+':'+json.dumps(v) for k,v in new.items())+',',1);f.write_text(s)
print('verified base',m['target_tree_file_count'],'generated',len(new), 'protected pixels verified')
