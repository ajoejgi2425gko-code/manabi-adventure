from pathlib import Path
import hashlib,json,numpy as np
from PIL import Image,ImageDraw
p=Path('/tmp/hm'); h=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
files=['engine/dev866.js','engine/parts626.js','engine/ui355.js','index.html','sw.js'];Path('/tmp/dev1221-before.json').write_text(json.dumps({f:h(p/f) for f in files}))
f=p/files[0];s=f.read_text();start=s.index(' const layers=')+len(' const layers=');end=s.rfind(';',start,s.index(' const catalog='));layers=json.loads(s[start:end]);report=[];new={};names=['alt-sailor-top12','alt-strap-shoes12'];colors={'blue':145,'purple':193}
for n in names:
 src=p/layers[n]['file'];im=Image.open(src).convert('RGBA');a=np.array(im);hsv=np.array(im.convert('RGB').convert('HSV'));H,S,V=hsv.transpose(2,0,1);mask=((H>=220)|(H<=4))&(S>=42)&(a[:,:,3]>0)
 for c,hue in colors.items():
  b=hsv.copy();b[:,:,0][mask]=hue;rgb=np.array(Image.fromarray(b,'HSV').convert('RGB'));o=a.copy();o[:,:,:3][mask]=rgb[mask];k=f'{n}-color1221-{c}';rel=f'assets/closet866/{k}.png';dest=p/rel;assert not dest.exists();Image.fromarray(o,'RGBA').save(dest,optimize=True);out=np.array(Image.open(dest).convert('RGBA'));assert np.array_equal(out[:,:,3],a[:,:,3]) and np.array_equal(out[~mask],a[~mask]);new[k]={**layers[n],'file':rel,'source':layers[n]['file'],'source_sha256':h(src),'sha256':h(dest)};report.append(dict(id=k,path=rel,sha256=h(dest),source=layers[n]['file'],source_sha256=h(src),pixels=int(mask.sum())))
layers.update(new);s=s[:start]+json.dumps(layers,ensure_ascii=False,separators=(',',':'))+s[end:]
for slot,base,n in [('top','sailor',names[0]),('shoe','strap',names[1])]:
 marker='  '+slot+':[';i=s.index(marker);j=s.index(']',i) if False else s.index('\n',i);line=s[i:j];assert line.endswith('],') if slot=='top' else line.endswith(']');suffix='],' if slot=='top' else ']';extra=[]
 for c,label in [('blue','みずいろ'),('purple','むらさき')]:
  k=n+'-color1221-'+c;v=dict(id=base+'-'+c,label=label+'の '+('セーラーブラウス' if slot=='top' else 'ストラップシューズ'),thumb=k)
  v.update(dict(body='fixed',over=[],waist=[],front=k,skirtFit='open') if slot=='top' else dict(legFit='tall',fit=dict(bare=k,pink=k)));extra.append(json.dumps(v,ensure_ascii=False,separators=(',',':')))
 s=s[:i]+line[:-len(suffix)]+','+','.join(extra)+suffix+s[j:]
f.write_text(s)
f=p/files[1];s=f.read_text();old=' change();if(save()!==false)return true;';assert s.count(old)==1;s=s.replace(old,' try{change();if(save()!==false)return true}catch(_){/* rollback even when storage or mutation throws */}');f.write_text(s)
f=p/files[2];s=f.read_text();old='function wearLook355(i){const a=looks355()[i];';assert s.count(old)==1;s=s.replace(old,'function wearLook355(i){if(!Number.isInteger(i)||i<0||i>2)return;const a=looks355()[i];');f.write_text(s)
for n in files[-2:]:
 f=p/n;s=f.read_text().replace('dev1220','dev1221');assert 'dev1221' in s
 if n=='sw.js':s=s.replace('const assetHashes = Object.freeze({','const assetHashes = Object.freeze({'+','.join(json.dumps(r['path'])+':'+json.dumps(r['sha256']) for r in report)+',',1)
 f.write_text(s)
Path('/tmp/colors1221.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
sheet=Image.new('RGB',(900,500),'#f5ecf3');d=ImageDraw.Draw(sheet)
for i,n in enumerate(names):
 for j,c in enumerate(['original',*colors]):
  path=p/(layers[n]['file'] if c=='original' else new[n+'-color1221-'+c]['file']);im=Image.open(path).convert('RGBA');im.thumbnail((280,210));sheet.paste(im,(j*300+(300-im.width)//2,i*250+5),im);d.text((j*300+12,i*250+224),n+' '+c,fill='#422b42')
sheet.save('/mnt/data/dev1221-clothes-colors.jpg',quality=95);print('generated',len(report),'assets')
