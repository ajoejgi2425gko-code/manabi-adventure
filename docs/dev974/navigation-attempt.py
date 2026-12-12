from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import tempfile
D=Path('/tmp/hm974');s=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(D)));Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 c=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--no-proxy-server']);p=c.new_page()
 for url in [f'http://127.0.0.1:{s.server_port}/index.html',(D/'index.html').as_uri()]:
  try:
   res=p.goto(url,wait_until='domcontentloaded',timeout=8000);print('real',url,res.status if res else None,p.title(),p.evaluate('()=>typeof hmState'),flush=True)
  except Exception as e:print('real fail',url,str(e),flush=True)
 # virtual network route can supply origin if browser permits navigation
 p.route('https://hm-test.invalid/**',lambda route:route.fulfill(status=200,content_type='text/html',body='<title>storage origin</title>'))
 try:
  res=p.goto('https://hm-test.invalid/',timeout=8000);p.evaluate('()=>localStorage.setItem("test974","ok")');print('route',p.title(),p.evaluate('()=>localStorage.getItem("test974")'),flush=True)
 except Exception as e:print('route fail',str(e),flush=True)
 c.close()
