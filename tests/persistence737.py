from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import tempfile
root=Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start();url='http://hm.test/game/index.html'
with sync_playwright() as p,tempfile.TemporaryDirectory() as d:
 def launch():return p.chromium.launch_persistent_context(d,executable_path='/usr/bin/chromium',args=['--no-sandbox'],viewport={'width':844,'height':390},service_workers='block')
 def openpage(c):
  page=c.pages[0];page.route('http://hm.test/game/**',lambda r:r.fulfill(path=str(root/r.request.url.split('/game/',1)[1].split('?',1)[0])) if (root/r.request.url.split('/game/',1)[1].split('?',1)[0]).is_file() else r.abort());page.goto(url,wait_until='load',timeout=60000);page.evaluate('home()');return page
 c=launch();page=openpage(c);page.evaluate("let n=hmState();n.completed=['c1e3','c2e2'];n.keepsakes=['aqua','flare'];n.displayKeepsakes=['aqua','flare'];hmSave(n);hmGuestVisit('aqua');s.roomMity735=true;save();hmPersonalRoom()")
 assert page.locator('.friendGuest736').count()==1 and page.locator('.mityGuest734').count()==1;c.close()
 c=launch();page=openpage(c);page.evaluate('hmPersonalRoom()');assert page.locator('.friendGuest736').get_attribute('alt')=='アクア';assert page.locator('.mityGuest734').count()==1
 page.evaluate("addProfile('test737');switchProfile(family.profiles.at(-1).id);hmPersonalRoom()")
 assert page.locator('.friendGuest736').count()==0 and page.locator('.mityGuest734').count()==0
 page.evaluate("switchProfile('first');hmPersonalRoom()")
 assert page.locator('.friendGuest736').count()==1 and page.locator('.mityGuest734').count()==1
 c.close();print('PASS real browser storage, restart, profile isolation')
server.shutdown()
