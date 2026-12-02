from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text(); w=int(sys.argv[1]) if len(sys.argv)>1 else 390
base='http://hm.test/game/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':w,'height':740},service_workers='block');page.set_default_timeout(8000); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  path=root/r.request.url.split(base,1)[1].split('?',1)[0];r.fulfill(path=str(path)) if path.is_file() else r.abort()
 page.route(base+'**',route)
 page.set_content(f'<base href="{base}"><script>window.store={{}};Object.defineProperty(window,"localStorage",{{value:{{getItem(k){{return store[k]??null}},setItem(k,v){{store[k]=v}},removeItem(k){{delete store[k]}}}}}});window.confirm=()=>true;window.alert=()=>{{}};</script>'+html,wait_until='load',timeout=30000)
 for n in [0,1]:
  page.evaluate(f'englishPreview70({n})');assert page.locator('.englishArt699').count()==6
  assert page.locator('.englishArt699').evaluate_all('(xs)=>Promise.all(xs.map(x=>x.decode())).then(()=>true)')
  page.evaluate(f'englishStart70({n})')
  for i in range(6):
   assert page.locator('.englishArt699').evaluate_all('(xs)=>Promise.all(xs.map(x=>x.decode())).then(()=>true)')
   page.evaluate('englishPick70(eng70.options.indexOf(eng70.qs[eng70.i]))');page.evaluate('englishNext70()')
 page.evaluate("s.grade='1';start('book17')");assert page.locator('.wordGroup700 img').count()>0
 assert page.locator('.wordGroup700 img').evaluate_all('(xs)=>Promise.all(xs.map(x=>x.decode())).then(()=>true)')
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2');assert not errors,errors
 print(w,'English 12 questions, candy decode PASS');b.close()
