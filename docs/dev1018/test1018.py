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
  p.evaluate("()=>{const n=hmState();n.completed=['c1e3','c2e2','c3e2','c4e2','c5e2'];hmCommit865(n);s.roomFree499=[];s.roomFurniture501=true;s.events740={...s.events740,room:true};roomEdit348()}")
  if p.locator('[data-skip724]').is_visible():p.locator('[data-skip724]').click()
  p.locator('.roomItems755 [data-id="d2"]').click()
  b=p.locator('.roomEditor755 .roomFree499').bounding_box();p.touchscreen.tap(b['x']+b['width']*.5,b['y']+b['height']*.8)
  p.locator('[data-furniture-tap1016]').click()
  p.get_by_role('button',name='ひろく みる',exact=True).click()
  p.get_by_role('button',name='かぐを えらぶ',exact=True).click()
  assert p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed')=='false'
  p.locator('[data-furniture-tap1016]').click()
  p.locator('.roomTop755 .roomShop555').click()
  assert p.locator('[data-shop783="room"]').count()==1
  p.evaluate('()=>{roomEdit348()}')
  p.locator('.roomItems755 [data-id="d2"]').click()
  assert p.locator('[data-furniture-tap1016]').get_attribute('aria-pressed')=='false'
  print(width,'view toggle and shop exit reset PASS',flush=True)
 assert not errors,errors
 c.close()
