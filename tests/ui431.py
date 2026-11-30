from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+ (root/m[1]).read_text().replace('</script','<\\/script')+'</script>',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>',lambda m:'<style>'+ (root/m[1]).read_text().replace('../assets/','assets/')+'</style>',html)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html,wait_until='domcontentloaded')
 page.evaluate("s.grade='1';s.hmEconomy={jewels:0,xp:0};s.hmCatalog349={owned:[],active:{}};roomStyle349('bedrose')")
 page.locator('button[onclick="goal349(\'bedrose\')"]').click()
 def practice():
  page.locator('button[onclick="goal352Start(\'add\')"],button[onclick="schoolStart394(\'add\')"]').first.click()
  for i in range(5):
   idx=page.evaluate('session.q.opts.indexOf(session.q.c)');page.locator('#choice'+str(idx)).click();page.locator('#next button').click()
 for j in range(2):
  practice()
  assert page.evaluate('hmWallet295().jewels')==70*(j+1)
  if j==0:page.locator('button[onclick="hmPractice295()"]').first.click()
 page.locator('button[onclick="roomStyle349(\'bedrose\')"]').first.click()
 page.locator('button[onclick="buy349(\'bedrose\')"]').click()
 assert page.evaluate("hmWallet295().jewels===0 && s.hmCatalog349.active.bed==='bedrose' && !s.hmGoal349")
 page.locator('button[onclick="hmPersonalRoom()"]').first.click()
 assert page.locator('.room426 .obj350').count()==1
 print('furniture full loop PASS')
 page.evaluate("goal349('bedmoon');dressPreview346(4)")
 page.locator('button[onclick="setDressGoal315();hmPractice295()"]').click()
 assert page.evaluate("!s.hmGoal349 && dressGoal315()")
 for j in range(2):
  practice()
  if j==0:page.locator('button[onclick="hmPractice295()"]').first.click()
 page.locator('button[onclick="dressPreview346(4)"]').first.click()
 page.locator('button[onclick="hmDressConfirm314()"]').click()
 page.locator('button[onclick="hmDressBuy314()"]').click()
 assert page.evaluate('dressOwned314() && outfit240()===4 && hmWallet295().jewels===20 && !dressGoal315()')
 assert not errors,errors
 print('dress full loop PASS')
 b.close()
