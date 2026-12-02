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
  page.evaluate("s.hmCampaign={completed:['c1e3','c2e2','c3e2','c4e2','c5e2']};s.hmDressOwned644=[1];s.hmDressActive644=1;s.storyAutoVoice611=true;window.calls650=[];speak=t=>calls650.push(t);teaMenu357()")
  for i in range(2,8):
   page.evaluate("friendDress552('flora')")
   page.locator(f"button[onclick=\"friendDress552('flora',{i})\"]").click()
   expected=f'assets/flora663-{i-1}.webp'
   img=page.locator('.friendDress552 img').first
   assert img.get_attribute('src')==expected
   img.evaluate('(i)=>i.decode()')
   page.evaluate("friendRoom551('flora')")
   assert page.locator('.friendPortrait552 img').first.get_attribute('src')==expected
   page.evaluate("teaStart357('flora')")
   assert page.locator('.teaStage622 > img').nth(1).get_attribute('src')==expected
  page.evaluate("friendDress552('flora',0)")
  assert page.evaluate("friendLook552('flora')")=='ch-flora-casual.webp'
  print(w,'six outfits, room, tea, reset PASS',flush=True)
  page.close()
 b.close()
