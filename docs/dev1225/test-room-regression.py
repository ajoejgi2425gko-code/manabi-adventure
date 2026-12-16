from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,mimetypes,sys
from urllib.parse import urlsplit,unquote
D=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hm1224');html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testFail=false;window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>{if(testFail)throw new Error('test quota');a.set(x,String(v))},removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>''';html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=b.new_page();p.set_default_timeout(6000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  rel=unquote(urlsplit(r.request.url).path).lstrip('/');f=D/rel
  if rel.startswith('assets/') and f.is_file():r.fulfill(path=str(f),content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
  else:r.abort()
 p.route('**/*',route);p.set_content(html,wait_until='domcontentloaded',timeout=30000)
 p.evaluate('()=>{s.events740={arrival:true,shop:true,school:true,room:true};const n=hmState();n.completed=HMCore.episodes.map(e=>e.id);s.hmCampaign=n;save()}')
 def state(f):return p.evaluate('(f)=>roomAdapter753(f).read()',f)
 def hist(f):return p.evaluate('(f)=>HMRoom753.count(roomAdapter753(f))',f)
 def coord(x,y):
  p.locator('.roomFree499').scroll_into_view_if_needed();r=p.locator('.roomFree499').bounding_box();return r['x']+x*r['width'],r['y']+y*r['height']
 def gesture(a,b,back=True):
  p.mouse.move(*a);p.mouse.down();p.mouse.move(*b,steps=8)
  if back:p.mouse.move(*a,steps=8)
  p.mouse.up()
 def check(label,ok):
  assert ok,label;results.append(label);print(label,'PASS',flush=True)
 for w,h in [(390,844),(844,390)]:
  p.set_viewport_size({'width':w,'height':h})
  for f in ['ribbon','aqua']:
   p.evaluate('''f=>{s.roomFree499=[];s.roomFurniture501=true;s.friendRooms551={};s.roomFigures1012={};s.roomWindow816={ribbon:true,aqua:true};HMRoom753.clear(roomAdapter753(f));f==='ribbon'?roomEdit348():friendRoom551(f)}''',f)
   other='aqua' if f=='ribbon' else 'ribbon';otherBefore=state(other)
   p.locator('.roomItems755 button[data-id="d2"],.roomItems755 button[data-fpick="d2"]').click();p.mouse.click(*coord(.45,.72));check(f'{w} {f} place',len(state(f)['positions'])==1)
   # explicit move mode from selected piece
   if not p.locator('[data-furniture-tap1016]').count():p.locator('[data-room-item="d2"]').click()
   p.locator('[data-furniture-tap1016]').click();before=state(f);n=hist(f)
   gesture(coord(.65,.75),coord(.85,.75));check(f'{w} {f} furniture return swipe',state(f)==before and hist(f)==n)
   p.evaluate('testFail=true');p.mouse.click(*coord(.7,.8));check(f'{w} {f} failed save rollback',state(f)==before and hist(f)==n and p.locator('.roomSaveFailure811').count()==1 and p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed')=='true')
   p.evaluate('testFail=false');p.mouse.click(*coord(.7,.8));check(f'{w} {f} retry',state(f)!=before and hist(f)==n+1)
   p.locator('[data-room-undo892]').click();check(f'{w} {f} undo',state(f)==before and hist(f)==n)
   # turn off selection by rerendering
   p.evaluate("f=>f==='ribbon'?roomEdit348():friendRoom551(f)",f)
   p.locator('[data-room-figure-move1012]').click();p.locator('[data-figure-tap1014]').click();before=state(f);n=hist(f)
   gesture(coord(.65,.75),coord(.85,.75));check(f'{w} {f} figure return swipe',state(f)==before and hist(f)==n)
   p.mouse.click(*coord(.7,.8));check(f'{w} {f} figure tap',state(f)!=before and hist(f)==n+1)
   p.locator('[data-room-undo892]').click();check(f'{w} {f} figure undo',state(f)==before and hist(f)==n)
   check(f'{w} {f} independent room',state(other)==otherBefore)
 assert not errors,errors;b.close()
Path('/tmp/results1212.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));print('TOTAL',len(results),'page errors',len(errors),flush=True)
