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
 page.evaluate('s.hmCampaign={completed:HMCore.episodes.map(e=>e.id)};s.hmRoomCoord638="lbp";friendDress552("aqua",2);friendshipOpen510("aqua")')
 assert page.locator('.sceneView715 .hmScene img').first.get_attribute('src').endswith('lbp.webp')
 assert page.locator('.sceneView715 .hmScene img').nth(1).get_attribute('src')==page.evaluate('"assets/"+friendLook552("aqua")')
 shot('outfit-friend');page.locator('button[onclick="friendshipPick510(1)"]').click();page.locator('button[onclick="friendshipFinish510()"]').click()
 page.evaluate('friendshipOpen510("aqua")');page.locator('button[onclick="friendshipPick510(0)"]').click();page.locator('.hmCG259 img').evaluate('e=>e.decode()');page.wait_for_function('cgRead710(s.eventCG710).includes("cg-friend-aqua.webp")');shot('friend-cg');page.locator('button[onclick="friendshipFinish510()"]').click();assert page.evaluate('hmState().friendship510.aqua.length')==2
 page.evaluate('friendshipReplay540("aqua",1)');page.locator('button[onclick="friendshipPick510(1)"]').click();page.locator('button[onclick="friendshipFinish510()"]').click();assert page.evaluate('hmState().friendship510.aqua.length')==2;assert page.evaluate('cgRead710(s.eventCG710).filter(x=>x==="cg-friend-aqua.webp").length')==1
 print('PASS chosen outfits, event CG unlock and replay',flush=True)
 page.evaluate('hmEarn295(500,30);roomShop690("rose")');assert page.locator('.shopAction716').count()==1;page.locator('button[onclick="buy349(\'rose\')"]').click();assert page.evaluate('HMCatalog349.read(s.hmCatalog349).owned.includes("rose")');assert page.locator('.purchase360').count()==1;page.evaluate('hmShop()');page.locator('button[onclick="dressRoom644()"]').click();assert page.locator('.sceneTop715 button[onclick="hmShop()"]').count()==1;page.locator('button[onclick="dressRoom644(2)"]').click();assert page.locator('.sceneView715 img').get_attribute('src').endswith('dress644-2.webp');page.locator('button[onclick="dressBuy644(2)"]').click();assert page.evaluate('s.hmDressActive644===2');assert page.locator('.dressStage284 img').get_attribute('src').endswith('dress644-2.webp');page.evaluate('hmPersonalRoom()');assert page.locator('.roomPortrait529 img').get_attribute('src').endswith('dress644-2.webp');print('PASS fixed room purchase, shop-origin dress selection purchase',flush=True)
 for tab,k in [('math','book3'),('lang','kanji')]:
  page.evaluate(f'gradeMenu45("2","{tab}");start("{k}")');assert page.locator('.rehearsal712').get_attribute('data-subject716')==('math' if tab=='math' else 'language');assert page.locator('.spellRune716').count()==0
  wrong=page.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)');page.locator(f'#choice{wrong}').click();assert page.locator('.spellRune716').count()==0;correct=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator(f'#choice{correct}').click();assert page.locator('.spellRune716').inner_text()==str(page.evaluate('session.q.c'));page.wait_for_timeout(700);page.screenshot(path=str(out/f'spell-{tab}{w}.png'));page.locator('#next button').click();assert page.locator('.spellRune716').count()==0
 print('PASS math/language answer-linked spell feedback, no early reveal',flush=True);assert not errors,errors;b.close()
