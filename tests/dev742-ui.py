from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':844,'height':390},service_workers='block');errors=[];page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 page.evaluate('hmTitleEnter293()')
 for i in range(3):page.locator('.introDialog740 button').first.click()
 page.wait_for_function("s.eventCG710?.includes('cg-arrival742.webp')")
 assert page.locator('.arrival742').count()==1
 page.screenshot(path=str(root/'docs/dev742-arrival.png'))
 page.locator('.introDialog740 button').first.click()
 assert page.evaluate('s.events740.arrival')
 page.evaluate('hmDiary()');page.get_by_role('button',name='王国へ ようこそ').click() if page.get_by_role('button',name='王国へ ようこそ').count() else page.locator('.galleryGrid739 button:has(img[src="assets/cg-arrival742.webp"])').click()
 assert page.locator('.galleryFull739').get_attribute('src')=='assets/cg-arrival742.webp'
 page.evaluate("s.hmFirstMagic373=true;hmDiary()")
 page.get_by_role('button',name='おはなし',exact=True).click()
 before=page.evaluate('JSON.stringify(s)')
 page.get_by_role('button',name='はじめての へんしん',exact=True).click()
 page.get_by_role('button',name='へんしん！',exact=True).click()
 assert page.locator('.magicDone742 img').get_attribute('src')=='assets/ch-ribbon-magic.webp'
 page.wait_for_timeout(850);page.screenshot(path=str(root/'docs/dev742-transform.png'))
 page.get_by_role('button',name='アルバムへ',exact=True).click()
 assert before==page.evaluate('JSON.stringify(s)')
 assert not errors,errors
 print('PASS arrival CG unlock, gallery, transform replay, save unchanged, no JS errors')
 print('EPISODES '+page.evaluate('JSON.stringify(HMCore.episodes.map(e=>({id:e.id,title:e.title,scene:e.scene,lines:e.lines.map(l=>l[0]+"："+l[1])})))'))
 b.close()
