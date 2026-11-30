from PIL import Image
import numpy as np
from scipy.ndimage import binary_fill_holes, label, binary_dilation
from pathlib import Path
root=Path(__file__).resolve().parents[1]; out=root/'docs/v454-room-test';out.mkdir(exist_ok=True)
im=Image.open(root/'docs/v453-originals/room-sheet.webp').convert('RGBA')
preview=Image.new('RGB',(900,600),'#30243f')
for i,(name,box) in enumerate([('lamp',(0,0,639,603)),('crown',(639,0,1278,603)),('music',(0,603,639,1230))]):
 a=np.array(im.crop(box)); rgb=a[:,:,:3].astype(float); sat=rgb.max(2)-rgb.min(2); mask=(sat>24)&(a[:,:,3]>100); labs,n=label(mask); counts=np.bincount(labs.ravel());counts[0]=0; mask=np.isin(labs,np.where(counts>35)[0]);mask=binary_fill_holes(mask);mask=binary_dilation(mask,iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0); p=Image.fromarray(a);p=p.crop(p.getbbox());p.save(out/f'{name}.png'); print(name,p.size,'transparent',np.sum(np.array(p)[:,:,3]==0));p.thumbnail((280,280));preview.paste(p,(i*300+(300-p.width)//2,10),p);preview.paste('#f6e9f1',(i*300,300,(i+1)*300,600));preview.paste(p,(i*300+(300-p.width)//2,310),p)
preview.save(out/'comparison.png')
