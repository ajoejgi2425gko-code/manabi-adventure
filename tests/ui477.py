from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  for w in [320,390,768]:
   page=b.new_page(viewport={'width':w,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='load');page.wait_for_timeout(500)
   assert page.evaluate('typeof HMCore!=="undefined"'); assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'); assert not errors,errors
   print(w,'HTTP startup PASS',flush=True);page.close()
  b.close()
finally:server.shutdown()
