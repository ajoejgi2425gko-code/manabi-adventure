from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,re
D=Path(sys.argv[1]);html=(D/'index.html').read_text();html=re.sub(r'<link\b[^>]*href=["\']([^"\']+\.css)["\'][^>]*>',lambda m:'<style>'+(D/m[1]).read_text()+'</style>',html);html=re.sub(r'<script\b[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',lambda m:'<script>\n'+(D/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
shim='''<base href="https://hm-test.invalid/"><script>window.testStore=new Map();for(const k of ['localStorage','sessionStorage']){const a=k==='localStorage'?testStore:new Map();Object.defineProperty(window,k,{value:{getItem:x=>a.has(x)?a.get(x):null,setItem:(x,v)=>a.set(x,String(v)),removeItem:x=>a.delete(x),clear:()=>a.clear(),key:i=>[...a.keys()][i]??null,get length(){return a.size}}})}</script>'''
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">'+shim,1)
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=c.new_page(viewport={'width':390,'height':844},has_touch=True);p.set_default_timeout(5000);errors=[];p.route('**/*',lambda route:route.fulfill(path=str(D/'assets'/route.request.url.split('/assets/')[-1])) if '/assets/' in route.request.url and (D/'assets'/route.request.url.split('/assets/')[-1]).is_file() else route.abort());p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html,wait_until='domcontentloaded',timeout=30000)





 for width,height in [(390,844),(1298,519)]:
  p.set_viewport_size({'width':width,'height':height})
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];n.keepsakes=['aqua'];n.displayKeepsakes=['aqua'];hmCommit865(n);s.roomFriend736='aqua';s.roomMity735=true;s.roomFigures1012={};s.events740={...s.events740,room:true};roomEdit348()}")
  if p.locator("[data-skip724]").is_visible():p.locator("[data-skip724]").click()
  if p.locator('[data-room-figure-move1012]').get_attribute('aria-pressed')!='true':p.locator('[data-room-figure-move1012]').click()
  assert p.locator('[data-figure-target1014]').count()==3
  def place(id,x,y):
   p.locator(f'[data-figure-target1014="{id}"]').click()
   p.locator('[data-figure-tap1014]').click()
   b=p.locator('.roomEditor755 .roomFree499').bounding_box()
   p.touchscreen.tap(b['x']+b['width']*x/100,b['y']+b['height']*y/100)
   v=p.evaluate('id=>roomAdapter753().read().figures[id]',id)
   assert abs(v['x']-x)<2 and abs(v['foot']-y)<2,v
  for id,x,y in [('ribbon',25,90),('aqua',72,85),('mity',48,63)]:place(id,x,y)
  saved=p.evaluate('()=>roomAdapter753().read().figures')
  p.locator('[data-figure-reset1014]').click()
  assert not p.evaluate('()=>roomAdapter753().read().figures.mity')
  p.locator('[data-room-undo892]').click()
  assert p.evaluate('()=>roomAdapter753().read().figures')==saved
  p.get_by_role('button',name='できた！',exact=True).click()
  assert p.locator('.roomGuestFigure755').count()==1 and p.locator('.roomMity755').count()==1
  p.get_by_role('button',name='もようがえ',exact=True).click()
  assert p.evaluate('()=>roomAdapter753().read().figures')==saved
  if p.locator('[data-room-figure-move1012]').get_attribute('aria-pressed')!='true':p.locator('[data-room-figure-move1012]').click()
  p.locator('[data-figure-target1014="aqua"]').click()
  p.locator('[data-figure-tap1014]').click()
  p.evaluate('()=>{window.oldSave1014=save;save=()=>false}')
  b=p.locator('.roomEditor755 .roomFree499').bounding_box();p.touchscreen.tap(b['x']+b['width']*.4,b['y']+b['height']*.8)
  assert p.evaluate('()=>roomAdapter753().read().figures')==saved
  assert p.locator('.roomSaveFailure811').count()==1
  p.evaluate('()=>{save=oldSave1014}')
  print(width,'touch select/place 3 characters, reset, undo, reentry, save failure PASS',flush=True)
 p.evaluate('()=>hmAudioSettings()')
 assert p.locator('.voice1012 button').count()==8
 p.get_by_role('button',name='こえを とめる',exact=True).click()
 print('7 character preview controls and stop PASS (voice audio not verified)',flush=True)
 assert not errors,errors
 c.close()
