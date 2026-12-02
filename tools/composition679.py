from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json
from sys import path
path.insert(0,'tools');from mask665 import inspect
D=Path('docs/AI美術制作部');R=D/'参照原画';o=D/'合成試作679';o.mkdir(exist_ok=True)
# Actual material: preserve source head, overlay existing full-body clothing cut on different pose. This is diagnostic, not a new asset.
base=Image.open(R/'flora677.png').convert('RGBA'); donor=Image.open('assets/flora663-1.webp').convert('RGBA');donor=donor.crop(donor.getchannel('A').getbbox());scale=min(944/donor.width,1416/donor.height);donor=donor.resize((round(donor.width*scale),round(donor.height*scale)),Image.Resampling.LANCZOS);layer=Image.new('RGBA',base.size);layer.paste(donor,((1024-donor.width)//2,1456-donor.height));mask=Image.new('L',base.size);ImageDraw.Draw(mask).rectangle((0,480,1023,1535),fill=255);layer.putalpha(Image.fromarray(np.minimum(np.asarray(layer.getchannel('A')),np.asarray(mask)))); composite=Image.alpha_composite(base,layer);base.save(o/'base.png');layer.save(o/'donor-layer.png');mask.save(o/'mask.png');composite.save(o/'composite.png');report=inspect(o/'base.png',o/'composite.png',o/'mask.png');report.update(decision='不採用・別ポーズの全身素材からは旧衣装・髪・手の露出を防げないため、専用レイヤーが必要',donor='assets/flora663-1.webp',adopted=False);(o/'result.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));sheet=Image.new('RGB',(900,460),'#ddd');
for i,img in enumerate([base,layer,composite]):
 img=img.copy();img.thumbnail((300,450));sheet.paste(img,(i*300,0),img)
sheet.save(o/'比較.jpg');print(report)
