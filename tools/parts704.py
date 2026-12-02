"""Reproduce dev703 base and extend approved blue part palettes. No new original artwork."""
from pathlib import Path
import itertools, json, hashlib
import numpy as np, cv2
from PIL import Image, ImageDraw
root=Path(__file__).resolve().parents[1]; src=root/'docs/AI美術制作部/dev703原画検証'; out=root/'docs/AI美術制作部/dev704組合せ検証'; out.mkdir(exist_ok=True)
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
a=np.array(Image.open(src/'original/3094.png').convert('RGBA')); al=a[:,:,3]; n,lab,stats,_=cv2.connectedComponentsWithStats((al>160).astype('uint8')); keep=np.zeros_like(al)
for i in range(1,n):
 if stats[i,4]>=max(60,al.size*.0004):keep[lab==i]=255
support=cv2.dilate(keep,np.ones((5,5),np.uint8));a[:,:,3]=np.where(support,al,0);a[a[:,:,3]==0,:3]=0;a[1268:]=0
base=Image.fromarray(a); original={n:Image.open(src/f'layer-{n}.png').convert('RGBA') for n in [3095,3096,3097,3098]}
def recolor(im,target):
 rgba=np.array(im); hsv=cv2.cvtColor(rgba[:,:,:3],cv2.COLOR_RGB2HSV); h,s,v=cv2.split(hsv); hf=h.astype(float); sf=s.astype(float)
 # Only blue hues, preserve gold, pink, white and opacity; soften mask at boundaries.
 weight=np.clip((hf-86)/12,0,1)*np.clip((138-hf)/12,0,1)*np.clip((sf-15)/35,0,1)
 shift={'p':58,'l':26}[target]; new=hsv.copy();new[:,:,0]=np.mod(hf+shift,180).astype('uint8');new[:,:,1]=np.clip(sf*({'p':.86,'l':.75}[target]),0,255).astype('uint8');rgb=cv2.cvtColor(new,cv2.COLOR_HSV2RGB); rgba[:,:,:3]=np.rint(rgba[:,:,:3]*(1-weight[:,:,None])+rgb*weight[:,:,None]).astype('uint8');return Image.fromarray(rgba)
parts=[{'p':original[3095],'b':original[3096],'l':recolor(original[3096],'l')},{'b':original[3097],**{c:recolor(original[3097],c) for c in 'pl'}},{'b':original[3098],**{c:recolor(original[3098],c) for c in 'pl'}}]
for i,d in enumerate(parts):
 for c,im in d.items():
  if (i==0 and c=='l') or (i>0 and c!='b'):im.save(out/f'palette-{i}-{c}.png')
preview=Image.new('RGB',(6*185,5*280),'#f3f0f3'); draw=ImageDraw.Draw(preview); records=[]
for i,(t,sk,sh) in enumerate(itertools.product('pbl',repeat=3)):
 key=t+sk+sh;c=base.copy()
 for layer in (parts[1][sk],parts[2][sh],parts[0][t]):c.alpha_composite(layer)
 if key in ('pbb','bbb'):
  old=np.array(Image.open(src/f'composite-{3095 if t=="p" else 3096}.png'));assert np.array_equal(old,np.array(c));p=root/f'assets/room-shape703-{t}.webp'
 else:
  p=root/f'assets/room-shape704-{key}.webp';c.save(p,lossless=True,method=4);assert np.array_equal(np.array(Image.open(p))[:,:,3],np.array(c)[:,:,3])
 records.append(dict(key=key,path=str(p.relative_to(root)),sha256=sha(p),width=c.width,height=c.height))
 c.thumbnail((175,253)); x=i%6*185;y=i//6*280;preview.paste(c,(x+(185-c.width)//2,y+3),c);draw.text((x+8,y+258),key,fill='black')
preview.save(out/'contact.jpg',quality=90);(out/'combinations.json').write_text(json.dumps(records,ensure_ascii=False,indent=2))
