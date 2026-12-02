from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];base='http://hm.test/game/'
width=int(sys.argv[1]) if len(sys.argv)>1 else 390;height={320:640,390:740,768:900,1280:720}[width]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':width,'height':height},service_workers='block');page.route(base+'**',lambda r:r.fulfill(path=str(root/r.request.url.split(base,1)[1].split('?',1)[0])) if (root/r.request.url.split(base,1)[1].split('?',1)[0]).is_file() else r.abort());page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{configurable:true,value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});</script>'+(root/'index.html').read_text(),wait_until='load',timeout=60000)
 for name,cmd in [('home','home()'),('tea','teaMenu357();teaStart357("mity")')]:
  page.evaluate(cmd); page.wait_for_timeout(200);page.screenshot(path=str(root/'docs/dev714-logs'/f'{name}{width}.png')); print(name,width,flush=True);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  if name=='home':
   assert page.locator('.sceneHome714').count()==1
   page.locator('button[onclick="hmPractice295()"]').click();assert page.locator('.academy711').count()==1
   page.evaluate('home()');page.locator('button[onclick="hmIntroSkip302()"]').click();assert page.locator('.sceneHome714').count()==1
   page.locator('button[onclick="hmStart(\'c1e1\')"]').click();assert page.locator('.story707').count()==1
  else:
   assert page.locator('.sceneTea714').count()==1
   for food in ['cake','cookie','fruit']:
    page.locator(f'button[onclick="teaServe357(\'{food}\')"]').click()
   assert page.evaluate('teaRun357.finished');page.screenshot(path=str(root/'docs/dev714-logs/teaDone390.png'))
 print('PASS home school, intro skip, story, tea three foods',flush=True);b.close()
