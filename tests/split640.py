import sys,tempfile,unittest
from pathlib import Path
from PIL import Image,ImageDraw
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'tools'))
from split640 import split,LAYOUT
class Split(unittest.TestCase):
 def test_layouts(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t)
   for kind,(c,r) in LAYOUT.items():
    im=Image.new('RGBA',(c*200+1,r*240+1));d=ImageDraw.Draw(im)
    for i in range(c*r):
     x,y=i%c*200,i//c*240;d.rectangle((x+20,y+20,x+170,y+210),fill=(i*20,50,90,255))
    src=p/(kind+'.png');im.save(src);out=p/kind;report=split(src,kind,out)
    self.assertEqual(len(report['cells']),c*r)
    for i,cell in enumerate(report['cells']):
     self.assertEqual(cell['flags'],[]);self.assertEqual(cell['status'],'pending-visual-review');self.assertEqual(Image.open(out/cell['file']).getpixel((50,50)),(i*20,50,90,255))
    with self.assertRaises(FileExistsError):split(src,kind,out)
 def test_bad(self):
  with tempfile.TemporaryDirectory() as t:
   p=Path(t);src=p/'a.png';Image.new('RGBA',(600,480),(255,255,255,255)).save(src)
   self.assertIn('opaque-background',split(src,'dress',p/'out')['cells'][0]['flags'])
   Image.new('RGBA',(30,30)).save(src)
   with self.assertRaises(ValueError):split(src,'dress',p/'small')
if __name__=='__main__':unittest.main()
