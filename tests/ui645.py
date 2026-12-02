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
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort());page.set_content('<base href="http://hm.test/"><script>let store645={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store645[k]||null},setItem(k,v){store645[k]=v},removeItem(k){delete store645[k]}}})</script>'+html,wait_until='domcontentloaded');page.evaluate('s.hmEconomy={...hmWallet295(),jewels:2000};save()')
  for i in range(1,7):
   page.evaluate(f'dressRoom644({i})');page.locator('.dress644 button[onclick="dressBuy644('+str(i)+')"]').click();assert page.locator('.roomPortrait529 img').first.get_attribute('src')==f'assets/dress644-{i}.webp';assert page.locator('.roomPortrait529 img').first.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)')
  assert page.evaluate('hmWallet295().jewels')==1310
  page.evaluate("s=JSON.parse(localStorage.getItem('manabi-v229'));hmPersonalRoom()");assert page.locator('.roomPortrait529 img').first.get_attribute('src')=='assets/dress644-6.webp';assert page.evaluate('HMDress644.read(s.hmDressOwned644).length')==6
  page.evaluate('dressRoom644()');assert page.locator('.dress644 .coordPreview638').get_attribute('src')=='assets/dress644-6.webp';assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if w==390:page.screenshot(path='/mnt/data/dev645-closet.png',full_page=True)
  page.locator('.dress644 button[onclick="dressReset644()"]').click();assert page.evaluate('!s.hmDressActive644');print(w,'PASS',flush=True);page.close()
 b.close()
