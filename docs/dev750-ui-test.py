from playwright.sync_api import sync_playwright
from pathlib import Path
import mimetypes
p=Path(__file__).resolve().parents[1]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); errors=[]
 for width,height in [(844,390),(667,375),(1366,768)]:
  page=b.new_page(viewport={'width':width,'height':height},service_workers='block');page.on('pageerror',lambda e:errors.append(e.stack))
  import re,base64,json
  html=(p/'index.html').read_text()
  html=re.sub(r'<script src="([^"]+)"[^>]*></script>',lambda m:'<script>'+ (p/m[1]).read_text().replace('</script>','<\/script>')+'</script>',html)
  html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (p/m[1]).read_text()+'</style>',html)
  data={str(x.relative_to(p)):'data:image/webp;base64,'+base64.b64encode(x.read_bytes()).decode() for x in (p/'assets').glob('cg-*749.webp')}
  shim="const mem749={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>mem749[k]??null,setItem:(k,v)=>mem749[k]=String(v),removeItem:k=>delete mem749[k]}});const cgData749="+json.dumps(data)+";const src749=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{get:src749.get,set(v){src749.set.call(this,cgData749[v]||v)}});"
  page.set_content('<base href="https://hm749.test/"><script>'+shim+'</script>'+html,wait_until='domcontentloaded');page.wait_for_timeout(200)
  page.evaluate('''()=>{s.events740={arrival:true};gradeMenu45()}''')
  for _ in range(2): page.locator('.introDialog740 button').filter(has_text='つぎへ').click()
  page.wait_for_function("document.querySelector('.intro740.arrival742') && cgRead710(s.eventCG710).includes('cg-school749.webp')")
  assert page.locator(".eventArt750").count()==1
  page.screenshot(path=str(p/'docs'/f'dev750-school-{width}.png'))
  page.locator('.introDialog740 button').filter(has_text='おしまい').click()
  assert page.evaluate('s.events740.school===true')
  for name,fn in [('shop','hmShop()'),('room','hmPersonalRoom()')]:
   page.evaluate(fn)
   for _ in range(2):page.locator('.introDialog740 button').filter(has_text='つぎへ').click()
   page.wait_for_function(f"cgRead710(s.eventCG710).includes('cg-{name}749.webp')")
   page.locator('.introDialog740 button').filter(has_text='おしまい').click()
  # Existing player: clear only the new CG collection and replay completed events.
  page.evaluate("s.eventCG710=[];hmDiary()")
  page.get_by_role('button',name='おはなし',exact=True).click()
  page.locator('[data-event740="school"]').click()
  assert not page.evaluate("cgRead710(s.eventCG710).includes('cg-school749.webp')")
  for _ in range(2):page.locator('.introDialog740 button').filter(has_text='つぎへ').click()
  page.wait_for_function("document.querySelector('.eventArt750') && cgRead710(s.eventCG710).includes('cg-school749.webp')")
  page.locator('.introDialog740 button').filter(has_text='おしまい').click()
  for name in ['shop','room']:
   page.get_by_role('button',name='おはなし',exact=True).click()
   page.locator(f'[data-event740="{name}"]').click()
   for _ in range(2):page.locator('.introDialog740 button').filter(has_text='つぎへ').click()
   page.wait_for_function(f"document.querySelector('.eventArt750') && cgRead710(s.eventCG710).includes('cg-{name}749.webp')")
   page.locator('.introDialog740 button').filter(has_text='おしまい').click()
  # start each story with prerequisite completion, exercise real dialogue progression
  page.evaluate("()=>{let n=hmState();n.completed=[...new Set([...n.completed,'c1e1','c1e2'])];hmSave(n);hmStart('c1e2')}")
  for _ in range(20):
   if page.evaluate("cgRead710(s.eventCG710).includes('cg-garden749.webp')"):break
   page.evaluate('hmNext(1)');page.wait_for_timeout(120)
  assert page.evaluate("cgRead710(s.eventCG710).includes('cg-garden749.webp')")
  assert page.locator('.story285Controls button').last.bounding_box()['y']+page.locator('.story285Controls button').last.bounding_box()['height']<=height
  page.screenshot(path=str(p/'docs'/f'dev750-garden-{width}.png'))
  page.evaluate("hmStart('c1e3')")
  for _ in range(20):
   if page.evaluate("cgRead710(s.eventCG710).includes('cg-aqua749.webp')"):break
   page.evaluate('hmNext(1)');page.wait_for_timeout(120)
  assert page.evaluate("cgRead710(s.eventCG710).includes('cg-aqua749.webp')")
  page.evaluate('hmDiary()');assert page.locator('.galleryGrid739 button:not(:disabled) img').count()>=5
  page.screenshot(path=str(p/'docs'/f'dev750-gallery-{width}.png'))
  print('PASS',width,height,'5 CGs unlocked, school/shop/room completed, story progression and gallery',flush=True);page.close()
 print('errors',errors);assert not errors;b.close()
