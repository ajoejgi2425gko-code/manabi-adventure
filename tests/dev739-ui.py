from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':844,'height':390},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 if page.locator('.turn724').is_visible():page.locator('[data-skip724]').click()
 def run(js,sel,name):
  page.evaluate(js);page.locator(sel).first.wait_for(timeout=7000);page.wait_for_timeout(150);assert not errors,errors;page.screenshot(path=str(root/f'docs/dev739-{name}.png'));print('PASS',name,flush=True)
 run('hmLifeHub()','.life734','life');run('hmDiary()','.galleryGrid739','album');assert page.locator('.galleryGrid739 button').count()==8
 run("cgUnlock710('cg-eclipse.webp');cgView710('cg-eclipse.webp')",'.galleryFull739','cg');run('teaAlbum361()','.galleryGrid739','legacy-album');run("s.storyAutoVoice611=false;teaStart357('mity')",'.tea739','tea');page.locator('.teaFood622 button').first.click();assert page.evaluate('teaRun357.served.length')==1
 run("gradeMenu45('2','math')",'.schoolHome739','school');page.locator('.count620 button').first.click();page.locator('.mix691').click();assert page.locator('.teacher739').count();k=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator(f'#choice{k}').click();assert 'すてき' in page.locator('.teacher739').inner_text();run('hmShop()','.shopWelcome735','shop');assert 'きらら' in page.locator('.shopWelcome735').inner_text();assert not errors,errors;b.close()
