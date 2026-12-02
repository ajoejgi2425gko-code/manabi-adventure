"""Strict straight-standing image gate. Does not infer anatomical landmarks."""
from PIL import Image
import json,sys
from pathlib import Path

def inspect(path):
 im=Image.open(path); errors=[]
 if im.mode!='RGBA': errors.append('RGBA required')
 if im.size!=(1024,1536): errors.append('canvas mismatch')
 a=im.convert('RGBA').getchannel('A'); b=a.getbbox()
 if not b: errors.append('empty image')
 else:
  if min(b[0],b[1],im.width-b[2],im.height-b[3])<40: errors.append('transparent margin <40')
  if b[3]!=1457: errors.append('bottom alpha != y1456 (sole requires visual confirmation)')
 return {'size':im.size,'bbox':b,'errors':errors,'geometry_pass':not errors,'adopted':False,'manual_required':['face and body landmarks','pose','identity','halo','sole','layer compatibility']}
if __name__=='__main__':
 r=inspect(sys.argv[1]);print(json.dumps(r,ensure_ascii=False));sys.exit(bool(r['errors']))
