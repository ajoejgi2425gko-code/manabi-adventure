import sys,tempfile
from pathlib import Path
from PIL import Image,ImageDraw
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from parts597 import run,inspect
with tempfile.TemporaryDirectory() as t:
 p=Path(t);s=p/'src';s.mkdir();o=p/'out';assert len(run(s,o)['missing'])==7
 for n in ['part-base-595.png']+[f'part-{k}-595-{c}.png' for k in ('top','skirt','shoes') for c in ('pink','blue')]:
  im=Image.new('RGBA',(1024,1536));ImageDraw.Draw(im).rectangle((100,100,300,300),fill=(255,0,0,255));im.save(s/n)
 assert run(s,o)['status']=='review_required';assert len(list(o.glob('combo-*.png')))==8
 Image.new('RGBA',(10,10)).save(s/'bad.png')
 try:inspect(s/'bad.png');raise AssertionError('accepted invalid dimensions')
 except ValueError:pass
print('missing intake, eight mock composites, invalid dimensions: PASS')
