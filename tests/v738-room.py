from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/v738-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(6000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'ui727-{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check():assert not errs,errs;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
 prompt=page.locator('.turn724');assert prompt.is_visible()==(h>w)
 if h>w:
  snap('rotate');page.evaluate("document.documentElement.requestFullscreen=()=>Promise.reject(Error('unsupported'));Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(Error('unsupported')),configurable:true})");page.locator('[data-turn724]').click();assert 'じどうかいてん' in page.locator('.turnNote724').inner_text();page.locator('[data-skip724]').click();assert not prompt.is_visible()
 else:assert not prompt.is_visible()
 page.evaluate("home()")
 assert page.locator(".fullscreen724").count()==1
 snap("home")
 page.evaluate("window.lock724Calls=[];document.documentElement.requestFullscreen=()=>Promise.resolve();Object.defineProperty(screen.orientation,'lock',{value:(x)=>{lock724Calls.push(x);return Promise.resolve()},configurable:true})")
 page.locator(".fullscreen724").click();page.wait_for_timeout(100);assert page.evaluate("lock724Calls") == ["landscape"]
 if h>w:page.locator("[data-skip724]").click()
 page.evaluate("s.storyAutoVoice611=false;const n724=HMCatalog349.read(s.hmCatalog349);n724.owned=[...new Set([...n724.owned,...Object.keys(HMCatalog349.items)])];delete n724.active.wall;delete n724.active.floor;s.hmCatalog349=n724;s.roomFree499=[{id:'rug565',x:50,y:82,scale:.8},{id:'chandelier565',x:50,y:20,scale:1}];s.roomFurniture501=true;roomDecor690()")
 check();stage=page.locator('.roomFree499');assert stage.is_visible();r=stage.bounding_box();ratio=r['width']/r['height'];assert abs(ratio-(1672/941 if w>h else 1))<.03,(r,ratio)
 assert page.locator('[data-category720]').count()==9
 snap('room');page.locator('[data-category720=bed]').click();page.locator('[data-id=bedrose]').click();page.locator('.place721').click();assert page.evaluate("roomPositions499().some(x=>x.id==='bedrose')");snap('bed');before=page.evaluate('JSON.stringify(roomPositions499())')
 if w>h:
  page.locator('.roomLayout724').click();assert not page.locator('.panorama724').count();assert page.evaluate('JSON.stringify(roomPositions499())')==before;page.locator('.roomLayout724').click();assert page.locator('.panorama724').count();assert page.evaluate('JSON.stringify(roomPositions499())')==before
 page.locator('[data-category720=wall]').click();page.locator('[data-finish720=rose]').click();assert not page.locator('.panorama724').count();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.wall')=='rose';snap('wall');page.locator('#roomUndo499').click();assert page.locator('.panorama724').count();assert page.evaluate('JSON.stringify(roomPositions499())')==before
 page.locator('[data-category720=floor]').click();page.locator('[data-finish720=sky]').click();assert not page.locator('.panorama724').count();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.floor')=='sky';page.locator('#roomUndo499').click();assert page.locator('.panorama724').count()
 
 for i in range(1,9):
  page.locator('[data-category720=wall]').click();page.locator(f'[data-finish720=wallpattern{i}]').click();assert page.locator('.panorama724').count();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.wall')==f'wallpattern{i}'
  page.locator('[data-category720=floor]').click();page.locator(f'[data-finish720=floorpattern{i}]').click();assert page.locator('.panorama724').count();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).active.floor')==f'floorpattern{i}'
  if i in (1,4,8):snap(f'pattern{i}')
  page.locator('#roomUndo499').click();page.locator('#roomUndo499').click()
 page.get_by_role('button',name='ひろく みる').click();assert not page.locator('.roomTray720').is_visible();snap('view');assert page.locator('.roomFloat727').is_visible() if w>h else not page.locator('.roomFloat727').is_visible();page.get_by_role('button',name='かぐを えらぶ').click();assert page.locator('.roomTray720').is_visible();page.locator('.roomDone498').click();assert page.locator('.roomScene715.panorama724').count();snap('personal');check()
 if w>h:
  page.set_viewport_size({'width':h,'height':w});page.wait_for_timeout(150);assert prompt.is_visible();page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(150);assert not prompt.is_visible();assert page.evaluate('JSON.stringify(roomPositions499())')==before
 print(f'PASS {w}x{h}: orientation prompt/fallback, panorama/native ratio, 9 categories, placement, legacy finishes, undo, room return, save data unchanged on view switch',flush=True);b.close()
