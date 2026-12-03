from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev737-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(5000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 page.evaluate("let n=hmState();n.completed=['c1e3','c2e2'];n.keepsakes=['aqua','flare'];n.displayKeepsakes=['aqua','flare'];hmSave(n);hmGuestVisit('aqua');s.roomMity735=true;save();hmPersonalRoom()")
 assert page.locator('.friendGuest736').count()==1 and page.locator('.mityGuest734').count()==1
 saved=page.evaluate('JSON.stringify(store)')
 page.close();page=b.new_page(viewport={'width':w,'height':h},service_workers='block');page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort())
 page.set_content(f'<base href="{base}"><script>window.store={saved};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 page.evaluate('hmPersonalRoom()');assert page.locator('.friendGuest736').get_attribute('alt')=='アクア';assert page.locator('.mityGuest734').count()==1
 page.evaluate("addProfile('test737');switchProfile(family.profiles.at(-1).id);hmPersonalRoom()")
 assert page.locator('.friendGuest736').count()==0 and page.locator('.mityGuest734').count()==0
 page.evaluate("switchProfile('first');hmPersonalRoom()")
 assert page.locator('.friendGuest736').count()==1 and page.locator('.mityGuest734').count()==1
 print('PASS fresh document with serialized mock storage and profile isolation');b.close()
