from pathlib import Path
from playwright.sync_api import sync_playwright
import threading,http.server,functools
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
import re
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (320,390,768):
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort());page.set_content('<base href="http://hm.test/"><script>let store638={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store638[k]||null},setItem(k,v){store638[k]=v},removeItem(k){delete store638[k]}}})</script>'+html,wait_until='domcontentloaded');page.evaluate("s.hmEconomy={...hmWallet295(),jewels:500};roomStyle349('lavender')")
  assert page.locator('.choices349 button').count()==8
  page.evaluate("buy349('lavender')");assert page.evaluate("HMCatalog349.read(s.hmCatalog349).active.wall==='lavender'")
  assert page.evaluate('hmWallet295().jewels')==450
  page.evaluate("roomStyle349('jade')");assert page.locator('.choices349 button').count()==8
  page.evaluate("buy349('jade')");assert page.evaluate("HMCatalog349.read(s.hmCatalog349).active.floor==='jade'")
  assert page.evaluate('hmWallet295().jewels')==385
  page.evaluate("roomStyle349('jade')");assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if w==390:page.screenshot(path='/mnt/data/dev639-floor.png',full_page=True)
  page.evaluate('hmPersonalRoom()');assert page.evaluate("HMCatalog349.read(s.hmCatalog349).active.floor==='jade'")
  print(w,'purchase and room state PASS',flush=True);page.close()
 b.close()
