from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev722-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(5000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check():
  assert page.locator('.room720').count(),errs
  assert not errs,errs
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert page.locator('.roomFree499').is_visible()
 page.evaluate("s.storyAutoVoice611=false;const n720=HMCatalog349.read(s.hmCatalog349);n720.owned=[...new Set([...n720.owned,...Object.keys(HMCatalog349.items)])];s.hmCatalog349=n720;s.roomFree499=[{id:'rug565',x:50,y:80,scale:1},{id:'chandelier565',x:50,y:20,scale:1}];s.roomFurniture501=true;roomDecor690()")
 check();snap('room');assert page.locator('[data-category720]').count()==9
 page.locator('[data-category720=bed]').click();check();assert page.locator('[data-id=bedrose]').count()==1;page.locator('[data-id=bedrose]').click();check();r=page.locator('.roomFree499').bounding_box();page.mouse.click(r['x']+r['width']*.26,r['y']+r['height']*.73);check();assert page.evaluate("roomPositions499().some(x=>x.id==='bedrose')");snap('bed');page.locator('#roomUndo499').click();assert not page.evaluate("roomPositions499().some(x=>x.id==='bedrose')")
 page.locator('[data-category720=wall]').click();page.locator('[data-finish720=rose]').click();check();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.wall')=='rose';snap('wall');page.locator('#roomUndo499').click();assert page.evaluate('!HMCatalog349.read(s.hmCatalog349).active.wall')
 page.locator('[data-category720=floor]').click();page.locator('[data-finish720=sky]').click();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.floor')=='sky';snap('floor')
 page.get_by_role('button',name='ひろく みる').click();assert page.locator('.roomViewOnly720').count();assert not page.locator('.roomTray720').is_visible();snap('wide-view');page.get_by_role('button',name='かぐを えらぶ').click();assert page.locator('.roomTray720').is_visible()
 page.locator('[data-category720=furniture]').click();before=page.evaluate('roomPositions499()');page.get_by_role('button',name='かぐを まとめる').click();assert all(a['scale']<c['scale'] for a,c in zip(page.evaluate('roomPositions499()'),before));page.locator('#roomUndo499').click();assert page.evaluate('roomPositions499()')==before
 page.locator('[data-category720=wall]').click();page.locator('[data-finish720=rose]').click();page.locator('[data-category720=floor]').click();page.locator('[data-finish720=cream]').click();page.evaluate("roomPick499='bedrose';roomOpen61()");assert page.locator('[data-category720=bed][aria-pressed=true]').count();page.locator('.place721').click();assert page.evaluate("roomPositions499().some(x=>x.id==='bedrose')");snap('room721');page.locator('#roomUndo499').click();assert not page.evaluate("roomPositions499().some(x=>x.id==='bedrose')");page.locator('#roomUndo499').click();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.floor')=='sky';page.locator('#roomUndo499').click();assert not page.evaluate('HMCatalog349.read(s.hmCatalog349).active.wall');print('PASS mixed 3-step undo, selected category and place',flush=True)
 page.locator('.roomDone498').click();assert page.locator('.roomScene715').count();assert not errs,errs;print(f'PASS {w}x{h}: categories/placement/undo/wall/floor/preview/compact/return; no JS errors',flush=True);b.close()
