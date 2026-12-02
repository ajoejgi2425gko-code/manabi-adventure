"""Reconstruct existing colour coordinates from independent exact RGBA patches.
This is not a new outfit shape, nor approval of PART-BASE-595.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np, itertools, json, hashlib
root=Path(__file__).resolve().parents[1]; out=root/'docs/AI美術制作部/合成試作701'; out.mkdir(exist_ok=True)
keys=[''.join(k) for k in itertools.product('pb',repeat=3)]
imgs={k:np.array(Image.open(root/'assets'/('ch-ribbon-casual.webp' if k=='ppp' else f'room-coord638-{k}.webp')).convert('RGBA')) for k in keys}
base=imgs['ppp']; ref=imgs['bbb']; masks=[]; report={'method':'RGBA pixel replacement on shared canvas; only existing colours, not shapes','slots':{},'combinations':{}}
for slot,key in zip(['top','skirt','shoes'],['pbb','bpb','bbp']):
    mask=np.any(ref!=imgs[key],axis=2)&(base[:,:,3]>0); masks.append(mask)
    # Transparent overlay for visual inspection, separate mask for exact replacement incl. partial-alpha edge.
    patch=np.zeros_like(base);patch[mask]=ref[mask]
    Image.fromarray(patch).save(out/f'{slot}-blue.png');Image.fromarray(mask.astype('uint8')*255).save(out/f'{slot}-mask.png')
    report['slots'][slot]={'pixels':int(mask.sum()),'bbox':Image.fromarray(mask.astype('uint8')).getbbox()}
Image.fromarray(base).save(out/'base-pink.png')
report['overlap']=[int((masks[i]&masks[j]).sum()) for i,j in [(0,1),(0,2),(1,2)]]
sheet=Image.new('RGB',(960,780),'#f4eaf4');d=ImageDraw.Draw(sheet)
for j,k in enumerate(keys):
    result=base.copy()
    for i,c in enumerate(k):
        if c=='b':result[masks[i]]=ref[masks[i]]
    diff=int((np.any(result!=imgs[k],axis=2)&(base[:,:,3]>0)).sum());assert diff==0,(k,diff)
    report['combinations'][k]={'visible_rgba_diff_pixels':diff,'alpha_diff_pixels':int((result[:,:,3]!=imgs[k][:,:,3]).sum())}
    im=Image.fromarray(result);im.thumbnail((220,350)); x=(j%4)*240+(240-im.width)//2;y=(j//4)*390+10;sheet.paste(im,(x,y),im);d.text((j%4*240+90,j//4*390+365),k,fill='#5b365a')
sheet.save(out/'combinations.jpg',quality=92);(out/'result.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False))
