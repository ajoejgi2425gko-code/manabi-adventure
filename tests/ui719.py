from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev719-logs';out.mkdir(exist_ok=True)
w,h=map(int,sys.argv[1:]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True);errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.set_default_timeout(5000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def snap(n):page.screenshot(path=str(out/f'{n}-{w}x{h}.png'),animations='disabled',timeout=8000)
 def check(sel):
  assert page.locator(sel).count(),sel
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errs,errs
 def bounds(sel):return page.locator(sel).evaluate('e=>{let r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]}')
 page.evaluate('s.storyAutoVoice611=false;home()');check('.home719');snap('home-new');page.locator('.schoolLaunch719').click();check('.academy718');print('PASS home -> school',flush=True)
 page.evaluate('hmStart(HMCore.episodes[0].id)');check('.story719');snap('story-new');page.locator('.story285Controls button').last.click();check('.story719');assert page.evaluate('hmRun.line')==1;print('PASS story next',flush=True)
 page.evaluate('playRoom()');check('.closet719');snap('closet');page.locator('[data-coord705]').click();check('.coord719');assert page.locator('.partThumb719').count()==9;
 if w>h:
  assert page.locator('.coordRow704:visible').count()==1
  for t in ('pbl' if w==844 else 'l'):
   for sk in ('pbl' if w==844 else 'p'):
    for sh in ('pbl' if w==844 else 'b'):
     for i,c in enumerate([t,sk,sh]):
      page.locator('.partTabs719 button').nth(i).click();page.locator(f'[data-part704="{i}"][data-color704="{c}"]').click()
     assert page.evaluate('HMCoord706.decode(roomDraft638)')==t+sk+sh
  page.locator('.partTabs719 button').first.click()
 page.locator('[data-part704="0"][data-color704="l"]').click();assert page.locator('[data-part704="0"][data-color704="l"]').get_attribute('aria-pressed')=='true';snap('coord');page.locator('.coordCommit715').click();assert page.evaluate('HMCoord706.decode(s.hmRoomCoord638)[0]')=='l';print('PASS wardrobe colour image and commit',flush=True)
 page.evaluate("s.roomFree499=[{id:'rug565',x:50,y:80,scale:1},{id:'chandelier565',x:50,y:20,scale:1}];s.roomFurniture501=true;roomEdit348()")
 check('.roomEditScene715');before=page.evaluate('roomPositions499()');snap('room-before');page.locator('.roomSpace719 button').click();check('.roomEditScene715');after=page.evaluate('roomPositions499()');assert len(after)==len(before) and all(a['scale']<b['scale'] for a,b in zip(after,before));snap('room-compact');page.locator('#roomUndo499').click();assert page.evaluate('roomPositions499()')==before;print('PASS compact + exact undo',flush=True);b.close()
