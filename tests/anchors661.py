import sys,tempfile,hashlib
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from anchors661 import *
from PIL import Image,ImageDraw
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'x.png'; im=Image.new('RGBA',(1024,1536));ImageDraw.Draw(im).rectangle((400,100,624,1456),fill='red');im.save(p)
 r={'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'points':{k:{'x':512,'y':500,'status':'measured'} for k in POINTS}}
 for k in ('sole_l','sole_r'):r['points'][k]['y']=1456
 assert validate(p,r)['geometry_pass']; assert not validate(p,r)['adopted']
 import copy
 b=copy.deepcopy(r);r['points']['nose']['x']+=3;assert 'anchor drift nose' in validate(p,r,b)['errors']
 r['points']['nose']['status']='estimated';assert 'unconfirmed nose' in validate(p,r)['errors']
 r['sha256']='wrong';assert 'image hash mismatch' in validate(p,r)['errors']
 print('4 synthetic cases passed; not anatomical or visual approval')
