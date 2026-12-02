from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/';out=root/'docs/dev716-logs';out.mkdir(exist_ok=True)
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
 page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};hmFriendClub()')
 for f in ('aqua','flare','flora','luna','stella'):
  page.locator(f'button[onclick="friendshipOpen510(\'{f}\')"]').click();bounds('friend start');shot('friend-'+f);page.locator('button[onclick="friendshipPick510(0)"]').click();assert page.locator('.friendReply512').count()==1;shot('reply-'+f);page.locator('button[onclick="friendshipFinish510()"]').click();assert page.evaluate(f'hmState().friendship510.{f}.length')==1;page.evaluate('hmFriendClub()')
 print('PASS 5 friends choice/response/save',flush=True)
 page.evaluate('hmShop()');shot('shop');assert page.locator('.shopItem297').count()==3;page.locator('button[onclick="hmSetGoal297(\'lamp\')"]').click();assert page.evaluate('hmGoal297()')=='lamp';page.evaluate('hmEarn295(100,30);hmShop()');page.locator('button[onclick="hmConfirm297(\'lamp\')"]').click();page.locator('button[onclick="hmJewelBuy295(\'lamp\')"]').click();assert page.evaluate('hmState().kingdom.owned.includes("lamp") && hmGoal297()===null');print('PASS goal purchase',flush=True)
 page.evaluate('roomShop690("rose")');shot('roomshop');assert page.locator('.sceneView715 .roomFree499').count()==1;page.evaluate('dressRoom644()');shot('dress');assert page.locator('.sceneView715 img').count()==1;page.evaluate('hmDressShop314()');shot('magicdress');assert not errors,errors;print('PASS room preview/dress preview',flush=True)
 b.close()
