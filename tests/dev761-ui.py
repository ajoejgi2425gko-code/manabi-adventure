from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,json,mimetypes,sys
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text()+'</style>',html)
# Route actual local asset bytes; no external network.
shim='<script>const mem={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(4000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   from urllib.parse import urlsplit,unquote
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm761.test/**',route)
  p.set_content('<base href="https://hm761.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmJewels517=[];s.hmAccessory312=null;delete s.hmRoomCoord638;delete s.hmDressActive644;save();playRoom()}""")
  assert p.locator('.closet761').count()==1
  assert p.locator('.accessoryPreview687').count()==0
  p.locator('[data-tab761=accessory]').click()
  p.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').click()
  j=p.locator('.dressStage284 [data-jewel=pond]')
  assert j.count()==1
  j.locator('img').evaluate('i=>i.decode()')
  assert j.is_visible() and j.bounding_box()['height']>0
  assert p.locator('[data-tab761=accessory]').get_attribute('aria-pressed')=='true'
  assert p.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').get_attribute('aria-pressed')=='true'
  p.locator('button[onclick="hmAccessoryChoose312(\'star\')"]').click()
  p.locator('.dressStage284 [data-jewel=pond]').focus()
  assert p.locator('.jewelHelp506 select').input_value()=='pond'
  before=p.evaluate('jewelScale517(outfit240(),"pond")')
  p.locator('.jewelHelp506 [data-size="1"]').click()
  assert p.evaluate('jewelScale517(outfit240(),"pond")')>before
  if width==844:
   p.locator('[data-tab761=accessory]').click();p.screenshot(path=str(root/'docs/dev761-closet.png'))
  p.locator('button[onclick="hmAccessoryChoose312(\'pond\')"]').click()
  assert p.locator('.dressStage284 [data-jewel=pond]').count()==0
  assert p.evaluate('jewels517().includes("star")')
  p.locator('[data-tab761=dress]').click()
  assert p.locator('.dressGrid284').is_visible()
  assert not p.locator('.accessory312').is_visible()
  p.evaluate('clockStart96()')
  assert p.locator('.clockBody761').count()==1
  assert p.locator('.clock96').is_visible()
  assert p.locator('.clockControls96 button').count()==4
  p.locator('button[onclick="clockCheck96()"]').click()
  assert p.evaluate('clock96.hint===true')
  for _ in range(3):p.locator('button[onclick="clockMove96(60)"]').click()
  p.locator('button[onclick="clockCheck96()"]').click()
  assert p.evaluate('clock96.ok===true')
  if width==844:p.screenshot(path=str(root/'docs/dev761-clock.png'))
  p.locator('button[onclick="clockNext96()"]').click()
  assert p.evaluate('clock96.i===1&&clock96.t===0')
  assert p.locator('.clock761').evaluate('e=>e.getBoundingClientRect().height<=innerHeight+2')
  print('PASS',width,height,'single preview, real jewel decode, equip/remove, select/scale, clock wrong/correct/next',flush=True)
  assert not errors,errors
  p.close()
 b.close()
