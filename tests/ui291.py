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
  page.evaluate('bookMenu78();embed284()')
  assert page.locator('.academyHero291').count()==1
  page.wait_for_function('document.querySelector(".academyHero291 img").naturalWidth>0')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('#bg78').select_option('2');page.locator('#bs78').select_option('lang');page.evaluate('embed284()')
  assert page.locator('#bg78').input_value()=='2' and page.locator('#bs78').input_value()=='lang'
  if w==390: page.screenshot(path='/mnt/data/v291-academy.png',full_page=True)
  page.locator('.academyNav291 button').nth(1).click();assert page.locator('.academyHero291').count()==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('.academyNav291 button').nth(2).click();assert page.locator('.hmWorldMap').count()==1
  assert not errors,errors;print(w,'book selection, grade, map OK');page.close()
 b.close()
