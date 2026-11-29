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
  page.evaluate("home();hmMapVisit('garden')")
  page.locator('.farmEntry300').click()
  page.locator('.farmPlots300 button').first.click()
  page.locator('.farmCollection300 button').first.click()
  for answer in ['4','3']:
   page.locator('.farmPlots300 button').first.click()
   page.locator('#farmAnswer300').fill('99')
   page.get_by_role('button',name='魔法を かける').click()
   assert 'もういちど' in page.locator('#farmHint300').inner_text()
   page.locator('#farmAnswer300').fill(answer)
   page.get_by_role('button',name='魔法を かける').click()
  assert '満開' in page.locator('.farmPlots300').inner_text()
  page.evaluate("document.querySelector('.farmHero300').style.backgroundImage='linear-gradient(#35284488,#352844bb),url('+art284['assets/royal-garden.webp']+')'")
  page.screenshot(path='/mnt/data/v300-garden.png',full_page=True)
  page.locator('.farmPlots300 button').first.click()
  assert page.evaluate('hmWallet295().jewels===20 && gardenState300().harvest.rose===1')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert not errors,errors
  print(w,'map, plant, wrong answer, two growth stages, harvest, wallet OK');page.close()
 b.close()
