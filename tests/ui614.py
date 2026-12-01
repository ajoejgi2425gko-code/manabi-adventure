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
  page.evaluate("s.hmEconomy={jewels:0,xp:0};goal349('bedmoon')")
  page.select_option('#studyCount610','20');page.select_option('#studyUnit555','add');page.evaluate('studyLaunch555()')
  for i in range(20): page.evaluate('answer(session.q.opts.indexOf(session.q.c));next()')
  assert page.evaluate('hmWallet295().jewels')==220
  page.evaluate("roomStyle349('bedmoon');buy349('bedmoon');equip349('bedmoon')")
  assert page.evaluate('hmWallet295().jewels')==10
  assert page.evaluate("HMCatalog349.read(s.hmCatalog349).owned.includes('bedmoon') && HMCatalog349.read(s.hmCatalog349).active.bed==='bedmoon'")
  page.evaluate("buy349('bedmoon')")
  assert page.evaluate('hmWallet295().jewels')==10
  print(width,'PASS study purchase equip duplicate',flush=True)
  page.close()
 b.close()
