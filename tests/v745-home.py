from pathlib import Path
import sys
w,h=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (844,390)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate("s.events740={arrival:true,school:true};home()")
 page.wait_for_timeout(300)
 print(page.locator('.home744 .portrait230 img').get_attribute('src'))
 print(page.locator('.home744 .homeRibbon744').bounding_box(),page.locator('.home744 .homeMity744').bounding_box())
 before=page.evaluate('JSON.stringify(s)')
 page.get_by_role('button',name='リボンちゃんに はなしかける').click()
 assert page.locator('.homeSpeech744').is_visible()
 assert 'リボン' in page.locator('.homeSpeech744').inner_text()
 page.screenshot(path=str(root/f'docs/v745-logs/home-{w}.png'))
 page.get_by_role('button',name='ミティに はなしかける').click()
 assert 'ミティ' in page.locator('.homeSpeech744').inner_text()
 assert before==page.evaluate('JSON.stringify(s)')
 page.wait_for_timeout(2800)
 assert not page.locator('.homeSpeech744').is_visible()
 assert page.locator('.homeMity744 img').get_attribute('src')=='assets/mity-normal.webp'
 assert not errors,errors
 print('PASS home touch, character reaction, reset, save unchanged; no JS errors')
 b.close()
