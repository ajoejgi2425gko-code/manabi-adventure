from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [320,390,768,1280]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  assets={str(f.relative_to(root)):'data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').iterdir() if f.suffix in ['.jpg','.webp']}
  page.evaluate('''a=>{window.art284=a;window.embed284=()=>{document.querySelectorAll('#app img').forEach(i=>{if(a[i.getAttribute('src')])i.src=a[i.getAttribute('src')]});document.querySelectorAll('#app [style]').forEach(e=>{for(const [k,v] of Object.entries(a))if(e.getAttribute('style').includes(k))e.setAttribute('style',e.getAttribute('style').replaceAll(k,v))});let e=document.querySelector('.dressStage284');if(e)e.style.backgroundImage='linear-gradient(0deg,#2b193e77,transparent 60%),url('+a['assets/ribbon-room.webp']+')'}}''',assets)
  page.evaluate('s.outfit240=0;start("add");embed284()')
  assert page.locator('.learning292').count()==1
  page.wait_for_function('document.querySelector(".ribbonPortrait292").naturalWidth>0')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('button[onclick="hint()"]').click();page.evaluate('embed284()')
  assert page.locator('#reaction27').get_attribute('data-mood')=='hint'
  wrong=page.evaluate('session.q.opts.findIndex(x=>x!==session.q.c)')
  page.locator('#choice'+str(wrong)).click();page.evaluate('embed284()')
  assert page.locator('#reaction27').get_attribute('data-mood')=='retry'
  correct=page.evaluate('session.q.opts.indexOf(session.q.c)')
  page.locator('#choice'+str(correct)).click();page.evaluate('embed284()')
  assert page.locator('#reaction27').get_attribute('data-mood')=='success'
  page.wait_for_function('document.querySelector(".ribbonPortrait292").naturalWidth>0')
  if w==390: page.screenshot(path='/mnt/data/v292-learning.png',full_page=True)
  page.locator('#next button').click();page.evaluate('embed284()')
  assert page.evaluate('session.i===1 && !session.locked')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert not errors,errors;print(w,'hint, retry, success, next OK');page.close()
 b.close()
