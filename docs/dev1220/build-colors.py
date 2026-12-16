from pathlib import Path
import numpy as np, json,hashlib
from PIL import Image,ImageDraw
p=Path('/tmp/hm');f=p/'engine/dev866.js';s=f.read_text();i=s.index(' const catalog=');start=s.index(' const layers=')+len(' const layers=');end=s.rfind(';',start,i);layers=json.loads(s[start:end]);new={};report=[];names=['skirt-cand859-fit-v07','skirt-waist-inner-mask11','restore-skirt','skirt-top-off-v05'];colors={'blue':145,'purple':193};h=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
for n in names:
 src=p/layers[n]['file'];im=Image.open(src).convert('RGBA');a=np.array(im);hsv=np.array(im.convert('RGB').convert('HSV'));H,S,V=hsv.transpose(2,0,1);mask=((H>=220)|(H<=4))&(S>=25)&(a[:,:,3]>0)
 for c,hue in colors.items():
  b=hsv.copy();b[:,:,0][mask]=hue;rgb=np.array(Image.fromarray(b,'HSV').convert('RGB'));o=a.copy();o[:,:,:3][mask]=rgb[mask];rel=f'assets/closet866/{n}-color1220-{c}.png';dest=p/rel;assert not dest.exists();Image.fromarray(o,'RGBA').save(dest,optimize=True);out=np.array(Image.open(dest).convert('RGBA'));assert np.array_equal(out[:,:,3],a[:,:,3]);assert np.array_equal(out[~mask],a[~mask]);k=f'{n}-color1220-{c}';new[k]={**layers[n],'file':rel,'source':layers[n]['file'],'source_sha256':h(src),'sha256':h(dest)};report.append({'id':k,'path':rel,'sha256':h(dest),'source':layers[n]['file'],'source_sha256':h(src),'pixels':int(mask.sum())})
layers.update(new);s=s[:start]+json.dumps(layers,ensure_ascii=False,separators=(',',':'))+s[end:];pos=s.index('],\n  leg:',s.index('  skirt:['));extra=[]
for c,label in [('blue','みずいろ'),('purple','むらさき')]:
 for id,base,open_,card in [('jewel','宝石リボンスカート',names[1],names[0]),('frill','ふんわりフリルスカート',names[3],names[2])]:
  extra.append({'id':id+'-'+c,'label':label+'の '+base,'thumb':card+'-color1220-'+c,'fit':{'open':open_+'-color1220-'+c,'cardigan':card+'-color1220-'+c}})
s=s[:pos]+','+','.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in extra)+s[pos:];f.write_text(s)
sw=p/'sw.js';s=sw.read_text();s=s.replace('const assetHashes = Object.freeze({','const assetHashes = Object.freeze({'+','.join(json.dumps(r['path'])+':'+json.dumps(r['sha256']) for r in report)+',',1);sw.write_text(s)
Path('/tmp/colors1220.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
sheet=Image.new('RGB',(900,840),'#f5ecf3');d=ImageDraw.Draw(sheet)
for i,n in enumerate(names):
 for j,c in enumerate(['original',*colors]):
  path=p/(layers[n]['file'] if c=='original' else new[n+'-color1220-'+c]['file']);im=Image.open(path).convert('RGBA');im.thumbnail((290,180));sheet.paste(im,(j*300+(300-im.width)//2,i*210+5),im);d.text((j*300+5,i*210+188),n+' '+c,fill='#422b42')
sheet.save('/mnt/data/dev1220-skirt-colors.jpg',quality=94)
print(len(report),'new layers',sum(r['pixels'] for r in report))
