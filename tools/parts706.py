"""Colour changes on approved dev638 artwork. No geometric transformation."""
from pathlib import Path
import itertools, json, hashlib
from PIL import Image,ImageDraw
import numpy as np
root=Path(__file__).resolve().parents[1]; out=root/'docs/AI美術制作部/dev706比較検証'; out.mkdir(exist_ok=True)
keys=[''.join(x) for x in itertools.product('pb',repeat=3)]
def path(k): return 'assets/ch-ribbon-casual.webp' if k=='ppp' else 'assets/room-coord638-'+k+'.webp'
imgs={k:np.array(Image.open(root/path(k)).convert('RGBA')) for k in keys}; base=imgs['ppp']; ref=imgs['bbb']; masks=[np.any(ref!=imgs[k],axis=2)&(base[:,:,3]>0) for k in ('pbb','bpb','bbp')]
assert all(not np.any(masks[i]&masks[j]) for i,j in [(0,1),(0,2),(1,2)])
assert all(np.array_equal(a[:,:,3],base[:,:,3]) for a in imgs.values())
hsv=np.array(Image.fromarray(ref[:,:,:3]).convert('HSV')); hsv[:,:,0]=((hsv[:,:,0].astype(int)+33)%256).astype('uint8'); hsv[:,:,1]=(hsv[:,:,1]*.90).astype('uint8'); purple=np.array(Image.fromarray(hsv,'HSV').convert('RGB'))
contact=Image.new('RGB',(6*185,5*280),'#f4edf4'); d=ImageDraw.Draw(contact); records=[]
for i,k in enumerate(map(''.join,itertools.product('pbl',repeat=3))):
 a=base.copy(); chosen=np.zeros(base.shape[:2],bool)
 for j,c in enumerate(k):
  m=masks[j]
  if c=='b':a[m]=ref[m]; chosen|=m
  if c=='l':a[m,:3]=purple[m]; chosen|=m
 assert np.array_equal(a[:,:,3],base[:,:,3]); assert np.array_equal(a[~chosen],base[~chosen]);
 if 'l' not in k:
  assert np.array_equal(a[base[:,:,3]>0],imgs[k][base[:,:,3]>0]); p=path(k)
 else:
  p=f'assets/room-coord706-{k}.webp'; Image.fromarray(a).save(root/p,lossless=True,method=4,exact=True)
 b=np.array(Image.open(root/p).convert('RGBA'));assert np.array_equal(a[b[:,:,3]>0],b[b[:,:,3]>0]);assert np.array_equal(b[:,:,3],base[:,:,3]);
 records.append({'key':k,'path':p,'sha256':hashlib.sha256((root/p).read_bytes()).hexdigest(),'alpha_diff':0,'outside_slots_visible_diff':0,'old_visible_diff':0 if 'l' not in k else None})
 im=Image.fromarray(b);im.thumbnail((175,253));x=i%6*185;y=i//6*280;contact.paste(im,(x+(185-im.width)//2,y+3),im);d.text((x+8,y+258),k,fill='black')
contact.save(out/'contact.jpg',quality=94); (out/'combinations.json').write_text(json.dumps(records,indent=2));print('27 verified; 8 unchanged originals; 19 new colour variants')
