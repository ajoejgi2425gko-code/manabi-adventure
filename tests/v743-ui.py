from pathlib import Path
import sys
w,h=map(int,sys.argv[1:3]) if len(sys.argv)>2 else (844,390)
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':h},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate('hmTitleEnter293()')
 for i in range(3):page.locator('.introDialog740 button').first.click()
 page.wait_for_function("s.eventCG710?.includes('cg-arrival742.webp')")
 assert page.locator('.arrival742').count()==1
 page.screenshot(path=str(root/f'docs/v743-arrival-{w}.png'))
 page.locator('.introDialog740 button').first.click()
 assert page.evaluate('s.events740.arrival')
 page.evaluate('hmDiary()');page.get_by_role('button',name='王国へ ようこそ').click() if page.get_by_role('button',name='王国へ ようこそ').count() else page.locator('.galleryGrid739 button:has(img[src="assets/cg-arrival742.webp"])').click()
 assert page.locator('.galleryFull739').get_attribute('src')=='assets/cg-arrival742.webp'
 page.evaluate("s.hmFirstMagic373=true;hmDiary()")
 page.get_by_role('button',name='おはなし',exact=True).click()
 before=page.evaluate('JSON.stringify(s)')
 page.get_by_role('button',name='はじめての へんしん',exact=True).click()
 page.get_by_role('button',name='へんしん！',exact=True).click()
 page.wait_for_function("document.querySelector('.transformCG743')?.naturalWidth>0");assert page.locator('.transformCG743').get_attribute('src')=='assets/cg-transform743.webp'
 page.wait_for_timeout(850);page.screenshot(path=str(root/f'docs/v743-transform-{w}.png'))
 page.get_by_role('button',name='アルバムへ',exact=True).click()
 assert page.evaluate("s.eventCG710.includes('cg-transform743.webp')")
 import json
 old=json.loads(before);new=page.evaluate('JSON.parse(JSON.stringify(s))');old.pop('eventCG710',None);new.pop('eventCG710',None);assert old==new
 page.evaluate("replayMagic374()");page.get_by_role('button',name='へんしん！',exact=True).click();page.wait_for_function("document.querySelector('.transformCG743')?.naturalWidth>0")
 before=page.evaluate('JSON.stringify(s)');page.get_by_role('button',name='アルバムへ',exact=True).click();assert before==page.evaluate('JSON.stringify(s)')
 page.evaluate("s.friendLooks552={};teaRun357={friend:'flare',served:['fruit','cookie','cake'],finished:true}")
 assert page.evaluate("teaGuest650('flare',true)")=='assets/art743-flare-reaction.webp'
 page.evaluate("s.friendLooks552={flare:1}");assert page.evaluate("teaGuest650('flare',true)")!='assets/art743-flare-reaction.webp'
 page.evaluate("s.friendLooks552={};teaRun357={friend:'luna',served:['fruit','cake','cookie'],finished:true}")
 assert page.evaluate("teaGuest650('luna',true)")=='assets/art743-luna-reaction.webp'
 page.evaluate("teaRun357={friend:'luna',served:['cookie'],finished:false}");assert page.evaluate("teaGuest650('luna',true)")!='assets/art743-luna-reaction.webp'
 page.evaluate("teaRun357=null;firstMagic373()");page.get_by_role('button',name='へんしん！',exact=True).click();page.wait_for_function("document.querySelector('.transformCG743')?.naturalWidth>0");assert page.get_by_role('button',name='つぎへ',exact=True).count()==1
 
 assert not errors,errors
 print('PASS arrival CG unlock, gallery, transform replay, only CG collection changed; repeated replay save unchanged, no JS errors')
 print('PASS reaction restrictions and first-event screen entry',flush=True)
 b.close()
