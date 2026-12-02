import sys,tempfile
from pathlib import Path
from PIL import Image
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from mask665 import inspect
with tempfile.TemporaryDirectory() as d:
 p=[Path(d)/f'{i}.png' for i in range(3)]
 a=Image.new('RGBA',(4,4),(10,20,30,255));b=a.copy();m=Image.new('L',(4,4));m.putpixel((1,1),255);b.putpixel((1,1),(0,0,0,255))
 for im,path in zip((a,b,m),p):im.save(path)
 assert inspect(*p)['pass'];b.putpixel((0,0),(1,2,3,255));b.save(p[1]);assert not inspect(*p)['pass'];a.save(p[1]);assert not inspect(*p)['pass']
 print('3 mask cases PASS')
