"""Check unchanged pixels outside a binary edit mask; not an art approval."""
from PIL import Image
import numpy as np
import sys,json

def inspect(base,edited,mask):
 a,b,m=map(Image.open,(base,edited,mask))
 if a.mode!='RGBA' or b.mode!='RGBA' or m.mode!='L' or a.size!=b.size or a.size!=m.size: raise ValueError('RGBA pair and same-size L mask required')
 a,b,m=np.array(a),np.array(b),np.array(m)
 if not np.isin(m,[0,255]).all(): raise ValueError('binary mask required')
 diff=(a!=b).any(axis=2)&~((a[:,:,3]==0)&(b[:,:,3]==0))
 outside=diff&(m==0)
 return {'outside_changed':int(outside.sum()),'inside_changed':int((diff&(m==255)).sum()),'mask_pixels':int((m==255).sum()),'pass':not outside.any() and bool((diff&(m==255)).any()),'adopted':False}
if __name__=='__main__':
 r=inspect(*sys.argv[1:]);print(json.dumps(r));sys.exit(not r['pass'])
