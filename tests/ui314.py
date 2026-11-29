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
  page.evaluate("s.hmEconomy={jewels:119,xp:50};playRoom()")
  page.locator('button[onclick="choose240(4)"]').click()
  assert page.locator('.dressShop314').count()==1
  assert page.locator('button[onclick="hmDressConfirm314()"]').count()==0
  page.evaluate("s.hmEconomy.jewels=120;hmDressShop314()")
  page.locator('button[onclick="hmDressConfirm314()"]').click()
  page.locator('button[onclick="hmDressBuy314()"]').click()
  assert page.evaluate('dressOwned314()&&outfit240()===4&&hmWallet295().jewels===0')
  page.evaluate('embed284()')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.screenshot(path='/mnt/data/v314-closet.png',full_page=True)
  page.evaluate('hmDressBuy314()')
  assert page.evaluate('hmWallet295().jewels===0')
  assert not errors,errors
  print('390px insufficient funds, confirm, purchase, equip, duplicate prevention, overflow OK')
 b.close()
