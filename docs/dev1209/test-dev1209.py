from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page();p.set_default_timeout(5000);errors=[]
 p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 state=lambda:p.evaluate('()=>roomAdapter753().read()')
 hist=lambda:p.evaluate('()=>HMRoom753.count(roomAdapter753())')
 def gesture(a,b,back=False):
  p.mouse.move(*a);p.mouse.down();p.mouse.move(*b,steps=8)
  if back:p.mouse.move(*a,steps=8)
  p.mouse.up()
 def coord(x,y):
  r=p.locator('.roomFree499').bounding_box();return (r['x']+x*r['width'],r['y']+y*r['height'])
 for w,h in [(320,568),(390,844),(844,390),(1298,519)]:
  p.set_viewport_size({'width':w,'height':h});p.evaluate("()=>{s.events740={...s.events740,room:true};s.roomFree499=[];s.roomFurniture501=true;s.roomWindow816={ribbon:true};s.roomFigures1012={};HMRoom753.clear(roomAdapter753());roomEdit348()}")
  p.locator('.roomItems755 button[data-id="d2"]').click();before=state();n=hist()
  gesture(coord(.25,.72),coord(.75,.72));assert state()==before and hist()==n
  gesture(coord(.25,.72),coord(.75,.72),True);assert state()==before and hist()==n
  p.mouse.click(*coord(.45,.72));assert len(state()['positions'])==1 and hist()==n+1
  piece=p.locator('[data-room-item="d2"]');r=piece.bounding_box();a=(r['x']+r['width']/2,r['y']+r['height']/2);gesture(a,coord(.65,.8));assert state()['positions'][0]['x']>50 and hist()==n+2
  p.locator('#roomUndo499').click();assert abs(state()['positions'][0]['x']-45)<2
  p.locator('#roomUndo499').click();assert state()==before and hist()==n
  print(w,h,'swipe, return swipe, tap place, drag, undo x2 PASS',flush=True)
 # Check the actual computed wall and floor geometry on all available wall art.
 p.evaluate("()=>{s.events740={...s.events740,room:true};roomEdit348()}")
 wall=p.evaluate('''()=>{const stage=app.querySelector('.roomFree499'),out=[];for(const id of ['original','aqua','rose','mint','lavender','lemon','moon','peach','pearl',...Array.from({length:8},(_,i)=>'wallpattern'+(i+1))]){roomPaint753(stage,{wall:id});const w=stage.querySelector('.finishWall643'),f=stage.querySelector('.finishFloor643'),r=stage.getBoundingClientRect(),a=w.getBoundingClientRect(),b=f.getBoundingClientRect(),c=getComputedStyle(w);out.push({id,src:roomFinishArt1201('wall',id),width:a.width-r.width,gap:b.top-a.bottom,mask:c.maskImage,clip:c.clipPath})}return out}''')
 for v in wall:
  assert (D/v['src']).is_file() and abs(v['width'])<1 and abs(v['gap'])<1 and v['mask']=='none' and v['clip']=='none',v
 print('wall geometry',len(wall),'PASS',flush=True)
 assert not errors,errors;print('page errors',len(errors),flush=True);c.close()
