from pathlib import Path
import hashlib,json,shutil
import numpy as np,cv2
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1]; sources=root.parent/'art'; out=root/'docs/AI美術制作部/dev703原画検証'; out.mkdir(exist_ok=True); raw=out/'original';raw.mkdir(exist_ok=True); crops=out/'candidates';crops.mkdir(exist_ok=True)
ps=sorted(sources.glob('*.png')); mapping={3094:16,3095:7,3096:8,3097:2,3098:5,3099:12,3100:14,3101:15,3102:13,3103:11,3104:6,3105:0,3106:3,3107:10,3108:9,3110:4,3111:1};sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
for n,i in mapping.items():shutil.copyfile(ps[i],raw/f'{n}.png')
(out/'sources.json').write_text(json.dumps([dict(number=n,filename=ps[i].name,sha256=sha(ps[i])) for n,i in mapping.items()],ensure_ascii=False,indent=2))
def clean(im,threshold=160):
 a=np.array(im.convert('RGBA')); al=a[:,:,3]; n,lab,stats,_=cv2.connectedComponentsWithStats((al>threshold).astype('uint8')); keep=np.zeros_like(al)
 for i in range(1,n):
  if stats[i,4]>=max(60,al.size*.0004):keep[lab==i]=255
 # retain antialiased edges no more than 2 pixels from high confidence foreground
 support=cv2.dilate(keep,np.ones((5,5),np.uint8)); a[:,:,3]=np.where(support,al,0); a[a[:,:,3]==0,:3]=0
 im=Image.fromarray(a); box=im.getbbox();return im.crop(box) if box else im,box
records=[]
# use individual row boundaries inferred from alpha connected components; Stella right contact rejected.
rows={3099:502,3100:497,3101:497,3102:497,3103:512,3104:None,3105:495}
for n in [3099,3100,3101,3102,3103,3104,3105]:
 im=Image.open(raw/f'{n}.png'); w,h=im.size; cols=4 if n==3104 else 3; ys=[0,365,694,h] if n==3104 else [0,rows[n],h]
 for j in range(len(ys)-1):
  for k in range(cols):
   i=j*cols+k+1; xs=([0,385,750,1050,w] if j==1 else [0,380,700,1080,w] if j==2 else [0,380,750,1080,w]) if n==3104 else [k*w//cols for k in range(cols+1)]; bounds=(xs[k],ys[j],xs[k+1],ys[j+1]); cell=im.crop(bounds); c,bb=clean(cell,200 if n==3104 else 160); status='review'; reason='';
   if n==3103:status='reject';reason='濃い背景が人物と一体、透過分離不可'
   if n==3101 and k==2:status='reject';reason='上下衣装の輪郭接触・切断'
   if n==3105:status='existing';reason='既存採用維持'
   if bb and (bb[0]==0 or bb[1]==0 or bb[2]==cell.width or bb[3]==cell.height) and status=='review':status='reject';reason='切出し境界接触'
   p=crops/f'{n}-{i:02}.webp'; c.save(p,lossless=True);records.append(dict(source=n,cell=i,bounds=bounds,bbox=bb,size=c.size,status=status,reason=reason,sha256=sha(p)))
# layer shape trial, align cropped sprites to measured base landmarks. Existing base clothing remains under overlays.
base=Image.open(raw/'3094.png'); b,bb=clean(base); fixed=Image.new('RGBA',base.size);fixed.alpha_composite(b,(bb[0],bb[1])); fixed.paste((0,0,0,0),(0,1268,1024,1536)); parts={}
for n in [3095,3096,3097,3098]:parts[n]=clean(Image.open(raw/f'{n}.png'))[0]
coords={3095:(235,480,570,340),3096:(235,480,570,340),3097:(325,760,410,251),3098:(389,1198,262,300)}
for n,box in coords.items():
 x,y,w,h=box; layer=Image.new('RGBA',base.size); layer.alpha_composite(parts[n].resize((w,h),Image.Resampling.LANCZOS),(x,y)); layer.save(out/f'layer-{n}.png')
for n in [3095,3096]:
 c=fixed.copy()
 for i in [3097,3098,n]:c.alpha_composite(Image.open(out/f'layer-{i}.png'))
 c.save(out/f'composite-{n}.png')
(out/'composition.json').write_text(json.dumps({'canvas':[1024,1536],'coords_xywh':coords,'base_sha256':sha(raw/'3094.png'),'status':'visual review pending'},indent=2))
(out/'cells.json').write_text(json.dumps(records,ensure_ascii=False,indent=2))
# contact with high contrast background, actual candidate crops
preview=Image.new('RGB',(1080,7*240),'#eee');d=ImageDraw.Draw(preview)
for r in records:
 n,i=r['source'],r['cell']; row=[3099,3100,3101,3102,3103,3104,3105].index(n); cols=12 if n==3104 else 6; width=1080//cols;x=(i-1)*width;y=row*240; im=Image.open(crops/f'{n}-{i:02}.webp'); im.thumbnail((width-10,210));preview.paste(im,(x+(width-im.width)//2,y+5),im);d.text((x+3,y+216),f'{n}-{i} {r["status"]}',fill='black')
preview.save(out/'contact.jpg')
p=Image.new('RGB',(768,600),'#ddd'); d=ImageDraw.Draw(p)
for i,n in enumerate([3095,3096]):
 im=Image.open(out/f'composite-{n}.png');im.thumbnail((380,580));p.paste(im,(i*384,0),im)
p.save(out/'composition.jpg')
