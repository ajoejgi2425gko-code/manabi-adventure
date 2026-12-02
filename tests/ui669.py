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
  assert page.evaluate('teaGuests357().length')==6
  for f in ['mity','aqua','flare','flora','luna','stella']:
   page.evaluate(f"s.friendLooks552={{...s.friendLooks552,{f}:1}};calls650=[];teaStart357('{f}')")
   assert page.locator('.teaStage622 > img').first.get_attribute('src')=='assets/dress644-1.webp'
   assert page.locator('.teaStage622 > img').nth(1).get_attribute('src')==page.evaluate(f"teaGuest650('{f}',true)")
   for food in ['cake','cookie','fruit']:
    assert page.locator(".teaProgress669").inner_text().startswith(str(page.evaluate("teaRun357.served.length"))+" / 3")
    page.locator(f'button[onclick="teaServe357(\'{food}\')"]').click()
   assert page.evaluate('teaRun357.finished && calls650.length===4')
   assert "3 / 3" in page.locator(".teaProgress669").inner_text()
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert page.locator('.teaStage622 img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>true)))')
   page.locator('button[onclick="teaMenu357()"]').first.click()
  page.evaluate("s.storyAutoVoice611=false;calls650=[];teaStart357('mity');teaServe357('cake')")
  assert page.evaluate('calls650.length===0')
  page.evaluate("s.hmDressOwned644=[];s.hmRoomCoord638='bbb'")
  assert page.evaluate('teaRibbon650()')=='assets/room-coord638-bbb.webp'
  print(w,'6 guests, 3 foods, outfit, voice, images OK',flush=True)
  page.close()
 b.close()
