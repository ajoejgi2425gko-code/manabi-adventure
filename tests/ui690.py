from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block'); page.set_default_timeout(8000); errors=[]; failed=[]; loaded=set()
 page.on('pageerror',lambda e:errors.append(str(e)));page.on('requestfailed',lambda r:failed.append(r.url));page.on('response',lambda r:loaded.add(r.url) if r.status==200 else None)
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 assert page.evaluate("[...document.styleSheets].some(s=>s.href?.includes('ui687.css'))")
 page.evaluate("s.hmEconomy={...hmWallet295(),jewels:500};s.storyAutoVoice611=false;hmShop()")
 assert page.locator('.shopCategories690 button').count()==4;assert page.locator('.shop297 button').filter(has_text='お店を みる').count()==0
 if w==390:page.screenshot(path=str(root/'docs/dev690-shop.png'),full_page=True)
 page.locator('.shopCategories690 button').nth(1).click();page.wait_for_timeout(250)
 def check(sel,file):
  url=page.locator(sel).first.evaluate('(e)=>getComputedStyle(e).backgroundImage');assert base+'assets/'+file in url,url
  assert page.evaluate('(url)=>new Promise((res,rej)=>{let i=new Image;i.onload=()=>res(i.naturalWidth>0);i.onerror=rej;i.src=url})',base+'assets/'+file)
 for id,file in [('moon','finish687-wall-moon.webp'),('aqua','finish690-wall-aqua.webp'),('lemon','finish690-wall-lemon.webp'),('wallpattern1','wallpattern1.webp')]:
  page.evaluate(f"roomStyle349('{id}')");check('.finishPreview547 .finishWall643',file)
 page.evaluate("roomStyle349('moon')");page.wait_for_timeout(300);check('.sample687.wall','finish687-wall-rose.webp')
 if w==390:page.screenshot(path=str(root/'docs/dev690-wall.png'),full_page=True)
 page.evaluate("buy349('moon');hmPersonalRoom()")
 assert page.evaluate('hmWallet295().jewels')==440;assert page.locator('.room348 > button').count()==3;check('.roomFree499 .finishWall643','finish687-wall-moon.webp')
 if w==390:page.screenshot(path=str(root/'docs/dev690-room.png'),full_page=True)
 page.locator('button[onclick="roomDecor690()"]').click();page.locator('button[onclick="ownedFinish690(\'wall\')"]').click();assert page.locator('.ownedChoices690 button').count()==2
 page.locator('button[onclick="equipFinish690(\'wall\',\'original\')"]').click();assert page.evaluate("!s.hmCatalog349.active.wall&&s.hmCatalog349.owned.includes('moon')")
 page.locator('button[onclick="equipFinish690(\'wall\',\'moon\')"]').click();assert page.evaluate('hmWallet295().jewels')==440;check('.roomFree499 .finishWall643','finish687-wall-moon.webp')
 for id,file in [('floorpattern4','floorpattern4.webp'),('snow','finish690-floor-snow.webp')]:
  page.evaluate(f"roomShop690('{id}')");check('.finishPreview547 .finishFloor643',file);check('.finishPreview547 .finishWall643','finish687-wall-moon.webp')
 page.evaluate("buy349('snow');hmPersonalRoom()");check('.roomFree499 .finishFloor643','finish690-floor-snow.webp');assert page.evaluate('hmWallet295().jewels')==380
 page.evaluate('hmMityLife()');assert page.locator('.care690 .care512 .mity287Stage').count()==1;assert page.locator('.care690 > button[onclick="hmPersonalRoom()"]').count()==0
 for k in ['feed','wash','play','sleep']:
  page.locator(f'button[onclick="careAct512(\'{k}\')"]').click();page.wait_for_timeout(180);img=page.locator('.care690 .hmScene img').first;assert img.evaluate('(e)=>e.decode().then(()=>e.naturalWidth>0)');box=img.bounding_box();assert box['y']>=-1 and box['y']+box['height']<=740,box
  btn=page.locator(f'button[onclick="careAct512(\'{k}\')"]');box=btn.bounding_box();assert box['y']>=-1 and box['y']+box['height']<=740,box
 if w==390:page.screenshot(path=str(root/'docs/dev690-care.png'))
 page.locator('.careBack690').click();assert page.locator('.choices301').count()>0
 page.evaluate('hmPersonalRoom();roomWardrobe682()');assert page.locator('.roomWardrobe682 .choices301 button').count()==3
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors
 assert not [u for u in failed if 'finish' in u or 'pattern' in u],failed
 assert base+'assets/finish690-floor-snow.webp' in loaded
 print(w,'external CSS, shop navigation, real image requests, purchase/re-equip, care face & controls, wardrobe PASS',flush=True);b.close()
