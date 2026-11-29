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
  page.evaluate('hmShop();embed284()')
  assert page.locator('.shopItem297').count()==3
  assert '星のかけら' not in page.locator('.shop297').inner_text()
  page.locator("button[onclick=\"hmSetGoal297('lamp')\"]").click()
  assert 'あと 30' in page.locator('.goal297').inner_text()
  page.evaluate('home();embed284()');assert page.evaluate('HMKingdomData.shop.lamp.name') in page.locator('.goal297').inner_text()
  page.evaluate('hmEarn295(30,30);hmShop();embed284()')
  assert 'もう 交換できる' in page.locator('.goal297').inner_text()
  page.screenshot(path='/mnt/data/v297-shop.png',full_page=True)
  page.locator("button[onclick=\"hmConfirm297('lamp')\"]").click()
  page.locator("button[onclick=\"hmJewelBuy295('lamp')\"]").click()
  assert page.evaluate('hmWallet295().jewels===0 && hmState().kingdom.owned.includes("lamp") && hmGoal297()===null')
  assert not errors,errors
  print(w,'goal, home, purchase, balance, ownership OK');page.close()
 b.close()
