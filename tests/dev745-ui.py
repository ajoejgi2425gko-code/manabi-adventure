from pathlib import Path
import sys
w,h=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (844,390)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate("s.events740={arrival:true,school:true};home();s.eventCG710=['cg-arrival742.webp']")
 page.evaluate('hmDiary()');page.locator('.galleryGrid739 button:has(img[src="assets/cg-arrival742.webp"])').click()
 page.locator('.galleryHead739 button').filter(has_text='×').click();page.locator('.galleryHead739 button').filter(has_text='×').click()
 assert page.locator('.sceneHome714').count()==1
 page.evaluate("s.friendLooks552={};teaRun357={friend:'luna',served:['cookie'],finished:false}")
 assert page.evaluate("teaGuest650('luna',true)")=='assets/art745-luna-cheer.webp'
 page.evaluate("s.friendLooks552={luna:1}");assert page.evaluate("teaGuest650('luna',true)")!='assets/art745-luna-cheer.webp'
 page.evaluate("s.friendLooks552={};teaRun357={friend:'luna',served:['fruit','cake','cookie'],finished:true}");assert page.evaluate("teaGuest650('luna',true)")=='assets/art743-luna-reaction.webp'
 page.evaluate("teaRun357=null;hmDiary()")
 assert page.locator('.galleryGrid739 button').first.bounding_box()['height']>=64
 page.screenshot(path=str(root/f'docs/dev745-gallery-{w}.png'))
 assert not errors,errors
 print('PASS gallery return, thumbnail sizing, Luna reaction selection, costume guard and existing completion reaction')
 b.close()
