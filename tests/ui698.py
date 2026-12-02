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
 page.evaluate("s.storyAutoVoice611=false;s.limit=999;s.hmCampaign=HMCore.read({completed:HMCore.episodes.map(e=>e.id)});save()")
 page.evaluate("paradeStart156()")
 for i in range(4):
  assert page.locator('button[onclick^="paradePick156"] img').count()==page.evaluate('parade156.tasks[parade156.i].a.length')
  page.evaluate('paradePick156((parade156.tasks[parade156.i].right?parade156.tasks[parade156.i].a.length-parade156.tasks[parade156.i].rank:parade156.tasks[parade156.i].rank-1))');page.evaluate('paradeNext156()')
 page.evaluate('busStart157()');assert page.locator('img[src="assets/study694-rabbit.webp"]').count()==page.evaluate('bus157.tasks[0][0]')
 page.evaluate("teaStart357('mity');bakeStart359()")
 assert page.locator('button[onclick^="bakeAdd359"] img').count()==3
 page.wait_for_function("Array.from(document.querySelectorAll('button[onclick^=bakeAdd359] img')).every(i=>i.complete&&i.naturalWidth>0)")
 page.screenshot(path='/tmp/hm698logs/bake-'+str(w)+'.png')
 page.evaluate("for(const k of HMBake359.ingredients)bakeAdd359(k);bakeFinish359();bakeServe359();teaServe357('cookie');teaServe357('fruit')")
 assert page.evaluate('HMMemory361.read(s.hmTeaMemory361).length===1')
 assert not errors,errors
 print(w,'animal parade, bus image count, baking images and completion PASS');b.close()
