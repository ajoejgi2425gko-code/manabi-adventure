from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,json
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
shim='<script>const mem772={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>mem772[k]??null,setItem:(k,v)=>mem772[k]=String(v),removeItem:k=>delete mem772[k]}});window.confirm=()=>true;window.alert=()=>{};</script>'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(844,390),(667,375),(1366,768)]:
  if len(sys.argv)>1 and int(sys.argv[1])!=width:continue
  errors=[];p=b.new_page(viewport={'width':width,'height':height},service_workers='block');p.set_default_timeout(5000);p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=unquote(urlsplit(r.request.url).path).lstrip('/')
   if path.startswith('assets/') and (root/path).is_file():r.fulfill(path=str(root/path))
   else:r.abort()
  p.route('https://hm776.test/**',route);p.set_content('<base href="https://hm776.test/">'+shim+html,wait_until='domcontentloaded')
  p.evaluate("""()=>{let n=hmState();n.completed=HMCore.episodes.map(e=>e.id);n.adventure={...n.adventure,cleared:['pond','star']};hmSave(n);s.events740={arrival:true,school:true,shop:true,room:true};s.hmCatalog349={owned:Object.keys(HMCatalog349.items),active:{}};s.roomMity735=true;s.roomFriend736='aqua';save();}""")
  p.evaluate("s.storyAutoVoice611=false;s.limit=999")
  for grade in ['prep','1','2','3','4','5','6']:
   p.evaluate(f"gradeMenu45('{grade}','math')")
   p.locator('.gradePicker776 summary').click();assert p.locator('.grades711 button').first.is_visible();p.locator('.gradePicker776 summary').click()
   for idx in range(5):
    p.locator('.gradeTabs100 button').nth(idx).click();assert p.locator('.gradeTabs100 button').nth(idx).get_attribute('aria-pressed')=='true'
  p.evaluate("gradeMenu45('1','math')");p.locator('.academyTabs746 [data-key=quick]').click()
  assert p.locator('.academyControls718').evaluate('(e)=>getComputedStyle(e).backgroundColor')=='rgba(0, 0, 0, 0)'
  p.screenshot(path=str(root/f'docs/dev779-school-{width}.png'))
  p.locator('.academyTabs746 [data-key=units]').click();p.locator('button[onclick="start(\'add\')"]').click();c=p.evaluate('session.q.opts.indexOf(session.q.c)');p.locator('#choice'+str(c)).click();assert p.evaluate('session.locked');p.locator('#next').click();assert p.evaluate('session.i===1')
  p.evaluate("teaStart357('mity')");p.locator('.teaBake695').first.click()
  assert p.locator('.bakery779').count()==1
  assert 'bakery779.webp' in p.locator('.bakery779').evaluate('(e)=>getComputedStyle(e).backgroundImage')
  assert p.locator('button[onclick^="bakeAdd359"] img').count()==3
  p.wait_for_function("Array.from(document.querySelectorAll('button[onclick^=bakeAdd359] img')).every(i=>i.complete&&i.naturalWidth>0)")
  assert p.locator('button[onclick="bakeFinish359()"]').is_disabled()
  p.screenshot(path=str(root/f'docs/dev779-bakery-{width}.png'))
  for k in ['flour','egg','berry']:
   p.locator(f'button[onclick="bakeAdd359(\'{k}\')"]').click();assert p.locator(f'button[onclick="bakeAdd359(\'{k}\')"]').is_disabled()
  p.locator('button[onclick="bakeFinish359()"]').click();assert p.evaluate('bake359.recipe.done');p.screenshot(path=str(root/f'docs/dev779-cake-{width}.png'))
  p.locator('button[onclick="bakeServe359()"]').click();assert p.evaluate("teaRun357.served.includes('cake')")
  p.evaluate("teaServe357('cookie');teaServe357('fruit')");assert p.evaluate('HMMemory361.read(s.hmTeaMemory361).length===1')
  assert not errors,errors;print('PASS',width,'35 school menus, quiz, bakery actual button workflow and tea memory',flush=True);p.close()
 b.close()
