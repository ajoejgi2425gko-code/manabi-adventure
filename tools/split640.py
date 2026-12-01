"""Split approved-layout candidate sheets; never publish directly to assets."""
import argparse, hashlib, json
from pathlib import Path
from PIL import Image
LAYOUT={'dress':(3,2),'furn':(3,2),'wall':(4,2),'floor':(4,2)}
def split(source, kind, output):
    source,output=Path(source),Path(output)
    cols,rows=LAYOUT[kind]
    im=Image.open(source).convert('RGBA'); w,h=im.size
    if w//cols<128 or h//rows<128: raise ValueError('cell resolution too low')
    output.mkdir(parents=True,exist_ok=False)
    records=[]
    for i in range(cols*rows):
        x,y=i%cols,i//cols
        cell=im.crop((x*w//cols,y*h//rows,(x+1)*w//cols,(y+1)*h//rows))
        alpha=cell.getchannel('A'); bbox=alpha.getbbox(); flags=[]
        if not bbox: flags.append('empty')
        if kind in ('dress','furn'):
            if alpha.getextrema()[0]==255: flags.append('opaque-background')
            if bbox and (bbox[0]==0 or bbox[1]==0 or bbox[2]==cell.width or bbox[3]==cell.height): flags.append('touches-cell-edge')
        name=f'{kind}-{i+1:02}.webp'; path=output/name
        cell.save(path,lossless=True)
        records.append(dict(file=name,size=cell.size,bbox=bbox,flags=flags,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),status='pending-visual-review'))
    report=dict(source_sha256=hashlib.sha256(source.read_bytes()).hexdigest(),kind=kind,cells=records)
    (output/'review.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    return report
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('kind',choices=LAYOUT);p.add_argument('output');a=p.parse_args();split(a.source,a.kind,a.output)
