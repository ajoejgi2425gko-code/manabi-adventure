from PIL import Image
from pathlib import Path
import hashlib,json
r=Path(__file__).resolve().parents[1]; a=r/'assets'
src=r/'docs/AI美術制作部/v771受領/UI767-ROOM-ORNAMENT-01-candidate.webp'
im=Image.open(src).convert('RGBA'); W,H=im.size; assert (W,H)==(1672,941)
assert im.getchannel('A').getbbox()[3]<=558
# The original wall geometry is retained, including the existing window anchor.
for target in [1672,2352,2823]:
 if target==W: out=im.copy()
 else:
  pad=round((target-W)*.12);left=420;right=1498;mid=target-pad-left-(W-right)
  out=Image.new('RGBA',(target,H));out.paste(im.crop((0,0,left,H)),(pad,0));out.paste(im.crop((left,0,right,H)).resize((mid,H),Image.Resampling.LANCZOS),(pad+left,0));out.paste(im.crop((right,0,W,H)),(pad+left+mid,0))
 path=a/f'room-ornament771-{target}.webp';out.save(path,lossless=True,method=4,exact=True)
 assert Image.open(path).convert('RGBA').tobytes()==out.tobytes()
 base=Image.open(a/('room-wide724.webp' if target==W else f'room-viewport768-{target}.webp')).convert('RGBA');preview=Image.alpha_composite(base,out);preview.thumbnail((1200,650));preview.save(r/f'docs/v771-ornament-preview-{target}.png')
 print('PASS',target,out.getchannel('A').getbbox(),hashlib.sha256(path.read_bytes()).hexdigest())
