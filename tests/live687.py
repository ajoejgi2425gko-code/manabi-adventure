from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
s=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)));Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--no-proxy-server']);c=b.new_context(viewport={'width':390,'height':900});page=c.new_page();page.set_default_timeout(12000)
 page.goto(f'http://127.0.0.1:{s.server_port}/index.html',wait_until='domcontentloaded');assert page.evaluate('typeof hmPersonalRoom')=='function';print('real HTTP loaded',flush=True)
 page.evaluate("s.hmEconomy={...hmWallet295(),jewels:500};s.hmCatalog349={owned:['rose','sky'],active:{wall:'rose',floor:'sky'}};save()")
 page.reload(wait_until='domcontentloaded');assert page.evaluate('s.hmCatalog349.active.wall')=='rose';print('persistent localStorage reload PASS',flush=True)
 page.evaluate("navigator.serviceWorker.register('sw.js')");page.wait_for_function('navigator.serviceWorker.controller!==null',timeout=90000);print('service worker controller PASS',flush=True)
 c.set_offline(True);page.reload(wait_until='domcontentloaded');page.evaluate('hmPersonalRoom()');assert page.locator('.paint687').count()==2;print('actual offline reload and room PASS',flush=True);b.close()
s.shutdown()
