from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [390]:
  page=b.new_page(viewport={'width':w,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  assets={str(f.relative_to(root)):'data:image/'+('jpeg' if f.suffix=='.jpg' else 'webp')+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in (root/'assets').iterdir() if f.suffix in ['.jpg','.webp']}
  page.evaluate('''a=>{window.art284=a;window.embed284=()=>{document.querySelectorAll('#app img').forEach(i=>{if(a[i.getAttribute('src')])i.src=a[i.getAttribute('src')]});document.querySelectorAll('#app [style]').forEach(e=>{for(const [k,v] of Object.entries(a))if(e.getAttribute('style').includes(k))e.setAttribute('style',e.getAttribute('style').replaceAll(k,v))});let e=document.querySelector('.dressStage284');if(e)e.style.backgroundImage='linear-gradient(0deg,#2b193e77,transparent 60%),url('+a['assets/ribbon-room.webp']+')'}}''',assets)
  page.evaluate("home();embed284()")
  assert page.locator('.nav301 button').count()==4
  assert page.locator('.focus301 button').count()==1
  assert page.locator('.portal290').count()==0
  page.screenshot(path='/mnt/data/v301-home.png',full_page=True)
  page.locator('.nav301 button').nth(1).click()
  assert page.locator('.choice301').count()==4
  page.locator('.choice301').nth(1).click()
  assert page.locator('.farm300').count()==1
  page.locator('.nav301 button').nth(2).click()
  assert page.locator('.choice301').count()==3
  page.locator('.choice301').nth(2).click()
  assert page.locator('.nav301').count()==1
  page.locator('.nav301 button').nth(3).click()
  page.evaluate("hmSetGoal297('lamp');home()")
  assert 'ランプ' in page.locator('.focus301').inner_text()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert not errors,errors
  print(w,'home focus, four tabs, play, garden, life, Mity, shop goal OK');page.close()
 b.close()
