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
  page.evaluate('home()');page.locator('.growthLink304').click();assert page.locator('.skills305').inner_text().count('で おぼえる')==2
  page.evaluate('hmEarn295(0,100);hmGrowth304();embed284()');assert page.locator('.skills305').inner_text().count('つかえるよ！')==1
  page.locator('.skills305 button').click();assert page.locator('.skillNotice305').count()==1
  page.evaluate('farmPlant300(0,"rose");farmWater300(0)');page.locator('#farmAnswer300').fill('4');page.locator('button[onclick="farmCheck300(0)"]').click();page.evaluate('farmWater300(0)');page.locator('#farmAnswer300').fill('3');page.locator('button[onclick="farmCheck300(0)"]').click();page.locator('button[onclick="farmHarvest300(0)"]').click();assert page.evaluate('hmWallet295().jewels===30')
  page.evaluate('hmEarn295(0,80);hmGrowth304();embed284()');assert page.locator('.skills305').inner_text().count('つかえるよ！')==2;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.screenshot(path='/mnt/data/v305-growth.png',full_page=True);assert not errors,errors;print(w,'skill unlock, actual planting/watering/harvest bonus, second skill unlock OK');page.close()
 b.close()
