import sys,tempfile
from pathlib import Path
from PIL import Image,ImageDraw
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from art660 import inspect
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'x.png'
 for size,rect,expected in [((1024,1536),(300,80,724,1456),True),((1024,1536),(0,80,724,1456),False),((1024,1536),(300,80,724,1455),False),((512,768),(100,80,400,700),False),((1024,1536),None,False)]:
  im=Image.new('RGBA',size); 
  if rect:ImageDraw.Draw(im).rectangle(rect,fill=(1,2,3,255))
  im.save(p);r=inspect(p);assert r['geometry_pass']==expected and not r['adopted'];print('PASS',size,rect)
