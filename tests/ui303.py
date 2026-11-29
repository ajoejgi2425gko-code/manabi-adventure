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
  page.evaluate("s.hmCampaign=hmState();s.hmCampaign.completed.push('c1e3');hmFarm300()")
  page.locator('button[onclick="farmSeeds300(0)"]').click()
  page.locator("button[onclick=\"farmPlant300(0,'rose')\"]").click()
  for value in [4,3]:
   page.locator('button[onclick="farmWater300(0)"]').click();page.locator('#farmAnswer300').fill(str(value));page.locator('button[onclick="farmCheck300(0)"]').click()
  page.locator('button[onclick="farmHarvest300(0)"]').click()
  page.locator('button[onclick="farmSeeds300(0)"]').click()
  page.locator("button[onclick=\"farmPlant300(0,'lily')\"]").click()
  for value in [7,6]:
   page.locator('button[onclick="farmWater300(0)"]').click();page.locator('#farmAnswer300').fill(str(value));page.locator('button[onclick="farmCheck300(0)"]').click()
  page.locator('button[onclick="farmHarvest300(0)"]').click()
  page.locator('.gift303').click();page.evaluate('embed284()');page.screenshot(path='/mnt/data/v303-bouquet.png',full_page=True)
  page.locator("button[onclick=\"hmGive303('aqua')\"]").click()
  assert page.evaluate('hmWallet295().jewels===95 && hmState().life.bonds.aqua===3 && s.hmBouquet303.done.includes("aqua")')
  page.evaluate('hmGive303("aqua")');assert page.evaluate('hmWallet295().jewels===95')
  assert not errors,errors
  print(w,'plant, water, harvest, bouquet, gift, bond, reward, duplicate prevention OK');page.close()
 b.close()
