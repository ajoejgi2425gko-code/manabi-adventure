from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':844,'height':390});page=c.new_page();page.set_default_timeout(10000);page.goto(f'http://127.0.0.1:{server.server_port}/index.html',wait_until='load',timeout=45000)
  page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=25000);assert page.evaluate("caches.keys().then(a=>a.some(x=>x.includes('dev772:')))");print('PASS real service worker install and control',flush=True)
  page.evaluate("s.careNeed513={feed:40,wash:40,play:40,sleep:40};s.storyAutoVoice611=false;save();hmMityLife()")
  old=page.evaluate('careRead512(s.care512).counts.feed');page.locator('button[onclick="careAct512(\'feed\')"]').click();page.locator('.careItem722').click();page.locator('.careFaceTap722').click();assert page.evaluate('careRead512(s.care512).counts.feed')==old+1
  page.reload(wait_until='load');assert page.evaluate('careRead512(s.care512).counts.feed')==old+1;print('PASS localStorage across reload',flush=True)
  c.set_offline(True);page.reload(wait_until='load');assert page.evaluate('careRead512(s.care512).counts.feed')==old+1;page.evaluate('hmMityLife()');assert page.locator('.mityScene715').count();print('PASS offline reload, saved care, scene',flush=True);b.close()
finally:server.shutdown()
