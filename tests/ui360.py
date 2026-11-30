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
  page.evaluate("s.hmEconomy={jewels:0,xp:0};s.hmCatalog349={owned:[],active:{}};roomStyle349('pettoy')")
  page.locator('button[onclick="goal349(\'pettoy\')"]').click()
  page.locator('button[onclick="goal352Start(\'add\')"]').click()
  for i in range(5):
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
  assert page.evaluate('hmWallet295().jewels')==70
  page.locator('button[onclick="roomStyle349(\'pettoy\')"]').first.click()
  page.locator('button[onclick="buy349(\'pettoy\')"]').click()
  assert page.evaluate("hmWallet295().jewels===30 && s.hmCatalog349.owned.includes('pettoy') && !s.hmGoal349")
  assert page.locator('.purchase360').count()==1
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v360-purchase.png',full_page=True)
  page.evaluate("buy349('pettoy')")
  assert page.evaluate('hmWallet295().jewels')==30
  page.evaluate('hmMityLife()')
  page.locator('button[onclick="pet351Start(\'pettoy\')"]').click()
  target=page.evaluate('pet351Run.lanes[0]')
  page.locator(f'button[onclick="pet353Throw({(target+1)%3})"]').click()
  assert page.evaluate('pet351Run.count')==0
  for i in range(3):
   target=page.evaluate('pet351Run.lanes[pet351Run.count]');page.locator(f'button[onclick="pet353Throw({target})"]').click()
  assert page.evaluate('hmWallet295().jewels')==30
  assert 'たのしかった' in page.locator('#app').inner_text()
  page.locator('button[onclick="pet354Start()"]').click()
  target=page.evaluate('pet351Run.target')
  page.locator(f'button[onclick="pet354Find({(target+1)%3})"]').click()
  assert page.evaluate('pet351Run.count')==0
  for i in range(3):
   target=page.evaluate('pet351Run.target');page.locator(f'button[onclick="pet354Find({target})"]').click()
  assert page.evaluate('hmWallet295().jewels')==30
  assert 'ぜんぶ' in page.locator('#app').inner_text()
  page.evaluate('embed284()');page.screenshot(path='/mnt/data/v360-mity.png',full_page=True)
  assert not errors,errors
  print('zero balance -> five questions -> 70 jewels -> purchase -> 30 jewels -> ball and hide PASS')
 b.close()
