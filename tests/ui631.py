from pathlib import Path
from playwright.sync_api import sync_playwright
import re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width in (320,390,768):
  page=b.new_page(viewport={'width':width,'height':900},service_workers='block');page.set_default_timeout(6000)
  page.route('http://hm.test/**',lambda route: route.fulfill(path=str(root/route.request.url.split('http://hm.test/',1)[1])) if (root/route.request.url.split('http://hm.test/',1)[1]).is_file() else route.abort())
  page.set_content('<base href="http://hm.test/"><script>Object.defineProperty(window,"localStorage",{value:{getItem(){return null},setItem(){},removeItem(){}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("s.hmEconomy={...hmWallet295(),jewels:310};roomStyle349('teatable')")
  assert page.locator('.choices349 button').count()==6
  for id in ['teatable','teacup','teapot','teacake','teacookie','teafruit']:
   page.evaluate(f"roomStyle349('{id}')")
   page.locator(f'button[onclick="buy349(\'{id}\')"]').click()
   assert page.evaluate(f"HMCatalog349.read(s.hmCatalog349).owned.includes('{id}')")
  assert page.evaluate('hmWallet295().jewels')==0
  page.evaluate('roomEdit348()')
  for i,id in enumerate(['teatable','teacup','teapot','teacake','teacookie','teafruit']):
   page.locator(f'.roomChoices499 button[data-id="{id}"]').click()
   stage=page.locator('.roomFree499');stage.scroll_into_view_if_needed();bnd=stage.bounding_box()
   stage.click(position={'x':bnd['width']*(.5 if i==0 else .38+.06*i),'y':bnd['height']*(.76 if i==0 else .62)})
   assert page.evaluate(f"roomPositions499().some(v=>v.id==='{id}')")
  assert page.evaluate('roomPositions499().filter(v=>v.id.startsWith("tea")).length')==6
  page.locator('#roomUndo499').click()
  assert page.evaluate('roomPositions499().filter(v=>v.id.startsWith("tea")).length')==5
  page.evaluate('s.roomFree499=JSON.parse(JSON.stringify(s.roomFree499));roomOpen61()')
  assert page.evaluate('roomPositions499().filter(v=>v.id.startsWith("tea")).length')==5
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==390: page.screenshot(path='/mnt/data/v631-room.png',full_page=True)
  print(width,'PASS',flush=True);page.close()
 b.close()
