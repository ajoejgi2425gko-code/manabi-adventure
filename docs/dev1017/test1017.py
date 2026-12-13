from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844},has_touch=True);p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)





 for width,height in ([(1298,519)] if "--retry" in sys.argv else [(390,844),(1298,519)]):
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.kingdom.owned=[...new Set([...n.kingdom.owned,'lamp'])];hmCommit865(n);s.hmCatalog349={owned:['furn644-1','bedrose'],active:{}};s.roomFree499=[];s.roomFurniture501=true;s.roomFigures1012={};s.events740={...s.events740,room:true};roomEdit348()}")
  if p.locator("[data-skip724]").is_visible():p.locator("[data-skip724]").click()
  def tap(x,y):
   b=p.locator('.roomEditor755 .roomFree499').bounding_box();p.touchscreen.tap(b['x']+b['width']*x/100,b['y']+b['height']*y/100)
  def pick(id):p.locator(f'.roomItems755 [data-id="{id}"]').click()
  def item(id):return p.evaluate('id=>roomAdapter753().read().positions.find(x=>x.id===id)',id)
  pick('furn644-1');tap(35,78);pick('d2');tap(75,65)
  assert p.locator('.roomItems755 [data-id="d2-copy1012"]').count()==1
  p.locator('[data-room-layer1012="front"]').click()
  before=item('d2'); sofa=item('furn644-1')
  p.locator('[data-furniture-tap1016]').click();assert p.locator('[data-furniture-tap1016]').inner_text()=='いどうを やめる'
  p.locator('[data-furniture-tap1016]').click();assert p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed')=='false' and item('d2')==before
  p.locator('[data-furniture-tap1016]').click();p.wait_for_timeout(200);tap(35,78)
  assert abs(item('d2')['x']-35)<2 and abs(item('d2')['y']-78)<2
  assert item('furn644-1')==sofa and item('d2')['layer1012']==109
  p.locator('[data-room-undo892]').click();assert item('d2')==before
  if p.locator('.roomItems755 [data-id="d2"]').get_attribute('aria-pressed')!='true':pick('d2')
  p.locator('[data-furniture-tap1016]').click();print('mode',p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed'),p.locator('.roomStatus755').inner_text(),flush=True);p.evaluate('()=>{window.savedSave=save;window.failureCalls=0;save=()=>{window.failureCalls++;return false}}');p.wait_for_timeout(200);tap(45,73)
  print("failure",item("d2"),before,p.locator(".roomSaveFailure811").count(),p.locator(".roomStatus755").inner_text(),p.evaluate("()=>failureCalls"),flush=True)
  assert item("d2")==before and p.evaluate("()=>failureCalls")==1 and p.locator(".roomSaveFailure811").count()==1
  p.evaluate('()=>{save=window.savedSave}')
  pick('d2-copy1012');tap(65,65);assert item('d2-copy1012')
  pick('lamp');tap(20,40);assert p.locator('.roomItems755 [data-id="lamp-copy1012"]').count()==1
  pick('lamp-copy1012');tap(80,40);assert item('lamp-copy1012')
  print(width,'overlap move, layer, undo, save failure, copy shelf PASS',flush=True)
  for f in (['flare','flora','luna','stella'] if '--retry' in sys.argv else ['aqua','flare','flora','luna','stella']):
   p.evaluate('f=>{window.testRoom1017=f;s.friendRooms551={...s.friendRooms551,[f]:[]};friendRoom551(f)}',f)
   def tap(x,y):
    b=p.locator('.roomEditor755 .roomFree499').bounding_box();p.touchscreen.tap(b['x']+b['width']*x/100,b['y']+b['height']*y/100)
   def pick(id):p.locator(f'.roomItems755 [data-fpick="{id}"]').click()
   def item(id):return p.evaluate('id=>roomAdapter753(window.testRoom1017).read().positions.find(x=>x.id===id)',id)
   pick('furn644-1');tap(35,78);pick('d2');tap(75,65)
   assert p.locator('.roomItems755 [data-fpick="d2-copy1012"]').count()==1
   p.locator('[data-room-layer1012="front"]').click()
   before=item('d2'); sofa=item('furn644-1')
   p.locator('[data-furniture-tap1016]').click();assert p.locator('[data-furniture-tap1016]').inner_text()=='いどうを やめる'
   p.locator('[data-furniture-tap1016]').click();assert p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed')=='false' and item('d2')==before
   p.locator('[data-furniture-tap1016]').click();p.wait_for_timeout(200);tap(35,78)
   assert abs(item('d2')['x']-35)<2 and abs(item('d2')['y']-78)<2
   assert item('furn644-1')==sofa and item('d2')['layer1012']==109
   p.locator('[data-room-undo892]').click();assert item('d2')==before
   if p.locator('.roomItems755 [data-fpick="d2"]').get_attribute('aria-pressed')!='true':pick('d2')
   p.locator('[data-furniture-tap1016]').click();print('mode',p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed'),p.locator('.roomStatus755').inner_text(),flush=True);p.evaluate('()=>{window.savedSave=save;window.failureCalls=0;save=()=>{window.failureCalls++;return false}}');p.wait_for_timeout(200);tap(45,73)
   print("failure",item("d2"),before,p.locator(".roomSaveFailure811").count(),p.locator(".roomStatus755").inner_text(),p.evaluate("()=>failureCalls"),flush=True)
   assert item("d2")==before and p.evaluate("()=>failureCalls")==1 and p.locator(".roomSaveFailure811").count()==1
   p.evaluate('()=>{save=window.savedSave}')
   pick('d2-copy1012');tap(65,65);assert item('d2-copy1012')
   pick('lamp');tap(20,40);assert p.locator('.roomItems755 [data-fpick="lamp-copy1012"]').count()==1
   pick('lamp-copy1012');tap(80,40);assert item('lamp-copy1012')
   print(width,f,'overlap move, layer, undo, save failure, copy shelf PASS',flush=True)
 assert not errors,errors
 c.close()
