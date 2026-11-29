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
  page.evaluate('hmEarn295(0,100);farmPlant300(0,"rose");farmWater300(0)');page.locator('#bloom306').check();page.locator('#farmAnswer300').fill('0');page.locator('button[onclick="farmCheck300(0)"]').click();assert page.evaluate('!s.hmBloom306');page.locator('#farmAnswer300').fill('4');page.locator('button[onclick="farmCheck300(0)"]').click();assert page.evaluate('gardenState300().plots[0].stage===2 && s.hmBloom306');page.locator('button[onclick="farmHarvest300(0)"]').click();assert page.evaluate('!s.hmBloom306 && hmWallet295().jewels===30');assert not errors,errors;print('wrong answer, bloom, harvest, recharge OK');page.close()
 b.close()
