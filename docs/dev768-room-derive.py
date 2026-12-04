from PIL import Image
from pathlib import Path
import io, cairosvg, math
r=Path(__file__).resolve().parents[1]; a=r/'assets'; base=Image.open(a/'room-wide724.webp').convert('RGB'); W,H=base.size
# Preserve the window-bearing left slice and right corner at their native scale; extend only the flat center.
# Keep the window center at the existing nominal 12% x position by extending the left edge proportionally.
mask=Image.open(io.BytesIO(cairosvg.svg2png(url=str(a/'room-wide-wall-mask725.svg'),output_width=W,output_height=H))).convert('RGBA')
left=420; right=1498
for target in [2352,2823]:
 pad=round((target-W)*.12); mid=target-pad-left-(W-right)
 def mapped(im,resample):
  out=Image.new(im.mode,(target,H));out.paste(im.crop((0,0,1,H)).resize((pad,H),resample), (0,0));out.paste(im.crop((0,0,left,H)),(pad,0));out.paste(im.crop((left,0,right,H)).resize((mid,H),resample),(pad+left,0));out.paste(im.crop((right,0,W,H)),(pad+left+mid,0));return out
 mapped(base,Image.Resampling.LANCZOS).save(a/f'room-viewport768-{target}.webp',quality=94,method=6)
 mapped(mask,Image.Resampling.NEAREST).save(a/f'room-viewport768-mask-{target}.png',optimize=True)
 def xmap(x):
  x=x*W/700
  if x<=left:return pad+x
  if x<right:return pad+left+(x-left)*mid/(right-left)
  return target-W+x
 print(target,pad,mid, 'floor', [(round(100*xmap(x)/target,3),y) for x,y in [(192.5,59.4),(627.2,59.4)]])
# Draw fixed building trim as vector UI layer, not movable furniture, preserving the existing wall/floor/window geometry.
# SVG source is generated for each native viewport; no reference screenshot is used as a background.
for target in [1672,2352,2823]:
 pad=round((target-W)*.12);mid=target-pad-left-(W-right)
 def mx(x):
  x=x*W/700
  if x<=left:return pad+x
  if x<right:return pad+left+(x-left)*mid/(right-left)
  return target-W+x
 def my(y):return y*H/394
 def xy(x,y):return f'{mx(x):.2f} {my(y):.2f}'
 # Window outline exactly follows the existing mask path except slight inward margin, preserving glass.
 # Left/right corners and central molding run along the painted wall. Thin trim only; furniture remains foreground.
 window=f'M{xy(3,231)} L{xy(164,211)} V{my(103):.2f} C{xy(164,49)} {xy(128,9)} {xy(78,9)} C{xy(36,9)} {xy(4,43)} {xy(3,93)} Z'
 s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {target} {H}" width="{target}" height="{H}">', '''<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff9dc"/><stop offset=".30" stop-color="#f8d68e"/><stop offset=".58" stop-color="#b67a3d"/><stop offset=".78" stop-color="#f8dda0"/><stop offset="1" stop-color="#fff8dc"/></linearGradient><linearGradient id="pearl" x1="0" x2="1"><stop stop-color="#f9d6d6"/><stop offset=".46" stop-color="#fff5e5"/><stop offset="1" stop-color="#e0a0ac"/></linearGradient></defs>''']
 s += [f'<path d="{window}" fill="none" stroke="#a56a5b" stroke-width="8" opacity=".28"/>',f'<path d="{window}" fill="none" stroke="url(#gold)" stroke-width="4.5" opacity=".95"/>']
 # Crown and dado rails preserve the original perspective edges.
 for pts in [[(0,9),(192,56),(628,56),(700,18)],[(0,247),(192,213),(628,213),(700,237)],[(0,252),(192,218),(628,218),(700,242)]]:
  path='M'+' L'.join(xy(x,y) for x,y in pts);s.append(f'<path d="{path}" fill="none" stroke="url(#gold)" stroke-width="4" opacity=".9"/>')
 # Fine wainscoting in the rear wall, placed above the floor and behind all furniture.
 x1,x2=mx(197),mx(623); top,bottom=my(180),my(209)
 s.append(f'<rect x="{x1}" y="{top}" width="{x2-x1}" height="{bottom-top}" fill="#fff5e9" opacity=".25"/>')
 s.append(f'<path d="M{x1} {top} H{x2}" stroke="#fff3db" stroke-width="5" opacity=".85"/>')
 count=round((x2-x1)/220)
 for i in range(count):
  x=x1+(x2-x1)*i/count+10; w=(x2-x1)/count-20
  s.append(f'<rect x="{x}" y="{top+8}" width="{w}" height="{bottom-top-15}" rx="5" fill="none" stroke="url(#gold)" stroke-width="2.8" opacity=".7"/>')
 # Narrow pilasters at rear corners, well clear of the window aperture.
 for x in [mx(192),mx(628)]:
  y1,y2=my(58),my(213)
  s.append(f'<g opacity=".87"><rect x="{x-9}" y="{y1}" width="18" height="{y2-y1}" fill="url(#pearl)" stroke="#c89179" stroke-width="1.5"/><path d="M{x-5} {y1+8} V{y2-5} M{x+5} {y1+8} V{y2-5}" stroke="url(#gold)" stroke-width="2"/><path d="M{x-16} {y1} Q{x-16} {y1+12} {x-9} {y1+12} H{x+9} Q{x+16} {y1+12} {x+16} {y1} Z M{x-14} {y2} H{x+14} V{y2+8} H{x-14}Z" fill="url(#gold)"/></g>')
 # Small integrated crown flourishes at the rear upper molding, not selectable furniture.
 for x in [x1+(x2-x1)*.25,x1+(x2-x1)*.75]:
  y=my(59);s.append(f'<g opacity=".85" fill="none" stroke="url(#gold)" stroke-width="3"><path d="M{x-50} {y} Q{x-26} {y+20} {x-8} {y+5} Q{x} {y-4} {x+8} {y+5} Q{x+26} {y+20} {x+50} {y}"/><path d="M{x} {y+3} l5 8 -5 7 -5 -7 Z" fill="#f8d2e1"/></g>')
 s.append('</svg>');(a/f'room-trim768-{target}.svg').write_text(''.join(s))
