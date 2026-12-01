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
  page.evaluate('playRoom()')
  assert page.locator('.closet427').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.wait_for_function('Array.from(document.querySelectorAll(".dressGrid284 img")).every(i=>i.naturalWidth>0)')
  if width==390:page.screenshot(path='/tmp/dev605-closet.png',full_page=True)
  page.evaluate('roomEdit348()')
  assert page.locator('.room499').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.locator('.roomChoices499 button').count()>0
  if width==390:page.screenshot(path='/tmp/dev605-room.png',full_page=True)
  page.locator('.roomDone498').click()
  assert not page.locator('.room499').count()
  print(width,'closet images, room editor, exit, width PASS',flush=True);page.close()
 b.close()
