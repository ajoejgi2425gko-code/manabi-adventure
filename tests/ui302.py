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
  page.evaluate('home()')
  page.locator('.focus301 button').first.click()
  page.evaluate('embed284()')
  page.screenshot(path='/mnt/data/v302-intro.png',full_page=True)
  page.locator('.intro302 button').first.click()
  for i in range(5):
   correct=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(correct)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')==70
  page.locator('button[onclick="hmIntro302()"]').click()
  page.locator('.intro302 button').first.click()
  page.locator('button[onclick="hmJewelBuy295(\'lamp\')"]').click()
  assert page.evaluate('hmWallet295().jewels===40 && hmIntroStep302()==="room"')
  page.locator('button[onclick="hmPersonalRoom()"]').first.click()
  page.locator('button[onclick="hmRoomToggle(\'lamp\')"]').click()
  assert page.evaluate('s.hmIntro302==="done" && hmState().home.display.includes("lamp")')
  page.evaluate('home()');assert page.locator('.focus301 button[onclick="hmIntro302()"]').count()==0
  assert not errors,errors
  print(w,'intro, five answers, 70 jewels, purchase, display, completion OK');page.close()
 b.close()
