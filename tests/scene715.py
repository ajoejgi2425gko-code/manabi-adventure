from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev715-logs';out.mkdir(exist_ok=True)
w=int(sys.argv[1]);h={320:640,390:740,768:900,1280:720}[w]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(4000)
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 def bounds(name):
  for sel in ['.scene715','.sceneView715','.sceneControls715','.sceneTop715']:
   r=page.locator(sel).bounding_box();assert r and r['width']>0 and r['height']>0 and r['x']>=-1 and r['y']>=-1 and r['y']+r['height']<=h+2,(name,sel,r)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');assert not errors,errors
 def shot(name):
  page.wait_for_timeout(200);bounds(name);page.screenshot(path=str(out/f'{name}{w}.png'))
 page.evaluate('hmMityLife()');shot('mity');before=page.evaluate('careRead512(s.care512).counts.feed');page.locator('button[onclick="careAct512(\'feed\')"]').click();assert page.evaluate('careRead512(s.care512).counts.feed')==before+1;shot('care');page.locator('button[onclick="careTalk518()"]').click();bounds('talk');print('PASS care feed talk',flush=True)
 page.evaluate('hmPersonalRoom()');shot('room');page.locator('button[onclick="roomWardrobe682()"]').click();shot('closet');page.locator('[data-coord705]').click();shot('coord');page.locator('[data-part704="0"][data-color704="l"]').click();page.locator('[data-part704="1"][data-color704="b"]').click();page.locator('[data-part704="2"][data-color704="p"]').click();assert 'むらさき' in page.locator('.coordCaption704').inner_text();shot('changed');page.locator('button[onclick="roomCoordSave638()"]').click();assert page.evaluate('HMCoord706.decode(s.hmRoomCoord638)')=='lbp';assert page.locator('.dressStage284 img').get_attribute('src').endswith('lbp.webp');bounds('saved closet');print('PASS wardrobe choose save',flush=True)
 page.evaluate('hmPersonalRoom()');assert page.locator('.roomPortrait529 img').get_attribute('src').endswith('lbp.webp');page.locator('button[onclick="roomDecor690()"]').click();shot('decor');page.locator('button[onclick="ownedFinish690(\'wall\')"]').click();shot('wall');page.locator('button[onclick="equipFinish690(\'wall\',\'original\')"]').click();bounds('wall switch');page.locator('button[onclick="roomDecor690()"]').click();page.locator('button[onclick="roomEdit348()"]').click();shot('edit');stage=page.locator('.roomFree499');r=stage.bounding_box();assert abs(r['width']-r['height'])<2;page.locator('.roomChoices499 button').first.click();stage.click(position={'x':r['width']*.6,'y':r['height']*.75});assert page.evaluate('roomPositions499().length')>0;shot('placed');page.locator('button[onclick="roomExit348()"]').click();assert page.locator('.roomScene715').count()==1;assert not errors,errors;print('PASS room decor wall furniture place return',flush=True)
 b.close()
