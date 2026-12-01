from PIL import Image,ImageDraw
import numpy as np, colorsys,itertools
im=Image.open('assets/ch-ribbon-casual.webp').convert('RGBA'); a=np.array(im); rgb=a[:,:,:3]/255.; hsv=np.array(Image.fromarray(a[:,:,:3]).convert('HSV')).astype(float); h,s,v=hsv.transpose(2,0,1); pink=((h>220)|(h<5))&(s>22); # preserve gold, skin and hair
polys=[[(75,210),(115,190),(145,177),(252,177),(285,210),(321,273),(335,310),(300,325),(250,302),(205,270),(170,291),(115,324),(75,306),(65,275)],[(76,318),(115,290),(170,265),(205,270),(250,302),(300,325),(320,338),(305,365),(250,383),(145,383),(90,365)],[(115,447),(255,447),(260,599),(115,599)]]
masks=[]
for poly in polys:
 m=Image.new('1',im.size);ImageDraw.Draw(m).polygon([(round(x*1024/400),round(y*1536/600)) for x,y in poly],fill=1); masks.append(np.array(m)&pink)
# prevent overlap, top takes priority
masks[1]&=~masks[0]
for bits in itertools.product('pb',repeat=3):
 if bits==('p','p','p'):continue
 out=hsv.copy(); mask=np.logical_or.reduce([m if b=='b' else np.zeros_like(m) for m,b in zip(masks,bits)]);out[:,:,0][mask]=151;out[:,:,1][mask]*=.78
 result=Image.fromarray(out.astype('uint8'),'HSV').convert('RGB'); r=np.array(result); final=a.copy();final[:,:,:3][mask]=r[mask];Image.fromarray(final).save('assets/room-coord638-'+''.join(bits)+'.webp',lossless=True)
