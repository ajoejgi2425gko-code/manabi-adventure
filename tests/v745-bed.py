from pathlib import Path
import sys
w,h=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (844,390)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate("s.events740={arrival:true,school:true};s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});const n=HMCatalog349.read(s.hmCatalog349);n.owned=[...new Set([...n.owned,'bedrose'])];s.hmCatalog349=n;s.roomFurniture501=true;s.roomFree499=[];roomDecor690()")
 page.locator('[data-category720=bed]').click();page.locator('[data-id=bedrose]').click();page.get_by_role('button',name='おく',exact=True).click()
 page.wait_for_timeout(300)
 assert page.evaluate("roomPositions499().some(v=>v.id==='bedrose')")
 assert page.locator('.roomFree499 .roomPiece499 img[src="assets/bed744-rose.webp"]').count()==1
 page.screenshot(path=str(root/'docs/v745-logs/bed-room.png'))
 page.evaluate("roomStyle349('bedrose')")
 page.wait_for_timeout(250)
 assert page.locator('.preview544 img[src="assets/bed744-rose.webp"]').count()==1
 page.screenshot(path=str(root/'docs/v745-logs/bed-shop.png'))
 assert not errors,errors
 print('PASS owned rose bed placement and shop preview; no JS errors')
 b.close()
