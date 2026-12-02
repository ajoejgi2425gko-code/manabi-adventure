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
  page=b.new_page(viewport={'width':w,'height':900},service_workers='block');page.route('http://hm.test/**',lambda r:r.fulfill(path=str(root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html'))) if (root/(r.request.url.split('http://hm.test/',1)[1] or 'index.html')).is_file() else r.abort());page.set_content('<base href="http://hm.test/"><script>let store638={};Object.defineProperty(window,"localStorage",{value:{getItem(k){return store638[k]||null},setItem(k,v){store638[k]=v},removeItem(k){delete store638[k]}}})</script>'+html,wait_until='domcontentloaded')
  page.evaluate("s.hmCampaign={completed:['c1e3','c2e2','c3e2','c4e2','c5e2']};s.hmDressOwned644=[1];s.hmDressActive644=1;hmBall316()")
  for f in ['aqua','flare','flora','luna','stella']:
   page.evaluate(f"hmBall316();choose318('{f}');hmFreeDance320()")
   assert page.locator('.ballStage316 img').first.get_attribute('src')=='assets/dress644-1.webp'
   assert page.locator('.partner318').get_attribute('src')==page.evaluate(f"teaGuest650('{f}')")
   for k in range(4): page.locator(f'button[onclick="freeStep320({k})"]').click()
   page.evaluate(f"hmBall316();choose318('{f}');hmDanceStart316()")
   for r in range(3):
    seq=page.evaluate('dance316.seq');page.evaluate('hmDanceReady316()')
    for k in seq: page.evaluate(f'hmDanceTap316({k})')
   assert page.evaluate('dance316===null')
   assert page.locator('.partner318').get_attribute('src')==page.evaluate(f"teaGuest650('{f}')")
   assert page.evaluate(f"s.hmDancePartners318.includes('{f}')")
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert page.locator('.ballStage316 img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>true)))')
  page.evaluate("s.hmDressActive644=0;s.friendLooks552={aqua:1};hmDanceAlbum319()")
  assert page.locator('.album319 article').count()==5
  assert page.locator('.album319 article img').first.get_attribute('src')=='assets/dress644-1.webp'
  assert page.locator('.album319 article img').nth(1).get_attribute('src')=='assets/ch-aqua-casual.webp'
  assert page.locator('.album319 img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>true)))')
  page.evaluate("s.hmDanceMemory319=JSON.parse(JSON.stringify(s.hmDanceMemory319));hmDanceAlbum319()")
  assert page.locator('.album319 article').count()==5
  print(w,'5 partners dance and saved costume album OK',flush=True)
  page.close()
 b.close()
