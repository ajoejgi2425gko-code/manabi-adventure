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
  page.evaluate("hmPractice295()")
  assert page.locator('.academy291').count()==1
  page.locator('.count620 button').nth(1).click()
  page.evaluate("start('add')")
  assert page.evaluate('session.count610===10')
  page.evaluate("hmPractice295()")
  page.locator('.academyNav291 button').first.click()
  assert page.locator('.count620 button[aria-pressed=true]').inner_text()=='10問'
  page.evaluate("hmBall316()")
  assert '思い出' not in page.locator('.ball316').inner_text()
  assert '♡' not in page.locator('.partners318').inner_text()
  page.evaluate("start('trace');drawn=100")
  before=page.evaluate('hmWallet295().jewels')
  page.evaluate('finishTrace()')
  assert page.evaluate('!session.locked && hmWallet295().jewels=== '+str(before))
  page.evaluate("hmPractice295()")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if width==390: page.screenshot(path='/mnt/data/dev620-academy.png',full_page=True)
  print(width,'PASS' ,flush=True);page.close()
 b.close()
