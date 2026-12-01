"""Offline art intake: never writes into game assets. Requires Pillow."""
import argparse, itertools, json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw

def inspect(path):
    with Image.open(path) as im:
        im.load()
        if im.size != (1024,1536) or im.mode != 'RGBA':
            raise ValueError(f'{path.name}: expected 1024x1536 RGBA')
        a=im.getchannel('A'); bbox=a.getbbox(); hist=a.histogram()
        if not bbox or not hist[0] or not hist[255]:
            raise ValueError(f'{path.name}: missing transparent or opaque pixels')
        if bbox[0]==0 or bbox[1]==0 or bbox[2]==1024 or bbox[3]==1536:
            raise ValueError(f'{path.name}: artwork touches canvas edge')
        return im.copy(),dict(bbox=bbox,transparent=hist[0],opaque=hist[255],sha256=hashlib.sha256(path.read_bytes()).hexdigest())

def run(src,out):
    names=['part-base-595.png']+[f'part-{slot}-595-{color}.png' for slot in ('top','skirt','shoes') for color in ('pink','blue')]
    images={}; report={}; missing=[]
    for name in names:
        if not (src/name).is_file(): missing.append(name); continue
        images[name],report[name]=inspect(src/name)
    out.mkdir(parents=True,exist_ok=True)
    if not missing:
        sheet=Image.new('RGB',(1024,840),'#eeeeee'); draw=ImageDraw.Draw(sheet)
        for i,colors in enumerate(itertools.product(('pink','blue'),repeat=3)):
            im=images[names[0]].copy()
            for slot,color in zip(('top','skirt','shoes'),colors): im.alpha_composite(images[f'part-{slot}-595-{color}.png'])
            im.save(out/f'combo-{i+1}.png'); im.thumbnail((240,360)); x=(i%4)*256;y=(i//4)*420
            sheet.paste(im,(x+8,y+8),im);draw.text((x+8,y+380),'/'.join(colors),fill='black')
        sheet.save(out/'contact-sheet.png')
    result=dict(status='review_required' if not missing else 'missing',missing=missing,files=report,visual_approval=False)
    (out/'intake.json').write_text(json.dumps(result,indent=2));return result
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('output',type=Path);a=p.parse_args();print(json.dumps(run(a.source,a.output),indent=2))
