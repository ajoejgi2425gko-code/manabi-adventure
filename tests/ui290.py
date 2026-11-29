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
  page.evaluate("home();embed284();document.querySelector('.stage231').style.backgroundImage='linear-gradient(0deg,#251c39,transparent 45%),url('+art284['assets/ribbon-room.webp']+')'")
  page.wait_for_function('Array.from(document.querySelectorAll(".home290 img")).every(i=>i.complete&&i.naturalWidth>0)')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.locator('.portal290Card').count()==6
  if w==390: page.screenshot(path='/mnt/data/v290-home.png',full_page=True)
  page.locator('.chapter290 button').click()
  assert page.evaluate('hmRun!==null')
  page.evaluate('home()');page.locator('.portal290Card').nth(0).click();assert page.locator('.hmWorldMap').count()==1
  page.evaluate('home()');page.locator('.portal290Card').nth(2).click();assert page.locator('.wardrobe284').count()==1
  page.evaluate('home()');page.locator('.legacy290 summary').click();assert page.locator('.legacy290 .hmLaunch').is_visible()
  assert not errors,errors;print(w,'home images, campaign, map, wardrobe, legacy OK');page.close()
 b.close()
