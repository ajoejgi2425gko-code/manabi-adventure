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
  page.evaluate("s.hmIntro302='skip';s.hmEconomy={jewels:0,xp:0};hmPlay301()")
  page.locator('button[onclick="hmBall316()"]').click()
  page.evaluate("s.hmCampaign=hmState();s.hmCampaign.completed.push('c1e3')");page.evaluate("hmBall316()")
  assert page.locator('button[onclick="choose318(\'flora\')"]').is_disabled()
  page.locator('button[onclick="choose318(\'aqua\')"]').click()
  page.locator('button[onclick="hmFreeDance320()"]').click()
  assert page.locator('.partner318').count()==1
  for k in [3,0,2,1,1]:
   page.locator(f'button[onclick="freeStep320({k})"]').click()
   assert page.locator('.ballStage316').get_attribute('data-move')==str(k)
  assert page.evaluate('hmWallet295().jewels===0 && !s.hmDance316')
  page.locator('.sound317').click()
  page.evaluate("embed284();document.querySelector('.ballStage316').style.backgroundImage='url('+art284['assets/bg-ball.webp']+')'")
  page.screenshot(path='/mnt/data/v320-free.png',full_page=True)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('button[onclick="hmBall316()"]' ).click()
  assert page.locator('button[onclick="hmDanceStart316()"]').count()==1
  assert not errors,errors
  print('390px: free dance, Aqua, five arbitrary steps, mute, no reward, return, no overflow OK')
 b.close()
