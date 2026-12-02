from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':740},service_workers='block');page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 page.on('pageerror',lambda e: print('PAGEERROR',e,flush=True))
 page.evaluate("s.storyAutoVoice611=false;gradeMenu45('1','lang')")
 assert page.locator('.academyNav291').count()==0
 assert page.locator('.kanji711').count()==1
 assert page.locator('.kanji711 button').count()>=3
 assert page.locator('.book711').count()==1
 assert page.locator('.free691').is_visible()
 page.screenshot(path=str(root/'docs/dev711-logs/kanji390.png'),full_page=True)
 page.locator('.kanji711 button').filter(has_text='かんじを かく').click();assert page.locator('.craft17').count()==1
 page.evaluate('leaveStudy630()');assert page.locator('.kanji711').count()==1
 page.evaluate("gradeMenu45('2','math')")
 assert page.locator('.difficulty691').is_visible()
 page.locator('.difficulty691 button').nth(0).click();page.locator('.count620 button').nth(1).click()
 page.locator('.book711 summary').click();page.locator('.book711 select').nth(0).select_option('東京書籍');page.locator('.book711 select').nth(1).select_option('2026')
 assert page.locator('.bookUnit711').count()>=17
 page.screenshot(path=str(root/'docs/dev711-logs/book390.png'),full_page=True)
 page.locator('.bookUnit711 button').first.click();assert page.locator('.lessonMagic711').count()==1;assert page.evaluate('session.count610')==10
 page.evaluate('answer(session.q.opts.indexOf(session.q.c))');assert page.locator('.lessonMagic711.spell711').count()==1
 page.screenshot(path=str(root/'docs/dev711-logs/spell390.png'),full_page=True)
 page.evaluate("leaveStudy630();gradeMenu45('2','math')");page.locator('.mix691').click();assert page.evaluate('session.mix691.length')==10
 page.evaluate('leaveStudy630();roomShop690("bedrose")');assert page.locator('.preview544 img').get_attribute('src')=='assets/bed711-pink.webp';page.screenshot(path=str(root/'docs/dev711-logs/bed390.png'),full_page=True)
 page.evaluate('roomShop690("petbed")');assert page.locator('.preview544 img').get_attribute('src')=='assets/furniture-petbed.webp';page.screenshot(path=str(root/'docs/dev711-logs/pet390.png'),full_page=True)
 page.evaluate("s.hmCatalog349={...HMCatalog349.read(s.hmCatalog349),owned:['bedrose','petbed']}");assert page.evaluate("roomCatalog499().find(x=>x.id==='bedrose').art")=='assets/bed711-pink.webp'
 print('PASS unified menu, kanji writing and return, textbook mapping, count/difficulty, magic effect, mixed practice, bed previews and owned catalog',flush=True)
 for g in ['prep','1','2','3','4','5','6']:
  for t in ['math','lang','social','science','english']:
   page.evaluate(f"gradeMenu45('{g}','{t}')");assert page.locator('.academy711').count()==1;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),(g,t)
 print('PASS all 35 grade/subject menu combinations at 390px',flush=True)
 b.close()
